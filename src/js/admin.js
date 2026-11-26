import {
  escapeHtml,
  formatEur,
  getOrders,
  getProducts,
  getSourcingRequests,
  getUgcInquiries,
  resetProducts,
  saveProducts,
  showToast,
  updateSourcingStatus,
} from './storage.js';

const ADMIN_PASS = 'tylers2025';

export function initAdmin({ onProductsChanged }) {
  const publicView = document.getElementById('publicView');
  const adminView = document.getElementById('adminView');
  const authModal = document.getElementById('adminAuthModal');
  const authForm = document.getElementById('adminAuthForm');
  const authInput = document.getElementById('adminPassInput');
  const backdrop = document.getElementById('globalBackdrop');

  const inventoryBody = document.getElementById('adminProductsBody');
  const sourcingBody = document.getElementById('adminSourcingBody');
  const ugcBody = document.getElementById('adminUgcBody');
  const ordersBody = document.getElementById('adminOrdersBody');
  const addForm = document.getElementById('adminAddProductForm');

  let isAuthenticated = false;
  let activeTab = 'inventory';

  function renderAllTables() {
    const products = getProducts();
    if (inventoryBody) {
      inventoryBody.innerHTML = products
        .map(
          (p) => `
        <tr>
          <td><img src="${escapeHtml(p.fallbackImage || p.image)}" alt="" class="admin-thumb"></td>
          <td><strong>${escapeHtml(p.name)}</strong><div class="mono-tag" style="color:var(--ink-muted); font-size:0.65rem;">${escapeHtml(p.lot || '')} · ${escapeHtml(p.era || '')}</div></td>
          <td>${escapeHtml(p.category)}</td>
          <td>${escapeHtml(p.size || '-')}</td>
          <td>${formatEur(p.price)}</td>
          <td>${p.stock}</td>
          <td>
            <button type="button" class="btn btn-danger btn-sm" data-del-product="${p.id}">Löschen</button>
          </td>
        </tr>`
        )
        .join('');

      inventoryBody.querySelectorAll('[data-del-product]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = Number(btn.dataset.delProduct);
          const next = getProducts().filter((item) => item.id !== id);
          saveProducts(next);
          renderAllTables();
          if (onProductsChanged) onProductsChanged();
          showToast('Archive Piece aus dem Shop entfernt.');
        });
      });
    }

    const reqs = getSourcingRequests();
    if (sourcingBody) {
      sourcingBody.innerHTML = reqs.length
        ? reqs
            .map(
              (r) => `
          <tr>
            <td class="mono-tag">${escapeHtml(r.ticketId)}</td>
            <td><strong>${escapeHtml(r.brand)}</strong><br>${escapeHtml(r.model)}</td>
            <td>${escapeHtml(r.size)} · ${escapeHtml(r.condition)}</td>
            <td>${r.budget >= 3000 ? '3.000 €+' : formatEur(r.budget)}</td>
            <td>${escapeHtml(r.contact)}<div class="mono-tag" style="color:var(--ink-muted); font-size:0.64rem;">${escapeHtml(r.channel)}</div></td>
            <td>
              <select class="select" style="padding:6px 10px; font-size:0.8rem;" data-src-status="${escapeHtml(r.ticketId)}">
                ${['Neu', 'In Beschaffung', 'Gefunden', 'Abgeschlossen']
                  .map((st) => `<option value="${st}" ${r.status === st ? 'selected' : ''}>${st}</option>`)
                  .join('')}
              </select>
            </td>
          </tr>`
            )
            .join('')
        : '<tr><td colspan="6" style="text-align:center; padding:32px; color:var(--ink-muted);">Noch keine Piece-Anfragen vorhanden.</td></tr>';

      sourcingBody.querySelectorAll('[data-src-status]').forEach((sel) => {
        sel.addEventListener('change', () => {
          updateSourcingStatus(sel.dataset.srcStatus, sel.value);
          showToast(`Ticket ${sel.dataset.srcStatus} auf „${sel.value}“ gesetzt.`);
        });
      });
    }

    const briefs = getUgcInquiries();
    if (ugcBody) {
      ugcBody.innerHTML = briefs.length
        ? briefs
            .map(
              (b) => `
          <tr>
            <td class="mono-tag">${escapeHtml(b.refId)}</td>
            <td><strong>${escapeHtml(b.brand)}</strong></td>
            <td>${escapeHtml(b.pkg)}</td>
            <td>${escapeHtml(b.contact)}</td>
            <td>${escapeHtml(b.goals || '—')}</td>
          </tr>`
            )
            .join('')
        : '<tr><td colspan="5" style="text-align:center; padding:32px; color:var(--ink-muted);">Noch keine UGC-Briefings eingegangen.</td></tr>';
    }

    const orders = getOrders();
    if (ordersBody) {
      ordersBody.innerHTML = orders.length
        ? orders
            .map(
              (o) => `
          <tr>
            <td class="mono-tag">${escapeHtml(o.orderId)}</td>
            <td><strong>${escapeHtml(o.customerName)}</strong><br>${escapeHtml(o.customerContact)}</td>
            <td>${o.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join('<br>')}</td>
            <td><strong>${formatEur(o.total)}</strong></td>
            <td>${escapeHtml(o.status)}</td>
          </tr>`
            )
            .join('')
        : '<tr><td colspan="5" style="text-align:center; padding:32px; color:var(--ink-muted);">Noch keine Shop-Reservierungen vorhanden.</td></tr>';
    }
  }

  function showTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.adminTab === activeTab);
    });
    document.querySelectorAll('[data-admin-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.adminPanel !== activeTab;
    });
    renderAllTables();
  }

  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => showTab(btn.dataset.adminTab));
  });

  addForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const products = getProducts();
    const nextLotNum = String(products.length + 1).padStart(3, '0');
    const newItem = {
      id: Date.now(),
      lot: `LOT // ${nextLotNum}`,
      name: document.getElementById('admName').value.trim(),
      brand: 'A Bathing Ape (Vintage)',
      era: document.getElementById('admEra').value.trim() || '2005 · ARCHIVE',
      category: document.getElementById('admCategory').value,
      price: Number(document.getElementById('admPrice').value),
      size: document.getElementById('admSize').value.trim() || 'L',
      condition: document.getElementById('admCondition').value.trim() || '9.0 / 10 Archive',
      stock: Number(document.getElementById('admStock').value) || 1,
      featured: true,
      image: document.getElementById('admImage').value.trim() || '/images/bapesta-camo-archive.jpg',
      fallbackImage: document.getElementById('admImage').value.trim() || '/images/bapesta-camo-archive.jpg',
      measurements: 'Verifizierte Archiv-Maße im Vault hinterlegt',
      legitCheck: '7-Punkte Legit-Check durch Jeremy Tyler Wolfram (@BapeBoy069) bestätigt.',
      description: document.getElementById('admDesc').value.trim() || 'Handverlesenes Vintage-Streetwear-Sammlerstück.',
    };
    products.unshift(newItem);
    saveProducts(products);
    addForm.reset();
    renderAllTables();
    if (onProductsChanged) onProductsChanged();
    showToast(`„${newItem.name}“ im Archive Shop veröffentlicht!`);
  });

  document.getElementById('adminResetCatalogBtn')?.addEventListener('click', () => {
    resetProducts();
    renderAllTables();
    if (onProductsChanged) onProductsChanged();
    showToast('Standard-Archive-Katalog wiederhergestellt.');
  });

  document.getElementById('exitAdminBtn')?.addEventListener('click', () => {
    window.location.hash = '#top';
  });

  function handleHashRoute() {
    const isAdminRoute = window.location.hash === '#admin';
    if (isAdminRoute) {
      if (!isAuthenticated) {
        authModal?.classList.add('is-open');
        backdrop?.classList.add('is-open');
        setTimeout(() => authInput?.focus(), 100);
      } else {
        publicView?.classList.add('is-hidden');
        adminView?.classList.add('is-active');
        renderAllTables();
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else {
      publicView?.classList.remove('is-hidden');
      adminView?.classList.remove('is-active');
      authModal?.classList.remove('is-open');
    }
  }

  authForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (authInput.value === ADMIN_PASS) {
      isAuthenticated = true;
      authInput.value = '';
      authModal?.classList.remove('is-open');
      backdrop?.classList.remove('is-open');
      document.body.style.overflow = '';
      handleHashRoute();
      showToast('Willkommen im Tylers Designerz Admin Cockpit.');
    } else {
      authInput.value = '';
      showToast('Passwort ungültig. Hinweis: tylers2025');
      authInput.focus();
    }
  });

  document.getElementById('cancelAdminAuthBtn')?.addEventListener('click', () => {
    authModal?.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    document.body.style.overflow = '';
    window.location.hash = '#top';
  });

  window.addEventListener('hashchange', handleHashRoute);
  showTab('inventory');
  handleHashRoute();

  return {
    refresh: renderAllTables,
  };
}
