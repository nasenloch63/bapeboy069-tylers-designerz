import { SITE_CONFIG } from '../config/site.js';
import { FIT_BREAKDOWNS } from '../data/products.js';
import {
  escapeHtml,
  formatEur,
  getProducts,
  getVintedSnapshot,
  getWatchlist,
  normalizeClientVintedItems,
  saveVintedSnapshot,
  saveWatchlist,
  showToast,
} from './storage.js';

export function initShop({ onRequestPiece, onSyncMetaChanged }) {
  const grid = document.getElementById('productGrid');
  const lookbookGrid = document.getElementById('lookbookGrid');
  const filterWrap = document.getElementById('shopCategoryFilters');
  const searchInput = document.getElementById('shopSearchInput');
  const sortSelect = document.getElementById('shopSortSelect');
  const countBadge = document.getElementById('cartBadge');
  const cartDrawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('globalBackdrop');
  const cartBody = document.getElementById('cartItemsBody');
  const cartFooter = document.getElementById('cartFooter');
  const quickViewModal = document.getElementById('quickViewModal');
  const quickViewContent = document.getElementById('quickViewContent');
  const statusText = document.getElementById('vintedStatusText');
  const statusDot = document.getElementById('vintedStatusDot');
  const refreshBtn = document.getElementById('vintedRefreshBtn');

  let activeCategory = 'Alle';
  let searchQuery = '';
  let sortBy = 'featured';
  let lastApiMeta = {
    syncMode: getVintedSnapshot().syncMode,
    syncedAt: getVintedSnapshot().syncedAt,
    hasKv: false,
    hasAutoApi: false,
  };

  function formatSyncLabel(meta, count) {
    if (meta.syncMode === 'live-api' || meta.syncMode === 'manual-sync') {
      const timeStr = meta.syncedAt
        ? new Date(meta.syncedAt).toLocaleString('de-DE', {
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
          })
        : 'aktuell';
      const label = meta.syncMode === 'live-api' ? 'Live-API Sync' : 'Vinted Sync';
      return `${label} · ${count} Pieces · Stand ${timeStr}`;
    }
    return `Vinted Vault @${SITE_CONFIG.vinted.username} · ${count} Archive Highlights · Direkt-Weiterleitung`;
  }

  function updateStatusBar() {
    const items = getProducts();
    if (statusText) statusText.textContent = formatSyncLabel(lastApiMeta, items.length);
    if (statusDot) {
      const isLive = lastApiMeta.syncMode === 'live-api' || lastApiMeta.syncMode === 'manual-sync';
      statusDot.classList.toggle('vinted-live-dot--synced', isLive);
    }
    if (onSyncMetaChanged) onSyncMetaChanged(lastApiMeta);
  }

  async function fetchLiveVinted({ forceRefresh = false, silent = true } = {}) {
    if (refreshBtn && forceRefresh) {
      refreshBtn.disabled = true;
      refreshBtn.textContent = 'Prüfe…';
    }
    try {
      const url = forceRefresh ? `${SITE_CONFIG.vinted.apiEndpoint}?refresh=1` : SITE_CONFIG.vinted.apiEndpoint;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        // Lokaler vite dev ohne Serverless-Runtime — lokale/kuratierte Daten sauber beibehalten
        updateStatusBar();
        return lastApiMeta;
      }
      const data = await res.json();
      if (data?.ok && Array.isArray(data.items) && data.items.length > 0) {
        const currentLocal = getVintedSnapshot();
        const serverIsLive = data.syncMode === 'live-api' || data.syncMode === 'manual-sync';
        const localIsManual = currentLocal.syncMode === 'manual-sync';

        // Server-Live-Daten überschreiben Fallback; lokaler Admin-Sync bleibt erhalten, falls Server noch Fallback sendet
        if (serverIsLive || !localIsManual) {
          const normalized = normalizeClientVintedItems(data.items);
          saveVintedSnapshot({
            syncMode: data.syncMode || 'curated-fallback',
            syncedAt: data.syncedAt || null,
            items: normalized,
          });
        }

        lastApiMeta = {
          syncMode: serverIsLive ? data.syncMode : currentLocal.syncMode,
          syncedAt: serverIsLive ? data.syncedAt : currentLocal.syncedAt,
          hasKv: Boolean(data.hasKv),
          hasAutoApi: Boolean(data.hasAutoApi),
          autoError: data.autoError || null,
        };
        renderCategoryFilters();
        renderProducts();
        renderWatchlist();
        updateStatusBar();
        if (!silent) {
          showToast(
            serverIsLive
              ? `Vinted Vault aktualisiert (${data.items.length} Artikel live).`
              : 'Vinted Vault aktuell (Hybrid A+C bereit).'
          );
        }
      }
    } catch {
      updateStatusBar();
      if (!silent) showToast('Vinted-Schrank direkt über vinted.de erreichbar.');
    } finally {
      if (refreshBtn && forceRefresh) {
        refreshBtn.disabled = false;
        refreshBtn.textContent = 'Sync prüfen';
      }
    }
    return lastApiMeta;
  }

  function getFilteredProducts() {
    const products = getProducts();
    const q = searchQuery.trim().toLowerCase();

    const filtered = products.filter((p) => {
      const catMatch = activeCategory === 'Alle' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
        (p.size || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sortBy === 'featured') filtered.sort((a, b) => Number(b.featured) - Number(a.featured));

    return filtered;
  }

  function renderCategoryFilters() {
    if (!filterWrap) return;
    const products = getProducts();
    const cats = ['Alle', ...new Set(products.map((p) => p.category).filter(Boolean))];
    if (!cats.includes(activeCategory)) activeCategory = 'Alle';

    filterWrap.innerHTML = cats
      .map(
        (cat) => `
      <button type="button" class="filter-pill ${cat === activeCategory ? 'is-active' : ''}" data-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>`
      )
      .join('');

    filterWrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderCategoryFilters();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    if (!grid) return;
    const list = getFilteredProducts();
    const savedIds = new Set(getWatchlist());

    if (!list.length) {
      grid.innerHTML = `
        <div class="package-card" style="grid-column: 1 / -1; text-align:center; padding:44px 24px;">
          <div>
            <h3 class="display-h3" style="margin-bottom:10px;">Aktuell nicht im Vinted-Drop gelistet.</h3>
            <p class="lead-copy" style="margin:0 auto 20px;">Jeremy sourct gesuchte BAPE-, Purple-Brand- &amp; Designer-Pieces direkt auf Anfrage.</p>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
              <a href="#sourcing" class="btn btn-primary" id="emptyStateSourceBtn">Piece anfragen</a>
              <a href="${SITE_CONFIG.vinted.profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Kompletten Vinted-Schrank öffnen ↗</a>
            </div>
          </div>
        </div>
      `;
      document.getElementById('emptyStateSourceBtn')?.addEventListener('click', () => {
        if (onRequestPiece && searchQuery) onRequestPiece({ model: searchQuery });
      });
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const isSaved = savedIds.has(String(p.id));
        const tagLabel = p.source === 'vinted-live' ? 'VINTED' : '069 TAG';
        return `
      <article class="product-card" data-product-id="${escapeHtml(p.id)}">
        <div class="product-media" data-quickview="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="${escapeHtml(p.name)} Details öffnen">
          <picture>
            ${p.image.endsWith('.webp') ? `<source srcset="${escapeHtml(p.image)}" type="image/webp">` : ''}
            <img src="${escapeHtml(p.fallbackImage || p.image)}" alt="${escapeHtml(p.name)} — ${escapeHtml(p.brand)}" loading="lazy" width="896" height="1150">
          </picture>
          <div class="product-badges">
            <span class="archive-lot-chip">${escapeHtml(p.brand)}</span>
            <span class="condition-chip">${escapeHtml(p.condition)}</span>
          </div>
          <div class="vault-hangtag" aria-hidden="true">
            <span>${escapeHtml(tagLabel)}</span>
            <span>${escapeHtml(p.size)}</span>
          </div>
        </div>
        <div class="product-body">
          <div class="product-era-row">
            <span>${escapeHtml(p.lot || 'VINTED VAULT')}</span>
            <span>${escapeHtml(p.size)}</span>
          </div>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="product-meta-line">${escapeHtml(p.description)}</p>
          <div class="product-footer">
            <span class="product-price">${p.price > 0 ? formatEur(p.price) : 'Auf Vinted'}</span>
            <div class="product-card-actions">
              <button type="button" class="icon-btn" data-toggle-watch="${escapeHtml(p.id)}" aria-label="${isSaved ? 'Von Merkliste entfernen' : 'Auf Merkliste speichern'}" aria-pressed="${isSaved}" title="Merkliste">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
              <a href="${escapeHtml(p.vintedUrl || SITE_CONFIG.vinted.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                Vinted ↗
              </a>
            </div>
          </div>
        </div>
      </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-toggle-watch]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWatchlist(btn.dataset.toggleWatch));
    });

    grid.querySelectorAll('[data-quickview]').forEach((el) => {
      const open = () => openQuickView(el.dataset.quickview);
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderLookbook() {
    if (!lookbookGrid) return;
    lookbookGrid.innerHTML = FIT_BREAKDOWNS.map(
      (fit) => `
      <article class="lookbook-card">
        <div class="lookbook-media">
          <picture>
            <source srcset="${escapeHtml(fit.image)}" type="image/webp">
            <img src="${escapeHtml(fit.fallbackImage)}" alt="${escapeHtml(fit.title)} — @BapeBoy069 Fit Breakdown" loading="lazy">
          </picture>
        </div>
        <div class="lookbook-body">
          <h3 class="display-h3" style="font-size:1.12rem;">${escapeHtml(fit.title)}</h3>
          <ul class="lookbook-pieces">
            ${fit.pieces
              .map(
                (piece) => `
              <li>
                <span><strong style="color:var(--ink-primary);">${escapeHtml(piece.name)}</strong></span>
                <button type="button" data-look-brand="${escapeHtml(piece.brand)}" data-look-model="${escapeHtml(piece.name)}">
                  Sourcen ↗
                </button>
              </li>`
              )
              .join('')}
          </ul>
        </div>
      </article>`
    ).join('');

    lookbookGrid.querySelectorAll('[data-look-model]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (onRequestPiece) {
          onRequestPiece({
            brand: btn.dataset.lookBrand,
            model: btn.dataset.lookModel,
            notes: 'Direkt aus Jeremys 069 Lookbook / Fit Breakdown angefragt.',
          });
        }
      });
    });
  }

  function openQuickView(productId) {
    const product = getProducts().find((p) => String(p.id) === String(productId));
    if (!product || !quickViewModal || !quickViewContent) return;

    quickViewContent.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
        <span class="mono-tag" style="color:var(--accent-mint);">${escapeHtml(product.brand)} · ${escapeHtml(product.size)}</span>
        <button type="button" class="icon-btn" id="closeQuickViewBtn" aria-label="Details schließen">&times;</button>
      </div>
      <div class="quickview-grid">
        <div class="quickview-media">
          <picture>
            ${product.image.endsWith('.webp') ? `<source srcset="${escapeHtml(product.image)}" type="image/webp">` : ''}
            <img src="${escapeHtml(product.fallbackImage || product.image)}" alt="${escapeHtml(product.name)}">
          </picture>
        </div>
        <div style="display:flex; flex-direction:column; gap:14px;">
          <h3 class="display-h3">${escapeHtml(product.name)}</h3>
          <div style="display:flex; align-items:baseline; justify-content:space-between; gap:12px;">
            <span class="product-price" style="font-size:1.55rem;">${product.price > 0 ? formatEur(product.price) : 'Preis auf Vinted'}</span>
            <span class="condition-chip">${escapeHtml(product.condition)}</span>
          </div>
          <p class="lead-copy" style="font-size:0.93rem;">${escapeHtml(product.description)}</p>
          <ul class="chapter-specs">
            <li><span>Brand</span><strong>${escapeHtml(product.brand)}</strong></li>
            <li><span>Größe</span><strong>${escapeHtml(product.size)}</strong></li>
            <li><span>Vinted Account</span><strong>${SITE_CONFIG.vinted.handle}</strong></li>
            <li><span>Details</span><strong>${escapeHtml(product.measurements)}</strong></li>
          </ul>
          <div class="legit-box">
            <strong style="display:block; font-family:var(--font-mono); font-size:0.68rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--accent-mint); margin-bottom:4px;">
              ✓ 7-Punkte Legit-Check &amp; Vinted Käuferschutz
            </strong>
            ${escapeHtml(product.legitCheck)}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:auto; padding-top:8px;">
            <a href="${escapeHtml(product.vintedUrl || SITE_CONFIG.vinted.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;">
              Auf Vinted kaufen ↗
            </a>
            <button type="button" class="btn btn-secondary" id="qvSourceOtherSizeBtn">Andere Größe anfragen</button>
          </div>
        </div>
      </div>
    `;

    openModal(quickViewModal);

    document.getElementById('closeQuickViewBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('qvSourceOtherSizeBtn')?.addEventListener('click', () => {
      closeAllOverlays();
      if (onRequestPiece) {
        onRequestPiece({
          brand: product.brand,
          model: product.name,
          notes: `Suche dieses Piece in einer anderen Größe als ${product.size}.`,
        });
      }
    });
  }

  function toggleWatchlist(productId) {
    const id = String(productId);
    const list = getWatchlist();
    const idx = list.indexOf(id);
    if (idx === -1) {
      list.push(id);
      showToast('Piece auf deiner Vault-Merkliste gespeichert.');
    } else {
      list.splice(idx, 1);
      showToast('Piece von der Merkliste entfernt.');
    }
    saveWatchlist(list);
    renderProducts();
    renderWatchlist();
  }

  function renderWatchlist() {
    const products = getProducts();
    const savedIds = getWatchlist().filter((id) => products.some((p) => String(p.id) === String(id)));

    if (countBadge) {
      countBadge.textContent = String(savedIds.length);
      countBadge.style.display = savedIds.length > 0 ? 'grid' : 'none';
    }

    if (!cartBody || !cartFooter) return;

    if (!savedIds.length) {
      cartBody.innerHTML = `
        <div style="text-align:center; padding:52px 12px; color:var(--ink-secondary);">
          <p class="mono-tag" style="color:var(--accent-mint); margin-bottom:10px;">MERKLISTE LEER</p>
          <p style="margin-bottom:20px;">Speichere Pieces aus Jeremys Vinted-Schrank für einen direkten Bundle-Deal per Instagram DM.</p>
          <a href="${SITE_CONFIG.vinted.profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            Vinted-Schrank öffnen ↗
          </a>
        </div>
      `;
      cartFooter.innerHTML = '';
      return;
    }

    const items = savedIds.map((id) => products.find((p) => String(p.id) === String(id))).filter(Boolean);
    const total = items.reduce((sum, p) => sum + (Number(p.price) || 0), 0);

    cartBody.innerHTML = items
      .map(
        (p) => `
      <div class="cart-item">
        <img src="${escapeHtml(p.fallbackImage || p.image)}" alt="${escapeHtml(p.name)}">
        <div style="display:flex; flex-direction:column; gap:6px;">
          <span class="mono-tag" style="color:var(--accent-mint); font-size:0.64rem;">${escapeHtml(p.brand)} · ${escapeHtml(p.size)}</span>
          <strong style="font-size:0.9rem; line-height:1.25;">${escapeHtml(p.name)}</strong>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; gap:8px;">
            <strong>${p.price > 0 ? formatEur(p.price) : 'Vinted'}</strong>
            <div style="display:flex; gap:6px;">
              <a href="${escapeHtml(p.vintedUrl || SITE_CONFIG.vinted.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Vinted ↗</a>
              <button type="button" class="btn btn-ghost btn-sm" data-remove-watch="${escapeHtml(p.id)}" aria-label="Entfernen">&times;</button>
            </div>
          </div>
        </div>
      </div>`
      )
      .join('');

    cartBody.querySelectorAll('[data-remove-watch]').forEach((btn) =>
      btn.addEventListener('click', () => toggleWatchlist(btn.dataset.removeWatch))
    );

    const dmLines = [
      `Hey @BapeBoy069 — ich interessiere mich für diese Pieces aus deinem Vinted Vault (${SITE_CONFIG.vinted.handle}):`,
      ...items.map((p) => `• ${p.name} (${p.size}) — ${p.price > 0 ? formatEur(p.price) : 'Vinted'} (${p.vintedUrl})`),
    ].join('\n');

    cartFooter.innerHTML = `
      <div class="summary-row summary-row--total" style="display:flex; justify-content:space-between; font-family:var(--font-display); font-weight:700; font-size:1.1rem;">
        <span>Auswahl (${items.length})</span>
        <span>${total > 0 ? formatEur(total) : 'Vinted'}</span>
      </div>
      <button type="button" class="btn btn-secondary" id="copyBundleDmBtn" style="width:100%;">Bundle-DM Text kopieren</button>
      <a href="${SITE_CONFIG.socials.instagram.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;">
        Direkt an @BapeBoy069 auf Instagram ↗
      </a>
    `;

    document.getElementById('copyBundleDmBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(dmLines);
        showToast('Bundle-Nachricht kopiert — bereit für Instagram DM!');
      } catch {
        showToast('Öffne direkt @BapeBoy069 auf Instagram.');
      }
    });
  }

  function openCart() {
    closeAllOverlays();
    cartDrawer?.classList.add('is-open');
    backdrop?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function openModal(modalEl) {
    closeAllOverlays();
    modalEl?.classList.add('is-open');
    backdrop?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays() {
    cartDrawer?.classList.remove('is-open');
    document.querySelectorAll('.modal-shell').forEach((m) => m.classList.remove('is-open'));
    backdrop?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeAllOverlays);
  backdrop?.addEventListener('click', closeAllOverlays);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  sortSelect?.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  refreshBtn?.addEventListener('click', () => fetchLiveVinted({ forceRefresh: true, silent: false }));

  renderCategoryFilters();
  renderProducts();
  renderLookbook();
  renderWatchlist();
  updateStatusBar();
  fetchLiveVinted({ forceRefresh: false, silent: true });

  return {
    refresh() {
      renderCategoryFilters();
      renderProducts();
      renderWatchlist();
      updateStatusBar();
    },
    triggerLiveSync: () => fetchLiveVinted({ forceRefresh: true, silent: false }),
    getSyncMeta: () => lastApiMeta,
    openCart,
    openModal,
    closeAllOverlays,
  };
}
