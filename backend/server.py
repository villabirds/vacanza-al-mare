import asyncio
import logging
import os
import uuid
from contextlib import suppress
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Optional

import stripe
from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]

stripe.api_key = os.environ.get("STRIPE_SECRET_KEY") or "sk_test_emergent"
STRIPE_WEBHOOK_SECRET = os.environ.get("STRIPE_WEBHOOK_SECRET", "")
ONLINE_PAYMENTS = False  # disattivati su richiesta: solo richieste di disponibilità
TAX_MODE = "calc_only"  # accommodation (non-digital) -> Stripe calculates tax at checkout

INDEXES: dict[str, list[IndexModel]] = {
    "bookings": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("status", ASCENDING), ("check_in", ASCENDING)], name="status_checkin"),
        IndexModel([("created_at", DESCENDING)], name="created_desc"),
    ],
    "payment_transactions": [
        IndexModel([("session_id", ASCENDING)], name="session_id", unique=True),
        IndexModel([("stripe_payment_intent_id", ASCENDING)], name="pi"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api = APIRouter(prefix="/api")

# ---------------- Pricing (placeholder tariffs, editable) ----------------
DEPOSIT_RATE = 0.30
SEASONS = {  # month -> (season, nightly €, min nights)
    7: ("alta", 180.0, 7), 8: ("alta", 180.0, 7),
    6: ("media", 130.0, 5), 9: ("media", 130.0, 5),
}
LOW = ("bassa", 95.0, 3)
LOW_WEEKLY_RATE = 85.0
MAX_GUESTS = 6
BLOCKING_STATUSES = ["confermata"]


def season_for(d: date):
    return SEASONS.get(d.month, LOW)


def compute_quote(check_in: date, check_out: date) -> dict:
    nights = (check_out - check_in).days
    if nights < 1:
        raise HTTPException(400, "La data di partenza deve essere successiva all'arrivo.")
    if check_in < date.today():
        raise HTTPException(400, "La data di arrivo non può essere nel passato.")
    days = [check_in + timedelta(days=i) for i in range(nights)]
    seasons = [season_for(d) for d in days]
    min_nights = max(s[2] for s in seasons)
    all_low = all(s[0] == "bassa" for s in seasons)
    rates = [LOW_WEEKLY_RATE if (all_low and nights >= 7) else s[1] for s in seasons]
    total = round(sum(rates), 2)
    return {
        "nights": nights,
        "min_nights": min_nights,
        "meets_min": nights >= min_nights,
        "total": total,
        "deposit": round(total * DEPOSIT_RATE, 2),
        "season": max(seasons, key=lambda s: s[2])[0],
    }


async def is_available(check_in: date, check_out: date) -> bool:
    clash = await db.bookings.find_one({
        "status": {"$in": BLOCKING_STATUSES},
        "check_in": {"$lt": check_out.isoformat()},
        "check_out": {"$gt": check_in.isoformat()},
    }, {"_id": 1})
    return clash is None


# ---------------- Models ----------------
class QuoteRequest(BaseModel):
    check_in: date
    check_out: date
    guests: int = Field(2, ge=1, le=MAX_GUESTS)


class BookingCreate(QuoteRequest):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=5, max_length=40)
    message: str = Field("", max_length=2000)
    pay_online: bool = False
    origin_url: Optional[str] = None


class Booking(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    check_in: str
    check_out: str
    guests: int
    name: str
    email: str
    phone: str
    message: str = ""
    nights: int
    total: float
    deposit: float
    pay_online: bool
    status: str = "richiesta"  # richiesta | in_pagamento | confermata
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ---------------- Routes ----------------
@api.get("/")
async def root():
    return {"message": "ok"}


@api.get("/availability")
async def availability():
    docs = await db.bookings.find({"status": {"$in": BLOCKING_STATUSES}}, {"_id": 0, "check_in": 1, "check_out": 1}).to_list(500)
    return {"booked": docs}


@api.post("/quote")
async def quote(req: QuoteRequest):
    q = compute_quote(req.check_in, req.check_out)
    q["available"] = await is_available(req.check_in, req.check_out)
    return q


@api.post("/bookings")
async def create_booking(req: BookingCreate):
    q = compute_quote(req.check_in, req.check_out)
    if not q["meets_min"]:
        raise HTTPException(400, f"Soggiorno minimo di {q['min_nights']} notti per queste date.")
    if not await is_available(req.check_in, req.check_out):
        raise HTTPException(409, "Le date scelte non sono più disponibili.")
    booking = Booking(
        check_in=req.check_in.isoformat(), check_out=req.check_out.isoformat(), guests=req.guests,
        name=req.name, email=req.email, phone=req.phone, message=req.message,
        nights=q["nights"], total=q["total"], deposit=q["deposit"], pay_online=req.pay_online,
    )
    result = {"booking_id": booking.id, "status": booking.status, "checkout_url": None}
    if req.pay_online and not ONLINE_PAYMENTS:
        raise HTTPException(400, "Pagamenti online non ancora attivi: invia una richiesta.")
    if req.pay_online:
        if not req.origin_url:
            raise HTTPException(400, "origin_url mancante")
        kwargs = dict(
            mode="payment",
            line_items=[{"price_data": {
                "currency": "eur", "unit_amount": int(round(booking.deposit * 100)),
                "product_data": {"name": f"Acconto soggiorno {booking.check_in} → {booking.check_out} ({booking.nights} notti)"},
            }, "quantity": 1}],
            customer_email=booking.email,
            success_url=f"{req.origin_url}/payment/success?session_id={{CHECKOUT_SESSION_ID}}",
            cancel_url=f"{req.origin_url}/payment/cancel",
            metadata={"booking_id": booking.id},
        )
        if TAX_MODE == "calc_only":
            kwargs.update(automatic_tax={"enabled": True}, billing_address_collection="required")
        session = stripe.checkout.Session.create(**kwargs)
        booking.status = "in_pagamento"
        now = datetime.now(timezone.utc)
        await db.payment_transactions.insert_one({
            "session_id": session.id, "booking_id": booking.id, "amount": float(booking.deposit),
            "currency": "eur", "status": "initiated", "payment_status": "pending",
            "created_at": now, "updated_at": now,
        })
        result.update(status=booking.status, checkout_url=session.url, session_id=session.id)
    await db.bookings.insert_one(booking.model_dump())
    return result


async def mark_paid(session_id: str, payment_intent: Optional[str]):
    res = await db.payment_transactions.find_one_and_update(
        {"session_id": session_id, "payment_status": {"$ne": "paid"}},
        {"$set": {"status": "completed", "payment_status": "paid", "stripe_payment_intent_id": payment_intent,
                  "updated_at": datetime.now(timezone.utc)}},
    )
    if res:
        await db.bookings.update_one({"id": res["booking_id"]}, {"$set": {"status": "confermata"}})


@api.get("/payments/status/{session_id}")
async def payment_status(session_id: str):
    record = await db.payment_transactions.find_one({"session_id": session_id})
    if not record:
        raise HTTPException(404, "Transazione non trovata")
    if record.get("payment_status") != "paid":
        with suppress(stripe.error.StripeError):
            s = stripe.checkout.Session.retrieve(session_id)
            if s.payment_status == "paid" or s.status == "complete":
                await mark_paid(session_id, s.payment_intent)
                record = await db.payment_transactions.find_one({"session_id": session_id})
    return {"session_id": record["session_id"], "status": record["status"], "payment_status": record["payment_status"]}


@api.post("/stripe/webhook")
async def stripe_webhook(request: Request):
    payload = await request.body()
    try:
        event = stripe.Webhook.construct_event(payload, request.headers.get("stripe-signature", ""), STRIPE_WEBHOOK_SECRET)
    except (stripe.error.SignatureVerificationError, ValueError):
        raise HTTPException(400, "Invalid signature")
    obj, t = event["data"]["object"], event["type"]
    now = datetime.now(timezone.utc)
    if t in ("checkout.session.completed", "checkout.session.async_payment_succeeded"):
        if t == "checkout.session.async_payment_succeeded" or obj.get("payment_status") == "paid":
            await mark_paid(obj["id"], obj.get("payment_intent"))
    elif t == "checkout.session.async_payment_failed":
        await db.payment_transactions.update_one({"session_id": obj["id"]}, {"$set": {"status": "failed", "payment_status": "failed", "updated_at": now}})
    elif t == "checkout.session.expired":
        await db.payment_transactions.update_one({"session_id": obj["id"]}, {"$set": {"status": "expired", "payment_status": "expired", "updated_at": now}})
    elif t == "charge.refunded":
        await db.payment_transactions.update_one({"stripe_payment_intent_id": obj.get("payment_intent")}, {"$set": {"status": "refunded", "payment_status": "refunded", "updated_at": now}})
    return {"status": "ok"}


app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
