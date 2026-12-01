# Vercel Deployment & Hybrid A+C Vinted Live Sync Guide — tylers-designers.de

## 1. Domain & Auto-Deploy (`https://tylers-designers.de`)

Das Repository **`nasenloch63/bapeboy069-tylers-designerz`** (`main` Branch) deployt automatisch über Vercel auf **`https://tylers-designers.de`**.

Empfohlene Base-Variable in **Vercel → Settings → Environment Variables**:
- `VITE_SITE_URL` = `https://tylers-designers.de`

---

## 2. Live Vinted Vault — Hybrid A + C aktivieren (`@fendimandy` / ID `287855403`)

Die Plattform unterstützt **beide Wege parallel** — ohne gegen Vinted-Anti-Bot-Schutz (Cloudflare/DataDome) zu laufen:

### Option C — 0 €/Monat · 1-Klick Sync (sofort nutzbar)
1. *(Für globale Persistenz für alle Besucher empfohlen)*: Im Vercel Dashboard unter **Storage → Create Database → Upstash Redis / Vercel KV** verbinden. Das setzt automatisch `KV_REST_API_URL` und `KV_REST_API_TOKEN`.
2. Optional eigenes Sync-Passwort als Env-Variable setzen: `VINTED_SYNC_TOKEN` (Standard-Fallback ist `tylers2025`).
3. Auf **`https://tylers-designers.de/#admin`** einloggen (`tylers2025`).
4. Den grünen Button **„⚡ Sync Vinted → tylers-designers.de“** per Drag & Drop in die Browser-Lesezeichenleiste ziehen.
5. Auf **`https://www.vinted.de/member/287855403-fendimandy`** einmal auf das Lesezeichen klicken → alle aktiven Artikel werden live gepusht und sofort auf `tylers-designers.de` angezeigt!

### Option A — Vollautomatischer Live-Sync (15-Min SWR + Täglicher Cron)
Für vollautomatische Aktualisierung ohne manuelles Klicken zusätzlich folgende Env-Variablen in Vercel setzen:

| Variable | Beispielwert | Beschreibung |
|---|---|---|
| `VINTED_API_PROVIDER` | `scrapebadger` \| `apify` \| `custom` | Gewählter Managed Vinted API Provider |
| `VINTED_API_KEY` | `sb_live_...` oder `apify_api_...` | API-Key des Providers |
| `VINTED_API_ENDPOINT` | *(nur bei `custom`)* | Eigene JSON-Feed-URL |
| `VINTED_USER_ID` | `287855403` | Optional (Standard bereits `287855403`) |
| `VINTED_SYNC_TOKEN` | `dein-geheimer-token` | Schützt `POST /api/vinted-sync` & Cron |
| `KV_REST_API_URL` | `https://...upstash.io` | Upstash / Vercel KV REST URL |
| `KV_REST_API_TOKEN` | `AX...` | Upstash / Vercel KV REST Token |

> **Vercel Hobby Hinweis:** `vercel.json` nutzt einen Hobby-kompatiblen täglichen Cron (`0 10 * * *`). Zusätzlich aktualisiert `/api/vinted-shop` den Cache bei Besuchern automatisch alle **15 Minuten** (On-Demand SWR), sobald Option A aktiv ist.
