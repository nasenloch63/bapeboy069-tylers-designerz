import { SITE_CONFIG } from '../config/site.js';
import {
  addOrder,
  escapeHtml,
  formatEur,
  getCart,
  getProducts,
  saveCart,
  showToast,
} from './storage.js';

export function initShop({ onRequestPiece, onOrdersUpdated }) {
  const grid = document.getElementById('productGrid');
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

  let activeCategory = 'Alle';
  let searchQuery = '';
  let sortBy = 'featured';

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
        (p.era || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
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

    if (!list.length) {
      grid.innerHTML = `
        <div class="package-card" style="grid-column: 1 / -1; text-align:center; padding:48px 24px;">
          <div>
            <p class="eyebrow" style="margin-bottom:12px;">Kein Treffer im aktuellen Drop</p>
            <h3 class="display-h3" style="margin-bottom:10px;">Dieses Piece ist aktuell nicht gelistet.</h3>
            <p class="lead-copy" style="margin:0 auto 20px;">Jeremy sourct gesuchte Vintage-BAPE- &amp; Designer-Stücke individuell auf Anfrage.</p>
            <a href="#sourcing" class="btn btn-primary" id="emptyStateSourceBtn">Jetzt Piece anfragen</a>
          </div>
        </div>
      `;
      document.getElementById('emptyStateSourceBtn')?.addEventListener('click', () => {
        if (onRequestPiece && searchQuery) {
          onRequestPiece({ model: searchQuery });
        }
      });
      return;
    }

    grid.innerHTML = list
      .map(
        (p) => `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-media" data-quickview="${p.id}" role="button" tabindex="0" aria-label="${escapeHtml(p.name)} Details öffnen">
          <picture>
            ${p.image.endsWith('.webp') ? `<source srcset="${escapeHtml(p.image)}" type="image/webp">` : ''}
            <img src="${escapeHtml(p.fallbackImage || p.image)}" alt="${escapeHtml(p.name)} — ${escapeHtml(p.era || 'Vintage Archive')}" loading="lazy" width="896" height="1200">
          </picture>
          <div class="product-badges">
            <span class="archive-lot-chip">${escapeHtml(p.lot || `LOT // ${p.id}`)}</span>
            <span class="condition-chip">${escapeHtml(p.condition || 'Verified')}</span>
          </div>
        </div>
        <div class="product-body">
          <div class="product-era-row">
            <span>${escapeHtml(p.era || 'ARCHIVE')}</span>
            <span>${escapeHtml(p.size || 'One Size')}</span>
          </div>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="product-meta-line">${escapeHtml(p.description)}</p>
          <div class="product-footer">
            <span class="product-price">${formatEur(p.price)}</span>
            <div class="product-card-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-quickview="${p.id}">Details</button>
              <button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}" ${p.stock <= 0 ? 'disabled' : ''}>
                ${p.stock > 0 ? '+ Bag' : 'Sold Out'}
              </button>
            </div>
          </div>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(Number(btn.dataset.addCart)));
    });

    grid.querySelectorAll('[data-quickview]').forEach((el) => {
      const open = () => openQuickView(Number(el.dataset.quickview));
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openQuickView(productId) {
    const product = getProducts().find((p) => p.id === productId);
    if (!product || !quickViewModal || !quickViewContent) return;

    quickViewContent.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
        <span class="eyebrow">${escapeHtml(product.lot || 'ARCHIVE PIECE')} · ${escapeHtml(product.era || 'VINTAGE')}</span>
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
            <span class="product-price" style="font-size:1.6rem;">${formatEur(product.price)}</span>
            <span class="condition-chip">${escapeHtml(product.condition || 'Archive Verified')}</span>
          </div>
          <p class="lead-copy" style="font-size:0.94rem;">${escapeHtml(product.description)}</p>
          <ul class="chapter-specs">
            <li><span>Brand / Label</span><strong>${escapeHtml(product.brand || 'Vintage Archive')}</strong></li>
            <li><span>Größe</span><strong>${escapeHtml(product.size || 'Standard')}</strong></li>
            <li><span>Maße &amp; Zubehör</span><strong>${escapeHtml(product.measurements || 'Auf Anfrage')}</strong></li>
            <li><span>Verfügbarkeit</span><strong>${product.stock > 0 ? `${product.stock}× im Archive Vault` : 'Verkauft'}</strong></li>
          </ul>
          <div class="legit-box">
            <strong style="display:block; font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--accent-brass); margin-bottom:4px;">
              ✓ 7-Punkte Legit-Check Zertifiziert
            </strong>
            ${escapeHtml(product.legitCheck || 'Von Jeremy Tyler Wolfram (@BapeBoy069) persönlich auf Authentizität geprüft.')}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:auto; padding-top:8px;">
            <button type="button" class="btn btn-primary" style="flex:1;" id="qvAddCartBtn">In den Warenkorb</button>
            <button type="button" class="btn btn-secondary" id="qvSourceOtherSizeBtn">Andere Größe anfragen</button>
          </div>
        </div>
      </div>
    `;

    openModal(quickViewModal);

    document.getElementById('closeQuickViewBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('qvAddCartBtn')?.addEventListener('click', () => {
      addToCart(product.id);
      closeAllOverlays();
      openCart();
    });
    document.getElementById('qvSourceOtherSizeBtn')?.addEventListener('click', () => {
      closeAllOverlays();
      if (onRequestPiece) {
        onRequestPiece({
          brand: product.category === 'Bapesta' ? 'Bapesta Sneaker' : 'A Bathing Ape (BAPE)',
          model: `${product.name} (${product.era})`,
          category: product.category === 'Bapesta' ? 'Sneaker' : product.category,
          notes: `Suche dieses Piece in einer anderen Größe als ${product.size}.`,
        });
      }
    });
  }

  function addToCart(productId) {
    const product = getProducts().find((p) => p.id === productId);
    if (!product) return;

    const cart = getCart();
    const existing = cart.find((item) => item.productId === productId);
    if (existing) {
      if (existing.qty >= (product.stock || 1)) {
        showToast(`Maximale Archive-Stückzahl (${product.stock}) bereits im Warenkorb.`);
        return;
      }
      existing.qty += 1;
    } else {
      cart.push({ productId, qty: 1 });
    }
    saveCart(cart);
    renderCart();
    showToast(`„${product.name}“ zum Archive Bag hinzugefügt.`);
  }

  function updateCartQty(productId, delta) {
    const products = getProducts();
    const cart = getCart();
    const idx = cart.findIndex((i) => i.productId === productId);
    if (idx === -1) return;

    const product = products.find((p) => p.id === productId);
    const maxStock = product ? Math.max(1, product.stock) : 1;
    const nextQty = cart[idx].qty + delta;

    if (nextQty <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].qty = Math.min(nextQty, maxStock);
    }
    saveCart(cart);
    renderCart();
  }

  function renderCart() {
    const products = getProducts();
    const cart = getCart().filter((entry) => products.some((p) => p.id === entry.productId));
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);

    if (countBadge) {
      countBadge.textContent = String(totalCount);
      countBadge.style.display = totalCount > 0 ? 'grid' : 'none';
    }

    if (!cartBody || !cartFooter) return;

    if (!cart.length) {
      cartBody.innerHTML = `
        <div style="text-align:center; padding:56px 12px; color:var(--ink-secondary);">
          <p class="mono-tag" style="color:var(--accent-brass); margin-bottom:10px;">ARCHIVE BAG LEER</p>
          <p style="margin-bottom:20px;">Entdecke kuratierte Vintage-BAPE-Stücke oder stell eine individuelle Piece-Anfrage.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="cartGoShopBtn">Zum Archive Vault</button>
        </div>
      `;
      cartFooter.innerHTML = '';
      document.getElementById('cartGoShopBtn')?.addEventListener('click', () => {
        closeAllOverlays();
        document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    let subtotal = 0;
    cartBody.innerHTML = cart
      .map((entry) => {
        const p = products.find((item) => item.id === entry.productId);
        if (!p) return '';
        subtotal += p.price * entry.qty;
        return `
        <div class="cart-item">
          <img src="${escapeHtml(p.fallbackImage || p.image)}" alt="${escapeHtml(p.name)}">
          <div style="display:flex; flex-direction:column; gap:6px;">
            <span class="mono-tag" style="color:var(--accent-brass); font-size:0.64rem;">${escapeHtml(p.lot || '')} · ${escapeHtml(p.size || '')}</span>
            <strong style="font-size:0.92rem; line-height:1.25;">${escapeHtml(p.name)}</strong>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
              <div class="qty-controls">
                <button type="button" data-cart-dec="${p.id}" aria-label="Menge verringern">−</button>
                <span class="mono-tag">${entry.qty}</span>
                <button type="button" data-cart-inc="${p.id}" aria-label="Menge erhöhen">+</button>
              </div>
              <strong>${formatEur(p.price * entry.qty)}</strong>
            </div>
          </div>
        </div>`;
      })
      .join('');

    cartBody.querySelectorAll('[data-cart-dec]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.cartDec), -1))
    );
    cartBody.querySelectorAll('[data-cart-inc]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.cartInc), 1))
    );

    const shipping = subtotal >= SITE_CONFIG.shipping.freeThresholdEur ? 0 : SITE_CONFIG.shipping.standardFeeEur;
    const total = subtotal + shipping;
    const freeLeft = Math.max(0, SITE_CONFIG.shipping.freeThresholdEur - subtotal);

    cartFooter.innerHTML = `
      <p class="mono-tag" style="color:${shipping === 0 ? 'var(--accent-camo-bright)' : 'var(--ink-secondary)'}; font-size:0.68rem;">
        ${
          shipping === 0
            ? '✓ Kostenloser versicherter DHL Express Versand freigeschaltet'
            : `Noch ${formatEur(freeLeft)} bis zum kostenlosen versicherten Versand`
        }
      </p>
      <div class="summary-row"><span>Zwischensumme</span><span>${formatEur(subtotal)}</span></div>
      <div class="summary-row"><span>${SITE_CONFIG.shipping.carrier}</span><span>${shipping === 0 ? 'Gratis' : formatEur(shipping)}</span></div>
      <div class="summary-row summary-row--total"><span>Gesamt</span><span>${formatEur(total)}</span></div>
      <form id="cartCheckoutForm" class="form-grid" style="gap:10px; margin-top:6px;">
        <input class="input" id="checkoutName" type="text" placeholder="Dein Name" required>
        <input class="input" id="checkoutContact" type="text" placeholder="Instagram @Handle oder E-Mail" required>
        <button type="submit" class="btn btn-primary" style="width:100%;">Bestellung verbindlich reservieren</button>
      </form>
    `;

    document.getElementById('cartCheckoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const customerName = document.getElementById('checkoutName').value.trim();
      const customerContact = document.getElementById('checkoutContact').value.trim();
      const orderId = `TD-ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const itemsSummary = cart.map((entry) => {
        const p = products.find((x) => x.id === entry.productId);
        return { name: p.name, lot: p.lot, size: p.size, qty: entry.qty, price: p.price };
      });

      addOrder({
        orderId,
        createdAt: new Date().toISOString(),
        customerName,
        customerContact,
        items: itemsSummary,
        total,
        status: 'Reserviert',
      });

      saveCart([]);
      renderCart();
      if (onOrdersUpdated) onOrdersUpdated();

      cartBody.innerHTML = `
        <div class="ticket-confirmation" style="margin-top:8px;">
          <span class="mono-tag" style="color:var(--accent-camo-bright);">✓ ARCHIVE RESERVIERUNG BESTÄTIGT</span>
          <div class="ticket-id">${orderId}</div>
          <p style="font-size:0.88rem; color:var(--ink-primary);">
            Danke ${escapeHtml(customerName)}! Deine Auswahl (${formatEur(total)}) wurde reserviert.
            Jeremy meldet sich zeitnah über <strong>${escapeHtml(customerContact)}</strong> mit Zahlungslink &amp; DHL-Tracking.
          </p>
          <a href="${SITE_CONFIG.socials.instagram.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            Schneller Abschluss via Instagram @BapeBoy069 ↗
          </a>
        </div>
      `;
      cartFooter.innerHTML = '';
      showToast(`Reservierung ${orderId} erfolgreich übermittelt!`);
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

  // Wire controls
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

  renderCategoryFilters();
  renderProducts();
  renderCart();

  return {
    refresh() {
      renderCategoryFilters();
      renderProducts();
      renderCart();
    },
    openCart,
    openModal,
    closeAllOverlays,
  };
}
