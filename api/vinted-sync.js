import {
  VINTED_CONFIG,
  hasKvConfigured,
  normalizeVintedItems,
  writeCachedWardrobe,
} from './_vintedStore.js';

const ALLOWED_ORIGINS = [
  'https://www.vinted.de',
  'https://tylers-designers.de',
  'https://www.tylers-designers.de',
  'https://v0-tylers-designerz-website.vercel.app',
];

function applyCors(req, res) {
  const origin = req.headers?.origin || '';
  if (ALLOWED_ORIGINS.includes(origin) || origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://www.vinted.de');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Sync-Token');
}

export default async function handler(req, res) {
  applyCors(req, res);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const expectedToken = process.env.VINTED_SYNC_TOKEN || 'tylers2025';
  const providedToken = String(req.headers['x-sync-token'] || req.body?.token || '').trim();
  if (!providedToken || providedToken !== expectedToken) {
    res.status(401).json({ ok: false, error: 'Ungültiger Sync-Token.' });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const rawItems = Array.isArray(body) ? body : body.items || body.data || [];
  const normalized = normalizeVintedItems(rawItems);

  if (!normalized.length) {
    res.status(400).json({ ok: false, error: 'Keine gültigen Vinted-Artikel im Payload gefunden.' });
    return;
  }

  const syncedAt = new Date().toISOString();
  const payload = {
    syncMode: 'manual-sync',
    syncedAt,
    profileUrl: VINTED_CONFIG.profileUrl,
    items: normalized,
  };

  const persistedToKv = await writeCachedWardrobe(payload);

  res.status(200).json({
    ok: true,
    count: normalized.length,
    syncedAt,
    persistedToKv,
    hasKv: hasKvConfigured(),
    message: persistedToKv
      ? `${normalized.length} Vinted-Artikel live auf tylers-designers.de gespeichert.`
      : `${normalized.length} Artikel normalisiert (für serverweite Persistenz KV_REST_API_URL in Vercel setzen).`,
    items: normalized,
  });
}
