"""Avviso email al proprietario per ogni nuova richiesta (Emergent managed email)."""
import ipaddress
import logging
import os
import re
from html import escape
from html.parser import HTMLParser
from urllib.parse import quote, urlparse

import httpx

logger = logging.getLogger(__name__)

EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
OWNER_EMAIL = os.environ["OWNER_EMAIL"]

# ---------------- Guardrail gate (from playbook, unchanged) ----------------
_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} ≠ real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(f"{EMAIL_BASE_URL}/api/v1/email/send",
                                 headers={"X-Email-Key": EMAIL_KEY}, json=payload)
    if resp.status_code >= 400:
        try:
            info = resp.json()
        except ValueError:
            info = {}
        if info.get("code") in ("insufficient_credits", "integration_disabled", "daily_limit_reached"):
            logger.warning("Email paused: %s (%s): %s", info.get("code"), resp.status_code, info.get("message", ""))
        else:
            logger.error("Email send failed: %s %s", resp.status_code, resp.text)
        return None
    return resp.json().get("id")


# ---------------- Template avviso nuova richiesta ----------------
def _fmt_date(iso: str) -> str:
    y, m, d = iso.split("-")
    return f"{d}/{m}/{y}"


def _row(label: str, value: str) -> str:
    return (f'<tr><td style="padding:6px 12px 6px 0;color:#5b6b5f;font-size:14px;white-space:nowrap">{label}</td>'
            f'<td style="padding:6px 0;font-size:15px;color:#1f2a22"><strong>{value}</strong></td></tr>')


def _wa_number(phone: str) -> str:
    digits = re.sub(r"\D", "", phone)
    if digits.startswith("00"):
        digits = digits[2:]
    elif len(digits) == 10 and digits.startswith("3"):
        digits = "39" + digits  # cellulare italiano senza prefisso
    return digits


LANG_NAMES = {"it": "Italiano", "en": "Inglese", "de": "Tedesco", "es": "Spagnolo", "fr": "Francese"}


def build_request_email(b: dict) -> tuple[str, str]:
    ages = b.get("children_ages") or []
    ages_txt = ", ".join("meno di 1 anno" if a == 0 else f"{a} {'anno' if a == 1 else 'anni'}" for a in ages)
    children = f"Sì, {b['children_count']}" + (f" (età: {ages_txt})" if ages_txt else "") if b["with_children"] else "No"
    dogs = "Sì (piccola taglia)" if b["with_dogs"] else "No"
    period = f"{_fmt_date(b['check_in'])} → {_fmt_date(b['check_out'])}"
    subject = f"Nuova richiesta di preventivo: {period}, {b['guests']} persone"
    rows = "".join([
        _row("Arrivo / partenza", escape(period)),
        _row("Notti", str(b["nights"])),
        _row("Persone", str(b["guests"])),
        _row("Bambini", escape(children)),
        _row("Cane", escape(dogs)),
        _row("Nome", escape(b["name"])),
        _row("Email", escape(b["email"])),
        _row("Telefono", escape(b["phone"])),
        _row("Lingua del sito", escape(LANG_NAMES.get(b.get("lang", "it"), "Italiano"))),
    ])
    message = escape(b["message"]).replace("\n", "<br>") if b["message"] else "<em>Nessun messaggio</em>"
    mail_href = f"mailto:{quote(b['email'])}?subject={quote('Preventivo Villa Birds')}"
    tel_href = "tel:" + re.sub(r"[^\d+]", "", b["phone"])
    wa = _wa_number(b["phone"])
    btn = "display:inline-block;padding:12px 18px;border-radius:12px;font-weight:bold;text-decoration:none;margin:0 8px 8px 0"
    wa_btn = (f'<a href="https://wa.me/{wa}" style="{btn};background:#2f5d3a;color:#fbf7f1">Rispondi su WhatsApp</a>'
              if len(wa) >= 8 else "")
    html = (
        '<table role="presentation" width="100%" style="background:#fbf7f1"><tr><td style="padding:24px;font-family:Arial,sans-serif">'
        '<table role="presentation" width="100%" style="max-width:560px;background:#ffffff;border-radius:16px"><tr><td style="padding:28px">'
        f'<p style="margin:0 0 4px;color:#2f5d3a;font-size:12px;letter-spacing:2px;text-transform:uppercase">{escape(EMAIL_FROM_NAME)} · Costa Rei</p>'
        '<h1 style="margin:0 0 18px;font-size:24px;color:#1f2a22">Nuova richiesta di preventivo</h1>'
        f'<table role="presentation">{rows}</table>'
        '<p style="margin:18px 0 6px;color:#5b6b5f;font-size:14px">Messaggio</p>'
        f'<p style="margin:0 0 22px;font-size:15px;color:#1f2a22;background:#f3e3cf;padding:12px;border-radius:10px">{message}</p>'
        f'{wa_btn}'
        f'<a href="{escape(mail_href)}" style="{btn};background:#d9582b;color:#1f2a22">Rispondi via email</a>'
        f'<a href="{escape(tel_href)}" style="{btn};border:2px solid #1f2a22;color:#1f2a22">Chiama</a>'
        f'<p style="margin:20px 0 0;font-size:12px;color:#888">Avviso automatico dal sito {escape(EMAIL_FROM_NAME)}. '
        'Rispondi all\'ospite con il prezzo per confermare.</p>'
        '</td></tr></table></td></tr></table>'
    )
    return subject, html


async def notify_owner_new_request(booking: dict) -> None:
    try:
        subject, html = build_request_email(booking)
        email_id = await send_email(to=OWNER_EMAIL, subject=subject, html=html)
        logger.info("Owner notified for booking %s (email id %s)", booking["id"], email_id)
    except Exception as exc:  # l'avviso non deve mai bloccare la richiesta dell'ospite
        logger.error("Owner notification failed for booking %s: %s", booking.get("id"), exc)
