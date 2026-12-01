export const VINTED_CONFIG = {
  userId: process.env.VINTED_USER_ID || '287855403',
  username: process.env.VINTED_USERNAME || 'fendimandy',
  profileUrl: 'https://www.vinted.de/member/287855403-fendimandy',
  kvKey: 'td069:vinted_wardrobe:v1',
  staleMs: 15 * 60 * 1000, // 15 Minuten Auto-Revalidate bei Option A
};

export const CURATED_ARCHIVE_ITEMS = [
  {
    id: 'curated-mint-bapesta',
    vintedId: null,
    lot: '069 // 01',
    name: 'Bapesta Low Patent — Mint / White',
    brand: 'A Bathing Ape (BAPE)',
    category: 'Bapesta',
    size: 'EU 42–43',
    condition: '9.3 / 10 Archive',
    price: 490,
    currency: 'EUR',
    image: '/images/jeremy-bapesta-mint.webp',
    fallbackImage: '/images/jeremy-bapesta-mint.jpg',
    vintedUrl: VINTED_CONFIG.profileUrl,
    featured: true,
    source: 'curated',
    measurements: 'Innensohle geprüft · Original STA-Proportion & Metall-Dubrae',
    legitCheck: '7-Punkte Legit-Check durch Jeremy (@BapeBoy069) inkl. Patent-Struktur & Midsole-Prägung.',
    description: 'Signature Mint-White Bapesta Low aus Jeremys persönlicher 069-Rotation.',
  },
  {
    id: 'curated-city-camo-glow',
    vintedId: null,
    lot: '069 // 02',
    name: 'City Camo Shark Full-Zip — Glow-in-the-Dark',
    brand: 'A Bathing Ape (BAPE)',
    category: 'Hoodies',
    size: 'L',
    condition: 'VNDS · Mit Tag (555 €)',
    price: 460,
    currency: 'EUR',
    image: '/images/jeremy-glow-camo.webp',
    fallbackImage: '/images/jeremy-glow-camo.jpg',
    vintedUrl: VINTED_CONFIG.profileUrl,
    featured: true,
    source: 'curated',
    measurements: 'Heavy Japanese Fleece · Phosphoreszierender City-Camo-Print',
    legitCheck: 'Original BAPE Hangtag (EUR 555,00), Sleeve-Ape-Tag & YKK-Zipper dokumentiert.',
    description: 'Graues City Camo bei Tag, leuchtendes Giftgrün bei Nacht — ikonisches BAPE-Statement.',
  },
  {
    id: 'curated-mint-shark-goggle',
    vintedId: null,
    lot: '069 // 03',
    name: 'Mint Camo Shark Full-Zip Hoodie',
    brand: 'A Bathing Ape (BAPE)',
    category: 'Hoodies',
    size: 'M / L',
    condition: '9.2 / 10 Archive',
    price: 420,
    currency: 'EUR',
    image: '/images/jeremy-mint-goggles.webp',
    fallbackImage: '/images/jeremy-mint-goggles.jpg',
    vintedUrl: VINTED_CONFIG.profileUrl,
    featured: true,
    source: 'curated',
    measurements: '480gsm Baumwoll-Fleece · Vollständiger Shark-Kapuzen-Zip',
    legitCheck: 'Gewebtes Ape-Sleeve-Tag, WGM-Chenille-Stickerei & Washtag-Font verifiziert.',
    description: 'Seltener Mint/Teal Shark Full-Zip — Herzstück von Jeremys Signature-Fits.',
  },
  {
    id: 'curated-purple-denim-black',
    vintedId: null,
    lot: '069 // 04',
    name: 'Purple Brand P001 Distressed Paint-Splatter Denim',
    brand: 'Purple Brand',
    category: 'Denim',
    size: 'W30 / W31',
    condition: '9.5 / 10 · Mit Hangtag',
    price: 265,
    currency: 'EUR',
    image: '/images/jeremy-fit-burberry.webp',
    fallbackImage: '/images/jeremy-fit-burberry.jpg',
    vintedUrl: VINTED_CONFIG.profileUrl,
    featured: true,
    source: 'curated',
    measurements: 'Low-Rise Skinny Stack · Original weißes PURPLE-Hangtag erhalten',
    legitCheck: 'Original Purple Brand Metall-Hardware, Innen-Print & Tag-Kette authentifiziert.',
    description: 'Schwarze Distressed Denim mit Paint-Splatter und ikonischem weißem Hangtag.',
  },
  {
    id: 'curated-star-zip-acid',
    vintedId: null,
    lot: '069 // 05',
    name: 'All-Over Star Zip Hoodie + Acid Purple Stack',
    brand: 'BAPE / Purple Brand',
    category: 'Hoodies',
    size: 'L',
    condition: '9.1 / 10 Archive',
    price: 340,
    currency: 'EUR',
    image: '/images/jeremy-fit-starzip.webp',
    fallbackImage: '/images/jeremy-fit-starzip.jpg',
    vintedUrl: VINTED_CONFIG.profileUrl,
    featured: false,
    source: 'curated',
    measurements: 'Boxy Streetwear Cut · Schwere Rippenbündchen',
    legitCheck: 'Persönlich geprüft von Jeremy Tyler Wolfram (@BapeBoy069).',
    description: 'Grau-Navy Star Full-Zip perfekt kombiniert mit Acid-Wash Denim & Grey Bapestas.',
  },
  {
    id: 'curated-prada-nylon',
    vintedId: null,
    lot: '069 // 06',
    name: 'Prada Vintage Tessuto Nylon Crossbody — Ice Blue',
    brand: 'Prada',
    category: 'Accessories',
    size: 'One Size',
    condition: '8.9 / 10 Vintage',
    price: 390,
    currency: 'EUR',
    image: '/images/jeremy-prada-bag.webp',
    fallbackImage: '/images/jeremy-prada-bag.jpg',
    vintedUrl: VINTED_CONFIG.profileUrl,
    featured: false,
    source: 'curated',
    measurements: 'Compact Crossbody · Emailliertes Prada-Dreieck & Lampo-Zip',
    legitCheck: 'Triangolo-Schriftbild, Innenfutter-Jacquard & Reißverschluss-Prägung geprüft.',
    description: 'Seltene hellblaue Vintage-Prada-Nylon-Umhängetasche mit authentischer Patina.',
  },
];

