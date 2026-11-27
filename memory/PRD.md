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
- Backend FastAPI: /api/availability, /api/quote, /api/bookings (Mongo `bookings`). Stripe code present but DISABLED (ONLINE_PAYMENTS=False in server.py); Stripe sandbox provisioned (keys in backend/.env)

## Implemented (2026-11)
- Hero with date-range calendar + guests → quote (placeholder seasonal tariffs) → request dialog → saved in DB + WhatsApp prefilled follow-up
- Photo band, 16-photo gallery with lightbox, garden, Costa Rei sea section + map, services (culla, cani, parcheggio, sport, veranda, barbecue), tariffs toggle, steps, reviews placeholder, FAQ, contact CTA (WhatsApp/tel/email), footer with CIN logo, floating WhatsApp, SEO meta + JSON-LD

## Placeholders still needed
- Real email (lib/site.js SITE.email), real tariffs/min nights (server.py SEASONS + Tariffs.jsx), check-in/out hours, number of rooms/beds, guest reviews, max guests (6 assumed)

## Backlog
- P0: owner notification of requests (email) / private requests page
- P1: real reviews, English version, enable online deposit payments (Stripe already scaffolded)
- P2: blocked-dates admin, availability sync with Booking/Airbnb calendars
