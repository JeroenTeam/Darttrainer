# Darttraining

Een darttraining-app voor alleen, met vrienden of tegen een robot. Werkt offline en is te installeren als app op je laptop, tablet of telefoon.

**Open de app:** https://jeroenteam.github.io/Darttrainer/

## Wat zit erin

- **Wedstrijd:** 501 (legs/sets, first to of best of), Rond de klok, Doubles, Bob's 27, 20 t/m Bull, Tactics, 121 en Balletje balletje, tot 4 spelers of robots
- **Training:** trainingsprogramma's van 30 tot 60 minuten voor singles, doubles, triples, uitgooien en allround, plus een weekschema
- **Voortgang:** records, trends per dag, week, maand of jaar, rapporten als PDF en trainingsadvies
- **Worpanalyse:** meet je worptechniek met de webcam of een video

## Installeren

- **Windows / Mac (Chrome of Edge):** open de app en klik op **Installeren** rechtsonder, of op het installatie-icoon in de adresbalk
- **Android (Chrome):** menu (drie puntjes) → **App installeren**
- **iPhone / iPad (Safari):** deelknop → **Zet op beginscherm**

Na de eerste keer openen werkt de app ook zonder internet.

## Gegevens

Resultaten, profielen en foto's worden alleen bewaard op het apparaat zelf, in de browser. Er wordt niets naar een server gestuurd. Overzetten naar een ander apparaat kan via **Instellingen → Gegevens exporteren** en daarna **Gegevens importeren**.

## Bestanden

| Bestand | Wat het doet |
|---|---|
| `index.html` | de app |
| `manifest.webmanifest` | naam, kleuren en iconen voor het installeren |
| `sw.js` | service worker: zorgt dat de app offline werkt |
| `favicon.ico`, `icons/` | iconen |

**Nieuwe versie uitbrengen:** pas `index.html` aan en verhoog in `sw.js` het versienummer (`darttraining-v1` → `darttraining-v2`). Wie de app geïnstalleerd heeft, krijgt de update automatisch de volgende keer dat hij de app online opent.

## Beveiliging

- Zet nooit wachtwoorden, private keys of geheime API-sleutels in deze repository. Bewaar ze in een `.env`-bestand (staat in `.gitignore`) of, bij GitHub Actions, onder **Settings > Secrets and variables**.
- `package.json` is een lijst van de gebruikte bibliotheken, zodat Dependabot kan waarschuwen bij een bekend lek. Bijwerken moet ook in de app zelf gebeuren, niet alleen in dat bestand.