export function inferCategory(text = '') {
  const s = String(text).toLowerCase();
  if (/bapesta|sneaker|shoe|schuh|dunk|jordan|2002r|runner|road sta|sk8/.test(s)) return 'Bapesta';
  if (/hoodie|shark|zip|pullover|sweat|crewneck|fleece/.test(s)) return 'Hoodies';
  if (/jeans|denim|purple|hose|pants|cargo|jogger/.test(s)) return 'Denim';
  if (/jacke|jacket|puffer|vest|weste|coat|mantel|varsity|goggle/.test(s)) return 'Jackets';
  if (/shirt|tee|longsleeve|polo|trikot/.test(s)) return 'Tees';
  if (/tasche|bag|prada|gürtel|belt|ferragamo|schal|scarf|beanie|mütze|cap|balaclava/.test(s)) return 'Accessories';
  return 'Archive';
}

function parsePrice(raw) {
  if (raw == null) return 0;
  if (typeof raw === 'number') return Math.round(raw);
  if (typeof raw === 'object') {
    const val = raw.amount ?? raw.numeric ?? raw.value ?? 0;
    return Math.round(Number(String(val).replace(',', '.')) || 0);
  }
  const cleaned = String(raw).replace(/[^\d.,]/g, '').replace(',', '.');
  return Math.round(Number(cleaned) || 0);
}

