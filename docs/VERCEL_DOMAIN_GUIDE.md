# Vercel Connect & Custom Domain Guide — BapeBoy069 / Tylers Designerz

## 1. Neues GitHub-Repository mit dem bestehenden Vercel-Projekt verbinden

Um das bestehende Vercel-Projekt (`https://v0-tylers-designerz-website.vercel.app/`) direkt mit dem neuen Repository **`nasenloch63/bapeboy069-tylers-designerz`** zu verknüpfen (ohne die URL zu verlieren):

1. Öffne im **Vercel Dashboard** das Projekt **`v0-tylers-designerz-website`**.
2. Navigiere zu **Settings → Git**.
3. Falls dort noch ein älteres Repository oder v0-Link verbunden ist, klicke auf **Disconnect** (deine Domains & Projekt-URL bleiben dabei erhalten!).
4. Klicke auf **Connect Git Repository** → wähle **GitHub** → wähle **`nasenloch63/bapeboy069-tylers-designerz`** (`main` Branch).
5. Prüfe unter **Settings → Build & Deployment**:
   - **Framework Preset:** `Vite` (wird über `vercel.json` automatisch erkannt)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Löse unter **Deployments → Redeploy** (oder per neuem Push auf `main`) das erste automatische Deployment aus.

### Alternative per Vercel CLI (lokal auf deinem Rechner)
```bash
git clone https://github.com/nasenloch63/bapeboy069-tylers-designerz.git
cd bapeboy069-tylers-designerz
npx vercel link     # Bestehendes Projekt "v0-tylers-designerz-website" auswählen
npx vercel --prod   # Direkt live deployen
```

---

## 2. Eigene Domain anschließen & SEO/GEO in 60 Sekunden umstellen

Sobald deine finale Domain feststeht (z. B. `https://bapeboy069.com` oder `https://tylersdesignerz.de`):

1. **Vercel → Settings → Domains**: Neue Domain hinzufügen & DNS-Records (`A` / `CNAME`) beim Registrar hinterlegen.
2. **Vercel → Settings → Environment Variables**:
   - Variable: `VITE_SITE_URL`
   - Wert: `https://deine-neue-domain.de` *(ohne abschließenden Slash)*
3. **Statische SEO/GEO-Dateien im Repo aktualisieren** (Suchen & Ersetzen von `https://v0-tylers-designerz-website.vercel.app` durch deine finale Domain):
   - `index.html` (Canonical & Open Graph URLs)
   - `public/sitemap.xml`
   - `public/robots.txt`
4. **Google Search Console & Bing Webmaster Tools**:
   - Neue Property verifizieren und `https://deine-neue-domain.de/sitemap.xml` einreichen.
   - `https://deine-neue-domain.de/llms.txt` bleibt automatisch für AI-Crawler (ChatGPT Search, Perplexity, Claude) erreichbar.
