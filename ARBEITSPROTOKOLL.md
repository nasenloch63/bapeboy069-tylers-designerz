# Arbeitsprotokoll — BapeBoy069 / Tylers Designerz (Stand 2027)

**Projekt:** UGC Creator Plattform, 3D Vintage Bapesta Scroll Showcase, Curated Archive Webshop & Custom Piece Sourcing Concierge  
**Creator:** Jeremy Tyler Wolfram aka **`BapeBoy069`** (`@BapeBoy069` auf Instagram & TikTok)  
**Ursprungs-URL:** `https://v0-tylers-designerz-website.vercel.app/`  
**Neues GitHub-Repository:** `https://github.com/nasenloch63/bapeboy069-tylers-designerz`  
**Datum:** 26.11.2026  

---

## Chronologischer Arbeitsverlauf

| Phase | Status | Durchgeführte Arbeiten & Ergebnisse |
| :--- | :--- | :--- |
| **01 · Bestandsanalyse & Audit** | ✅ Erledigt | Live-Quelle von `v0-tylers-designerz-website.vercel.app` (1.375 Zeilen Single-File-HTML + `hero-campaign.jpg`) vollständig analysiert. Kritische Defizite identifiziert: fehlende Creator-Identität (`Jeremy Tyler Wolfram / BapeBoy069`), fehlende Social-Buttons, generische `picsum.photos`-Platzhalter, fehlender Warenkorb, fehlendes Piece-Sourcing, fehlendes UGC-Portfolio, kein 3D-Erlebnis, keine SEO/GEO-Struktur. |
| **02 · Benchmark-Vergleich & SEO/GEO-Konzept** | ✅ Erledigt | Vergleich unseres 3-in-1-Hybrid-Konzepts gegen 4 Markt-Archetypen (Canva/Notion-UGC-Templates, Squarespace-Creator-Sites, UGC-Marktplätze wie Pitchlo/Billo, Streetwear-Resale-Stores wie Grailed) dokumentiert in `KONZEPT_BENCHMARK_SEO_GEO.md` und `docs/KONZEPT_BENCHMARK_SEO_GEO.md`. |
| **03 · Neues GitHub-Repo & Vite-Setup** | ✅ Erledigt | Öffentliches GitHub-Repository `nasenloch63/bapeboy069-tylers-designerz` angelegt, Vite (`vanilla`) + `three` (WebGL2) + `lenis` (Smooth Scroll) sauber mit Chunk-Splitting (`vite.config.js`) und `vercel.json` (Security- & Cache-Header) aufgesetzt. |
| **04 · Editorial Asset-Produktion & Optimierung** | ✅ Erledigt | 12 maßgeschneiderte, einheitlich ausgeleuchtete Harajuku-Obsidian-Studio-Visuals generiert (6 Vintage-BAPE/Archive-Produktfotos, 4 vertikale 9:16 UGC-Reel-Frames, 1 Creator-Editorial-Portrait, 1 16:9 OpenGraph-Hero-Card) — ein fehlgenerierter Entwurf mit falschem Sneaker-Logo wurde bei der Sichtprüfung aussortiert und authentisch neu generiert. Alle Assets mit Pillow auf WebP + Progressive JPEG (`66–135 KB`) für optimale Core Web Vitals komprimiert. |
| **05 · 3D Vintage Bapesta WebGL2 Engine** | ✅ Erledigt | Prozedurales 3D-Bapesta-Low-FS-001-Modell in `src/three/` entwickelt: parametrischer Sneaker-Leisten, PBR-Clearcoat-Lackleder (`clearcoat: 1.0`), prozedurale 1st-Camo-Woodland-Textur, perforierte Toebox, beidseitiger 3D-Shooting-Star-Blitz (STA), 3D-Schnürsenkel, metallischer `BAPE`-Dubrae, geprägte Midsole, gewebtes Zungen-Label, Studio-Softbox-HDRI (`PMREMGenerator`), 4-Kapitel-Scroll-Choreografie & interaktives 360°-Colorway-Vault-Lab (4 Vintage-Colorways + Layer-Ansicht). |
| **06 · UGC Hub, Archive Webshop, Sourcing & Admin** | ✅ Erledigt | Prominente `@BapeBoy069` Instagram- & TikTok-Buttons in Header, Hero, UGC-Hub, Sourcing-Bestätigung & Footer integriert. Filterbarer 9:16 UGC-Reel-Showcase + Case-Study-Lightbox + Brand-Briefing-Modal. Archive Webshop mit Filter/Suche/Sortierung, Quick-View inkl. 7-Punkte-Legit-Check & voll funktionalem Slide-Over-Cart-Drawer. Custom Piece Sourcing Concierge mit Marken-Chips, Budget-Slider, Referenzbild-Vorschau, Ticket-ID & 1-Klick-DM-Text für `@BapeBoy069`. Persistentes `#admin`-Cockpit (`tylers2025`, `localStorage`) für Inventar, Sourcing-Anfragen, UGC-Briefs & Bestellungen. |
| **07 · SEO, GEO & Domain-Readiness** | ✅ Erledigt | Vollständiger JSON-LD `@graph` (`Person`, `OnlineStore`, `Service`, `ItemList`/`Product`, `FAQPage`), `public/llms.txt`, `public/llms-full.txt`, AI-Crawler-freundliche `public/robots.txt`, `public/sitemap.xml`, `favicon.svg` sowie zentrale Domain-Konfiguration (`src/config/site.js` & `.env.example` mit `VITE_SITE_URL`). |
| **08 · Visuelle & Funktionale QA (3 Iterationen)** | ✅ Erledigt | Produktions-Build (`npm run build`, 0 Fehler) + Headless-Chrome/Playwright-Tests mit WebGL (Desktop `1440×900` & Mobile `390×844`, Dark & Light Mode, Scroll-Kapitel, Colorway-Switch, Cart-Drawer, Piece-Sourcing-Submit). Dabei entdeckte Layout- & 3D-Details (Fallback-`[hidden]`-Override, 3D-Kamera-Distanz, STA-Flanken-Kontur, Desktop-Hamburger-Ausblendung, Single-Line-Nav, Light-Mode-Instant-Snap, Mobile-Header-Skalierung, H1-Wortumbruch & Scroll-Reveal-Trigger) konsequent behoben und erneut verifiziert (`0` Konsolenfehler, `0` fehlgeschlagene Requests, `0px` horizontaler Overflow). |
| **09 · GitHub-Push & Vercel-Anbindung** | ✅ Erledigt | Alle Dateien auf `main` nach `https://github.com/nasenloch63/bapeboy069-tylers-designerz` gepusht. Git-Repository erfolgreich mit dem Vercel-Projekt `v0-tylers-designerz-website` verbunden; Auto-Deployment auf `main` angestoßen und Live-Status verifiziert. |
| **10 · `tylers-designers.de` Overhaul, Tartan-Ape-Monogramm & Hybrid A+C Vinted Vault** | ✅ Erledigt | Komplette Umstellung auf **`https://tylers-designers.de`** und Jeremys echte Stil-DNA (`JeremyUGC` kuratiert & brand-safe gecroppt, 14 echte Fotos + neues OG-Card-Visual). Nahtloses **Burberry-Tartan × Ape-Head & STA Monogramm** (`monogram-tartan-dark/light/glow.svg`), 069 Mint/Obsidian/Glow-Palette, **3D Mint/White Patent & City-Camo-Glow Bapesta** inkl. Glow-in-the-Dark Toggle, **YouTube `@BapeBoy069`** in Header/Hero/UGC-Spotlight/Mobile-Drawer/Footer/JSON-LD, **069 Fit Breakdown** Lookbook, **Purple-Brand Hangtag-Karten**, **0 Eyebrow-Unterüberschriften**, **Reduced-Motion-sicherer Dark/Light-Mode-Fix** (6× Rapid-Toggle + Reload-Persistenz unter `prefers-reduced-motion: reduce` verifiziert) sowie **Hybrid A+C Live Vinted Vault** (`api/vinted-shop.js`, `api/vinted-sync.js`, `api/_vintedStore.js`, Hobby-Cron + 15-Min SWR + 1-Klick-Bookmarklet & JSON-Paste in `#admin`). |

---

## Zugangsdaten & Wichtige Pfade

- **Live Domain:** `https://tylers-designers.de`
- **Live Vinted Schrank:** `https://www.vinted.de/member/287855403-fendimandy` (`@fendimandy` / ID `287855403`)
- **Admin & Hybrid Vinted Sync Route:** `/#admin` (Standard-Passwort: `tylers2025`, optional per Vercel Env `VINTED_SYNC_TOKEN`)
- **Vercel Env Vars (Option A + KV):** `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `VINTED_SYNC_TOKEN`, `VINTED_API_PROVIDER`, `VINTED_API_KEY` (Details in `docs/VERCEL_DOMAIN_GUIDE.md`)
- **GEO/AI-Kontextdateien:** `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml`