export function normalizeVintedItems(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .filter((item) => item && typeof item === 'object' && !item.is_closed && !item.is_draft)
    .map((item, idx) => {
      const id = String(item.vintedId || item.id || `v-${idx + 1}`);
      const title = String(item.title || item.name || 'Archive Piece').trim();
      const brand = String(item.brand_title || item.brand?.title || item.brand || 'Designer Archive').trim();
      const size = String(item.size_title || item.size || 'One Size').trim();
      const condition = String(item.status || item.condition || 'Sehr gut').trim();
      const price = parsePrice(item.price ?? item.total_item_price);
      const currency = String(item.currency || item.price?.currency_code || 'EUR').toUpperCase();

      const photoList = [];
      if (item.photo?.full_size_url || item.photo?.url) {
        photoList.push(item.photo.full_size_url || item.photo.url);
      }
      if (Array.isArray(item.photos)) {
        item.photos.forEach((ph) => {
          const u = typeof ph === 'string' ? ph : ph?.full_size_url || ph?.url;
          if (u && !photoList.includes(u)) photoList.push(u);
        });
      }
      if (typeof item.image === 'string' && item.image && !photoList.includes(item.image)) {
        photoList.unshift(item.image);
      }

      const mainImage = photoList[0] || '/images/jeremy-bapesta-mint.jpg';
      const rawUrl = item.vintedUrl || item.url || item.path || '';
      let vintedUrl = VINTED_CONFIG.profileUrl;
      if (rawUrl.startsWith('http')) {
        vintedUrl = rawUrl;
      } else if (rawUrl.startsWith('/')) {
        vintedUrl = `https://www.vinted.de${rawUrl}`;
      } else if (/^\d+$/.test(id)) {
        vintedUrl = `https://www.vinted.de/items/${id}`;
      }

      const category = item.category || inferCategory(`${title} ${brand}`);

      return {
        id: `vinted-${id}`,
        vintedId: /^\d+$/.test(id) ? id : null,
        lot: `VINTED // ${String(idx + 1).padStart(2, '0')}`,
        name: title,
        brand,
        category,
        size,
        condition,
        price,
        currency,
        image: mainImage,
        fallbackImage: mainImage,
        photos: photoList.slice(0, 6),
        vintedUrl,
        likes: Number(item.favourite_count ?? item.likes ?? 0) || 0,
        featured: idx < 4,
        source: 'vinted-live',
        measurements: item.measurements || `${brand} · Größe ${size} · Direkt über @${VINTED_CONFIG.username}`,
        legitCheck:
          item.legitCheck ||
          'Persönlich von Jeremy Tyler Wolfram (@BapeBoy069) gelistet & über Vinted-Käuferschutz abgesichert.',
        description:
          item.description ||
          `${brand} — Zustand: ${condition}. Direkt auf Jeremys offiziellem Vinted-Account (@${VINTED_CONFIG.username}) verfügbar.`,
      };
    });
}

function getKvEnv() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  return { url: url.replace(/\/+$/, ''), token, enabled: Boolean(url && token) };
}

export function hasKvConfigured() {
  return getKvEnv().enabled;
}

export async function readCachedWardrobe() {
  const kv = getKvEnv();
  if (!kv.enabled) return null;
  try {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(VINTED_CONFIG.kvKey)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.result) return null;
    return typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
  } catch {
    return null;
  }
}

export async function writeCachedWardrobe(payload) {
  const kv = getKvEnv();
  if (!kv.enabled) return false;
  try {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(VINTED_CONFIG.kvKey)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function hasAutoApiConfigured() {
  return Boolean(process.env.VINTED_CUSTOM_FEED_URL || process.env.VINTED_API_KEY);
}

/**
 * Option A: Managed Vinted API Auto-Sync (ScrapeBadger, Apify oder Custom Feed URL).
 * Aktiviert sich automatisch, sobald die entsprechende Env-Variable in Vercel gesetzt wird.
 */
export async function fetchFromManagedVintedApi() {
  const customUrl = process.env.VINTED_CUSTOM_FEED_URL;
  const apiKey = process.env.VINTED_API_KEY;
  const provider = (process.env.VINTED_API_PROVIDER || 'scrapebadger').toLowerCase();

  if (customUrl) {
    const headers = apiKey ? { Authorization: `Bearer ${apiKey}` } : {};
    const res = await fetch(customUrl, { headers });
    if (!res.ok) throw new Error(`Custom Vinted Feed HTTP ${res.status}`);
    const json = await res.json();
    const raw = Array.isArray(json) ? json : json.items || json.data || [];
    return normalizeVintedItems(raw);
  }

  if (!apiKey) return null;

  if (provider === 'scrapebadger') {
    const endpoint = `https://api.scrapebadger.com/v1/vinted/users/${VINTED_CONFIG.userId}/items?country=de&per_page=48`;
    const res = await fetch(endpoint, {
      headers: { 'x-api-key': apiKey, Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`ScrapeBadger HTTP ${res.status}`);
    const json = await res.json();
    const raw = json.items || json.data?.items || json.data || [];
    return normalizeVintedItems(raw);
  }

  if (provider === 'apify') {
    const actorUrl =
      process.env.VINTED_APIFY_DATASET_URL ||
      `https://api.apify.com/v2/acts/kazkn~vinted-turbo-scraper/run-sync-get-dataset-items?token=${encodeURIComponent(apiKey)}`;
    const isDatasetGet = Boolean(process.env.VINTED_APIFY_DATASET_URL);
    const res = await fetch(actorUrl, {
      method: isDatasetGet ? 'GET' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      ...(isDatasetGet
        ? {}
        : {
            body: JSON.stringify({
              startUrls: [{ url: VINTED_CONFIG.profileUrl }],
              maxItems: 48,
            }),
          }),
    });
    if (!res.ok) throw new Error(`Apify HTTP ${res.status}`);
    const json = await res.json();
    const raw = Array.isArray(json) ? json : json.items || [];
    return normalizeVintedItems(raw);
  }

  return null;
}
