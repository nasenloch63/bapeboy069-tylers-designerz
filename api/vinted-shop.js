import {
  CURATED_ARCHIVE_ITEMS,
  VINTED_CONFIG,
  fetchFromManagedVintedApi,
  hasAutoApiConfigured,
  hasKvConfigured,
  readCachedWardrobe,
  writeCachedWardrobe,
} from './_vintedStore.js';

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=180, stale-while-revalidate=600');

  if (req.method !== 'GET') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const forceRefresh = req.query?.refresh === '1' || req.query?.cron === '1';
  const hasKv = hasKvConfigured();
  const hasAutoApi = hasAutoApiConfigured();

  let cached = await readCachedWardrobe();
  const cacheAgeMs = cached?.syncedAt ? Date.now() - new Date(cached.syncedAt).getTime() : Infinity;
  const shouldPullAuto = hasAutoApi && (forceRefresh || !cached || cacheAgeMs > VINTED_CONFIG.staleMs);

  let autoError = null;
  if (shouldPullAuto) {
    try {
      const liveItems = await fetchFromManagedVintedApi();
      if (Array.isArray(liveItems) && liveItems.length > 0) {
        cached = {
          syncMode: 'live-api',
          syncedAt: new Date().toISOString(),
          items: liveItems,
        };
        await writeCachedWardrobe(cached);
      }
    } catch (err) {
      autoError = err?.message || 'Auto-Sync fehlgeschlagen';
    }
  }

  if (cached && Array.isArray(cached.items) && cached.items.length > 0) {
    res.status(200).json({
      ok: true,
      syncMode: cached.syncMode || 'manual-sync',
      syncedAt: cached.syncedAt,
      profileUrl: VINTED_CONFIG.profileUrl,
      username: VINTED_CONFIG.username,
      userId: VINTED_CONFIG.userId,
      hasKv,
      hasAutoApi,
      autoError,
      items: cached.items,
    });
    return;
  }

  res.status(200).json({
    ok: true,
    syncMode: 'curated-fallback',
    syncedAt: null,
    profileUrl: VINTED_CONFIG.profileUrl,
    username: VINTED_CONFIG.username,
    userId: VINTED_CONFIG.userId,
    hasKv,
    hasAutoApi,
    autoError,
    items: CURATED_ARCHIVE_ITEMS,
  });
}
