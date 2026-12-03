import { INITIAL_PRODUCTS } from '../data/products.js';
import { SITE_CONFIG } from '../config/site.js';

const KEYS = {
  VINTED_SNAPSHOT: 'td069_vinted_snapshot_v3',
  WATCHLIST: 'td069_watchlist_v3',
  SOURCING: 'td069_sourcing_v3',
  UGC: 'td069_ugc_v3',
  WAITLIST: 'td069_waitlist_v1',
  DROP_TARGET: 'td069_drop_target_v1',
  THEME: 'td069_theme_v5',
  GLOW: 'td069_glow_v3',
};

const SEED_SOURCING = [
  {
    ticketId: 'TD-REQ-2026-0691',
    createdAt: '2026-11-28T18:10:00Z',
    brand: 'Bapesta Sneaker',
    model: 'Bapesta Low Patent Mint / White',
    category: 'Sneaker',
    size: 'EU 43 / US 9.5',
    condition: 'VNDS (9.5/10)',
    budget: 550,
    contact: '@luca.069',
    channel: 'Instagram DM',
    referenceUrl: '',
    notes: 'Gerne inkl. Originalbox & Extra Laces.',
    status: 'In Beschaffung',
  },
];

function safeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
    return true;
  } catch {
    return false;
  }
}

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatEur(amount) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function inferCategoryClient(text = '') {
  const s = String(text).toLowerCase();
  if (/bapesta|sneaker|shoe|schuh|dunk|jordan|2002r|runner|road sta/.test(s)) return 'Bapesta';
  if (/hoodie|shark|zip|pullover|sweat|crewneck|fleece/.test(s)) return 'Hoodies';
  if (/jeans|denim|purple|hose|pants|cargo|jogger/.test(s)) return 'Denim';
  if (/jacke|jacket|puffer|vest|weste|coat|varsity|goggle/.test(s)) return 'Jackets';
  if (/shirt|tee|longsleeve|polo|trikot/.test(s)) return 'Tees';
  if (/tasche|bag|prada|gürtel|belt|ferragamo|schal|scarf|beanie|mütze|cap/.test(s)) return 'Accessories';
  return 'Archive';
}

export function normalizeClientVintedItems(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .filter((item) => item && typeof item === 'object' && !item.is_closed && !item.is_draft)
    .map((item, idx) => {
      const rawId = String(item.vintedId || item.id || `item-${idx + 1}`);
      const title = String(item.title || item.name || 'Archive Piece').trim();
      const brand = String(item.brand_title || item.brand?.title || item.brand || 'Designer Archive').trim();
      const size = String(item.size_title || item.size || 'One Size').trim();
      const condition = String(item.status || item.condition || 'Sehr gut').trim();
      let priceVal = 0;
      const pRaw = item.price ?? item.total_item_price;
      if (typeof pRaw === 'number') priceVal = Math.round(pRaw);
      else if (pRaw && typeof pRaw === 'object') priceVal = Math.round(Number(String(pRaw.amount ?? pRaw.numeric ?? 0).replace(',', '.')) || 0);
      else if (pRaw != null) priceVal = Math.round(Number(String(pRaw).replace(/[^\d.,]/g, '').replace(',', '.')) || 0);

      const mainPhoto =
        item.photo?.full_size_url ||
        item.photo?.url ||
        (Array.isArray(item.photos) && (item.photos[0]?.full_size_url || item.photos[0]?.url || item.photos[0])) ||
        item.image ||
        '/images/jeremy-bapesta-mint.jpg';

      const rawUrl = item.vintedUrl || item.url || item.path || '';
      let vintedUrl = SITE_CONFIG.vinted.profileUrl;
      if (rawUrl.startsWith('http')) vintedUrl = rawUrl;
      else if (rawUrl.startsWith('/')) vintedUrl = `https://www.vinted.de${rawUrl}`;
      else if (/^\d+$/.test(rawId)) vintedUrl = `https://www.vinted.de/items/${rawId}`;

      return {
        id: rawId.startsWith('vinted-') || rawId.startsWith('curated-') || rawId.startsWith('manual-') ? rawId : `vinted-${rawId}`,
        vintedId: /^\d+$/.test(rawId) ? rawId : null,
        lot: item.lot || `VINTED // ${String(idx + 1).padStart(2, '0')}`,
        name: title,
        brand,
        category: item.category || inferCategoryClient(`${title} ${brand}`),
        size,
        condition,
        price: priceVal,
        currency: 'EUR',
        image: mainPhoto,
        fallbackImage: item.fallbackImage || mainPhoto,
        vintedUrl,
        featured: item.featured ?? idx < 4,
        source: item.source || 'vinted-live',
        measurements: item.measurements || `${brand} · Größe ${size} · Vinted ${SITE_CONFIG.vinted.handle}`,
        legitCheck:
          item.legitCheck ||
          'Persönlich von Jeremy Tyler Wolfram (@BapeBoy069) gelistet & über Vinted-Käuferschutz abgesichert.',
        description:
          item.description ||
          `${brand} · Zustand: ${condition}. Direkt auf Jeremys Vinted-Account (${SITE_CONFIG.vinted.handle}) gelistet.`,
      };
    });
}

