# Villa Birds – Casa vacanze Costa Rei (PRD)

## Problem statement
"Pagina web per la mia casa vacanze locazione turistica al mare" → Villa Birds, Costa Rei (Sardegna), CIN IT111042C2000S1923, tel 340 8716889.

## Discovery (verbatim summary)
- Goal: richieste di disponibilità/prenotazioni dirette, farsi trovare su Google, mostrare foto, (pagamenti online → RIMANDATI su richiesta utente)
- Audience: famiglie con bambini, coppie, ospiti stranieri
- Differentiator: a due passi dalla spiaggia (al mare a piedi), ospiti che tornano ogni estate, casa curata e pulita, posizione riservata ma vicina ai servizi, grande giardino con erba vera
- Contatti: modulo con date, WhatsApp, chiamata, email
- Extra: contattabile tutto il giorno, culla, cani piccola taglia previa segnalazione, parcheggio esterno gratuito, attrezzatura sport

## Architecture
- Frontend React (CRA) single landing page, design direction "Ventomare Prenota Diretto" (/app/design/direction.html), fonts Archivo + Figtree, real photos in /frontend/public/images
- Backend FastAPI: GET /api/availability, POST /api/availability/check, POST /api/bookings (Mongo `bookings`: dates, guests, with_children, children_count, with_dogs, contact). No prices, no online payments (Stripe code removed; sandbox keys still in backend/.env for future use)

## Implemented (2026-11)
- Hero with date-range calendar + guests → quote (placeholder seasonal tariffs) → request dialog → saved in DB + WhatsApp prefilled follow-up
- Photo band, 16-photo gallery with lightbox, garden, Costa Rei sea section + map, services (culla, cani, parcheggio, sport, veranda, barbecue), tariffs toggle, steps, reviews placeholder, FAQ, contact CTA (WhatsApp/tel/email), footer with CIN logo, floating WhatsApp, SEO meta + JSON-LD

## Update 2026-11 (round 2)
- Removed ALL prices: hero panel = "Preventivo su misura" (dates + persone max 6) → availability check → request dialog with bambini (count) + cane checkboxes
- New sections: "Cosa trovi in casa" (letti, cortesia, cucina, comfort, bambini, svago, su richiesta bici/SUP, sicurezza), "Tutto compreso" (tranne tassa di soggiorno 1€/persona/giorno max 14 gg, contanti all'arrivo; bambini ≤10 anni non pagano), "Spiagge da visitare" (10), posizione centrale (300 m servizi)
- Email villabirdscostarei@gmail.com, CIN as text in house section + footer, only main logo (CIN logo files deleted)

## Placeholders still needed
- Check-in/out hours, guest reviews

## Backlog
- P0: owner notification of requests (email) / private requests page
- P1: real reviews, English version, online payments (later, on request)
- P2: blocked-dates admin, availability sync with Booking/Airbnb calendars
