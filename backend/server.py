import asyncio
import logging
import os
import uuid
from contextlib import suppress
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Annotated, Literal

from dotenv import load_dotenv
from fastapi import APIRouter, BackgroundTasks, FastAPI, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

from email_notify import notify_owner_new_request  # noqa: E402  (needs env loaded)

client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]

INDEXES: dict[str, list[IndexModel]] = {
    "bookings": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("status", ASCENDING), ("check_in", ASCENDING)], name="status_checkin"),
        IndexModel([("created_at", DESCENDING)], name="created_desc"),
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

MAX_GUESTS = 6
BLOCKING_STATUSES = ["confermata"]


def validate_dates(check_in: date, check_out: date) -> int:
    nights = (check_out - check_in).days
    if nights < 1:
        raise HTTPException(400, "La data di partenza deve essere successiva all'arrivo.")
    if check_in < date.today():
        raise HTTPException(400, "La data di arrivo non può essere nel passato.")
    return nights


async def is_available(check_in: date, check_out: date) -> bool:
    clash = await db.bookings.find_one({
        "status": {"$in": BLOCKING_STATUSES},
        "check_in": {"$lt": check_out.isoformat()},
        "check_out": {"$gt": check_in.isoformat()},
    }, {"_id": 1})
    return clash is None


class AvailabilityRequest(BaseModel):
    check_in: date
    check_out: date
    guests: int = Field(2, ge=1, le=MAX_GUESTS)


class BookingCreate(AvailabilityRequest):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=5, max_length=40)
    with_children: bool = False
    children_count: int = Field(0, ge=0, le=MAX_GUESTS)
    children_ages: list[Annotated[int, Field(ge=0, le=17)]] = Field(default_factory=list, max_length=MAX_GUESTS)
    with_dogs: bool = False
    message: str = Field("", max_length=2000)
    lang: Literal["it", "en", "de", "es", "fr"] = "it"


class Booking(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    check_in: str
    check_out: str
    nights: int
    guests: int
    with_children: bool
    children_count: int
    children_ages: list[int] = []
    with_dogs: bool
    name: str
    email: str
    phone: str
    message: str = ""
    lang: str = "it"
    status: str = "richiesta"  # richiesta | confermata (il prezzo lo indica il proprietario)
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


@api.get("/")
async def root():
    return {"message": "ok"}


@api.get("/availability")
async def availability():
    docs = await db.bookings.find({"status": {"$in": BLOCKING_STATUSES}}, {"_id": 0, "check_in": 1, "check_out": 1}).to_list(500)
    return {"booked": docs}


@api.post("/availability/check")
async def check_availability(req: AvailabilityRequest):
    nights = validate_dates(req.check_in, req.check_out)
    return {"nights": nights, "available": await is_available(req.check_in, req.check_out)}


@api.post("/bookings")
async def create_booking(req: BookingCreate, background: BackgroundTasks):
    nights = validate_dates(req.check_in, req.check_out)
    if req.with_children and len(req.children_ages) != req.children_count:
        raise HTTPException(400, "Indicare l'età di ogni bambino.")
    if not await is_available(req.check_in, req.check_out):
        raise HTTPException(409, "Le date scelte non sono più disponibili.")
    booking = Booking(
        check_in=req.check_in.isoformat(), check_out=req.check_out.isoformat(), nights=nights,
        guests=req.guests, with_children=req.with_children,
        children_count=req.children_count if req.with_children else 0,
        children_ages=req.children_ages if req.with_children else [], with_dogs=req.with_dogs,
        name=req.name, email=req.email, phone=req.phone, message=req.message, lang=req.lang,
    )
    await db.bookings.insert_one(booking.model_dump())
    background.add_task(notify_owner_new_request, booking.model_dump())
    return {"booking_id": booking.id, "status": booking.status}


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