export function getVintedSnapshot() {
  const stored = safeParse(safeGet(KEYS.VINTED_SNAPSHOT), null);
  if (stored && Array.isArray(stored.items) && stored.items.length > 0) {
    return stored;
  }
  return {
    syncMode: 'curated-fallback',
    syncedAt: null,
    items: [...INITIAL_PRODUCTS],
  };
}

export function saveVintedSnapshot(snapshot) {
  safeSet(KEYS.VINTED_SNAPSHOT, JSON.stringify(snapshot));
}

export function resetVintedSnapshot() {
  const fresh = {
    syncMode: 'curated-fallback',
    syncedAt: null,
    items: [...INITIAL_PRODUCTS],
  };
  saveVintedSnapshot(fresh);
  return fresh;
}

export function getProducts() {
  return getVintedSnapshot().items;
}

export function saveProducts(items, syncMode = 'manual-sync') {
  const prev = getVintedSnapshot();
  saveVintedSnapshot({
    ...prev,
    syncMode,
    syncedAt: new Date().toISOString(),
    items,
  });
}

export function getWatchlist() {
  return safeParse(safeGet(KEYS.WATCHLIST), []);
}

export function saveWatchlist(list) {
  safeSet(KEYS.WATCHLIST, JSON.stringify(list));
}

export function getSourcingRequests() {
  const stored = safeParse(safeGet(KEYS.SOURCING), null);
  if (Array.isArray(stored)) return stored;
  safeSet(KEYS.SOURCING, JSON.stringify(SEED_SOURCING));
  return [...SEED_SOURCING];
}

export function addSourcingRequest(req) {
  const list = getSourcingRequests();
  list.unshift(req);
  safeSet(KEYS.SOURCING, JSON.stringify(list));
  return list;
}

export function updateSourcingStatus(ticketId, status) {
  const list = getSourcingRequests().map((item) =>
    item.ticketId === ticketId ? { ...item, status } : item
  );
  safeSet(KEYS.SOURCING, JSON.stringify(list));
  return list;
}

export function getUgcInquiries() {
  return safeParse(safeGet(KEYS.UGC), []);
}

export function addUgcInquiry(entry) {
  const list = getUgcInquiries();
  list.unshift(entry);
  safeSet(KEYS.UGC, JSON.stringify(list));
  return list;
}

export function getWaitlistEntries() {
  return safeParse(safeGet(KEYS.WAITLIST), []);
}

export function addWaitlistEntry(entry) {
  const list = getWaitlistEntries();
  list.unshift(entry);
  safeSet(KEYS.WAITLIST, JSON.stringify(list));
  return list;
}

export function getDropTargetIso() {
  return safeGet(KEYS.DROP_TARGET) || '';
}

export function saveDropTargetIso(isoStr) {
  if (isoStr) safeSet(KEYS.DROP_TARGET, String(isoStr));
}

export function getSavedTheme() {
  const saved = safeGet(KEYS.THEME);
  return saved === 'light' || saved === 'dark' || saved === 'heritage' || saved === 'vhs' ? saved : 'vhs';
}

export function saveTheme(theme) {
  const normalized = theme === 'light' || theme === 'dark' || theme === 'heritage' ? theme : 'vhs';
  safeSet(KEYS.THEME, normalized);
}

export function getSavedGlow() {
  return safeGet(KEYS.GLOW) === 'on';
}

export function saveGlow(enabled) {
  safeSet(KEYS.GLOW, enabled ? 'on' : 'off');
}

let toastTimer = null;
export function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-open');
  }, 3400);
}
