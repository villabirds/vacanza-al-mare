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

## Update 2026-11 (round 3)
- Owner email alert on every request: backend/email_notify.py (Emergent managed email, from_name "Villa Birds", to OWNER_EMAIL=villabirdscostarei@gmail.com), sent as BackgroundTask, never blocks the request; includes WhatsApp/email/call reply buttons
- Automatic WhatsApp alert NOT built: needs external service (Twilio WhatsApp or Meta WhatsApp Cloud API). Guest-side "Invia su WhatsApp" button kept

## Update 2026-11 (round 4) – Multilingua
- Language switcher (top nav, SVG flags) IT/EN/DE/ES/FR; dictionaries in frontend/src/i18n/{it,en,de,es,fr}.js (Italian = source text), LangProvider in i18n/index.js (localStorage + browser-language default, html lang, page title, date-fns calendar locale)
- All sections, gallery captions, form, toasts, WhatsApp prefilled texts translated; booking stores `lang`, owner email shows "Lingua del sito" (email to owner stays Italian)

## Update 2026-11 (round 5)
- Request form: one age select (0–17, "meno di 1 anno") per child, required when "con bambini"; stored as `children_ages`; shown in owner email ("Bambini: Sì, 2 (età: 3 anni, 12 anni)") and in the prefilled WhatsApp text, in all 5 languages

## Update 2026-11 (round 6)
- Hero title now "La tua villa al mare nel sud Sardegna" (EN "Your seaside villa in southern Sardinia", DE "Ihre Villa am Meer im Süden Sardiniens", ES "Tu villa junto al mar en el sur de Cerdeña", FR "Votre villa en bord de mer dans le sud de la Sardaigne"); page title/og:title updated (localized document.title)
- "erba vera" → "Giardino con prato erboso" everywhere (all languages); big garden word "Prato."/Lawn./Rasen./Césped./Pelouse.
- Added: veranda text "Veranda per consumare i pasti, luminosa e con la giusta privacy", motorbike indoor secure parking, stendino + vasca, smart TV also in bedroom (all languages)

## Update 2026-11 (round 7) – Recensioni
- Section "Recensioni degli ospiti" (#recensioni, nav link) with 4 real reviews from owner (frontend/src/lib/reviews.js: Andrea UK 09/2026, Ingo S. DE 06/2026, Adam PL, Gianfranco IT 08/2025), all 10/10, original text + faithful translations in 5 languages, "Mostra originale/traduzione" toggle; summary 10/10 with category scores computed only from provided scores; no platform named, no surnames

## Update 2026-11 (round 8)
- New highlighted section "Allenamento all'aperto" (#allenamento, Training.jsx, coral box) after Garden: sbarre con parallele, parallele medie e basse, anelli, alcuni pesi, step, materassino; CrossFit/calisthenics/allenamento funzionale; marquee item added; Sport card + amenities updated (5 languages)
- Amenities Comfort: phon, ferro e asse da stiro (5 languages)
- Sea/position box: market e discount di passaggio verso la spiaggia, valigia termica rigida + borse frigo, mezzi pubblici a ~250 m; cool box added to amenities "Mare e svago"

## Placeholders still needed
- Check-in/out hours

## Backlog
- P0: private requests page; automatic WhatsApp alert (needs Twilio/Meta credentials)
- P1: real reviews, online payments (later, on request), confirmation email to guest in their language
- P2: blocked-dates admin, availability sync with Booking/Airbnb calendars
