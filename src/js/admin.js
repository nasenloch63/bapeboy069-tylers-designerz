import { SITE_CONFIG } from '../config/site.js';
import {
  escapeHtml,
  formatEur,
  getDropTargetIso,
  getProducts,
  getSourcingRequests,
  getUgcInquiries,
  getVintedSnapshot,
  getWaitlistEntries,
  normalizeClientVintedItems,
  resetVintedSnapshot,
  saveDropTargetIso,
  saveProducts,
  saveVintedSnapshot,
  showToast,
  updateSourcingStatus,
} from './storage.js';

const ADMIN_PASS = 'tylers2025';

function buildVintedBookmarklet(siteOrigin, syncToken) {
  const endpoint = `${siteOrigin.replace(/\/+$/, '')}/api/vinted-sync`;
  const userId = SITE_CONFIG.vinted.userId;
  // Clean single-line bookmarklet running inside Jeremy's own logged-in vinted.de tab
  const code = `(async()=>{try{if(!location.hostname.includes('vinted.')){alert('Bitte zuerst https://www.vinted.de/member/${userId}-${SITE_CONFIG.vinted.username} öffnen!');return;}const r=await fetch('/api/v2/users/${userId}/items?per_page=96&order=newest_first',{credentials:'include'});const d=await r.json();const items=d.items||[];if(!items.length){alert('Keine aktiven Artikel gefunden.');return;}const s=await fetch('${endpoint}',{method:'POST',headers:{'Content-Type':'application/json','X-Sync-Token':'${syncToken}'},body:JSON.stringify({items})});const j=await s.json();if(j.ok){alert('Sync erfolgreich: '+j.count+' Vinted-Artikel auf tylers-designers.de aktualisiert!');}else{await navigator.clipboard?.writeText(JSON.stringify(items));alert('JSON in Zwischenablage kopiert — einfach im #admin einfügen! ('+(j.error||'')+')');}}catch(e){alert('Fehler beim Sync: '+e.message);}})();`;
  return `javascript:${encodeURIComponent(code)}`;
}

export function initAdmin({ onProductsChanged, onTriggerAutoSync, getSyncMeta, onDropDateChanged }) {
  const publicView = document.getElementById('publicView');
  const adminView = document.getElementById('adminView');
  const authModal = document.getElementById('adminAuthModal');
  const authForm = document.getElementById('adminAuthForm');
  const authInput = document.getElementById('adminPassInput');
  const backdrop = document.getElementById('globalBackdrop');

  const inventoryBody = document.getElementById('adminProductsBody');
  const sourcingBody = document.getElementById('adminSourcingBody');
  const ugcBody = document.getElementById('adminUgcBody');
  const waitlistBody = document.getElementById('adminWaitlistBody');
  const dropDateForm = document.getElementById('adminDropDateForm');
  const dropDateInput = document.getElementById('adminDropDateInput');
  const addForm = document.getElementById('adminAddProductForm');
  const syncStatusBox = document.getElementById('adminVintedStatusBox');
  const bookmarkletLink = document.getElementById('vintedBookmarkletLink');
  const copyBookmarkletBtn = document.getElementById('copyBookmarkletBtn');
  const pasteForm = document.getElementById('vintedJsonSyncForm');
  const pasteInput = document.getElementById('vintedJsonInput');
  const tokenInput = document.getElementById('vintedSyncTokenInput');
  const testAutoSyncBtn = document.getElementById('adminTestAutoSyncBtn');

  let isAuthenticated = false;
  let activeTab = 'vinted';

  function refreshBookmarklet() {
    if (!bookmarkletLink) return;
    const token = tokenInput?.value.trim() || ADMIN_PASS;
    const origin = SITE_CONFIG.siteUrl || SITE_CONFIG.canonicalUrl;
    bookmarkletLink.href = buildVintedBookmarklet(origin, token);
  }

  function renderSyncStatus() {
    if (!syncStatusBox) return;
    const snap = getVintedSnapshot();
    const meta = getSyncMeta ? getSyncMeta() : {};
    const timeStr = snap.syncedAt
      ? new Date(snap.syncedAt).toLocaleString('de-DE')
      : 'Noch kein Live-Sync (kuratierte Highlights aktiv)';

    syncStatusBox.innerHTML = `
      <ul class="chapter-specs" style="border-top:none; padding-top:0;">
        <li><span>Vinted Profil</span><strong>${SITE_CONFIG.vinted.handle} (ID ${SITE_CONFIG.vinted.userId})</strong></li>
        <li><span>Aktiver Modus</span><strong>${escapeHtml(snap.syncMode)}</strong></li>
        <li><span>Artikel im Vault</span><strong>${snap.items.length} Pieces</strong></li>
        <li><span>Letzter Sync</span><strong>${escapeHtml(timeStr)}</strong></li>
        <li><span>Option A (Auto-API Key)</span><strong>${meta.hasAutoApi ? 'Aktiv ✓' : 'Bereit (Env VINTED_API_KEY in Vercel setzen)'}</strong></li>
        <li><span>Server-Cache (KV)</span><strong>${meta.hasKv ? 'Aktiv ✓' : 'Optional (KV_REST_API_URL in Vercel setzen)'}</strong></li>
      </ul>
    `;
    refreshBookmarklet();
  }

  function renderAllTables() {
    renderSyncStatus();
    const products = getProducts();

    if (inventoryBody) {
      inventoryBody.innerHTML = products
        .map(
          (p) => `
        <tr>
          <td><img src="${escapeHtml(p.fallbackImage || p.image)}" alt="" class="admin-thumb"></td>
          <td>
            <strong>${escapeHtml(p.name)}</strong>
            <div class="mono-tag" style="color:var(--ink-muted); font-size:0.64rem;">${escapeHtml(p.brand)} · ${escapeHtml(p.source || 'curated')}</div>
          </td>
          <td>${escapeHtml(p.category)}</td>
          <td>${escapeHtml(p.size || '-')}</td>
          <td>${p.price > 0 ? formatEur(p.price) : 'Vinted'}</td>
          <td>
            <div style="display:flex; gap:6px;">
              <a href="${escapeHtml(p.vintedUrl || SITE_CONFIG.vinted.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Vinted ↗</a>
              <button type="button" class="btn btn-danger btn-sm" data-del-product="${escapeHtml(p.id)}">Löschen</button>
            </div>
          </td>
        </tr>`
        )
        .join('');

      inventoryBody.querySelectorAll('[data-del-product]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = String(btn.dataset.delProduct);
          const next = getProducts().filter((item) => String(item.id) !== id);
          saveProducts(next);
          renderAllTables();
          if (onProductsChanged) onProductsChanged();
          showToast('Piece aus dem Vault entfernt.');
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

    const leads = getWaitlistEntries();
    if (waitlistBody) {
      waitlistBody.innerHTML = leads.length
        ? leads
            .map(
              (l) => `
          <tr>
            <td class="mono-tag">${escapeHtml(l.id)}</td>
            <td><strong>${escapeHtml(l.contact)}</strong></td>
            <td>${escapeHtml(l.type)}</td>
            <td class="mono-tag">${new Date(l.createdAt).toLocaleString('de-DE')}</td>
          </tr>`
            )
            .join('')
        : '<tr><td colspan="4" style="text-align:center; padding:28px; color:var(--ink-muted);">Noch keine VIP Drop-Alert Anmeldungen vorhanden.</td></tr>';
    }

    if (dropDateInput) {
      const iso = getDropTargetIso();
      if (iso) {
        const d = new Date(iso);
        if (!Number.isNaN(d.getTime())) {
          const pad = (n) => String(n).padStart(2, '0');
          dropDateInput.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
        }
      }
    }
  }

  dropDateForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = dropDateInput?.value;
    if (!val) return;
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return;
    saveDropTargetIso(d.toISOString());
    if (onDropDateChanged) onDropDateChanged();
    showToast('Drop-Countdown aktualisiert!');
  });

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

  tokenInput?.addEventListener('input', refreshBookmarklet);

  copyBookmarkletBtn?.addEventListener('click', async () => {
    refreshBookmarklet();
    try {
      await navigator.clipboard.writeText(bookmarkletLink.href);
      showToast('1-Klick-Sync Bookmarklet-Code kopiert!');
    } catch {
      showToast('Ziehe den grünen Button einfach direkt in deine Lesezeichenleiste.');
    }
  });

  testAutoSyncBtn?.addEventListener('click', async () => {
    if (onTriggerAutoSync) {
      await onTriggerAutoSync();
      renderAllTables();
    }
  });

  pasteForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const rawText = pasteInput?.value.trim();
    if (!rawText) return;
    try {
      const parsed = JSON.parse(rawText);
      const rawItems = Array.isArray(parsed) ? parsed : parsed.items || parsed.data || [];
      const normalized = normalizeClientVintedItems(rawItems);
      if (!normalized.length) {
        showToast('Keine gültigen Vinted-Artikel im JSON gefunden.');
        return;
      }

      // Push zusätzlich an /api/vinted-sync (wenn KV in Vercel aktiv ist, sofort global live!)
      const token = tokenInput?.value.trim() || ADMIN_PASS;
      let persistedServer = false;
      try {
        const res = await fetch(SITE_CONFIG.vinted.syncEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Sync-Token': token },
          body: JSON.stringify({ items: rawItems }),
        });
        const j = await res.json();
        persistedServer = Boolean(j?.ok && j?.persistedToKv);
      } catch {
        // Lokal oder ohne KV — lokaler Snapshot speichert trotzdem sauber
      }

      saveVintedSnapshot({
        syncMode: 'manual-sync',
        syncedAt: new Date().toISOString(),
        items: normalized,
      });
      if (pasteInput) pasteInput.value = '';
      renderAllTables();
      if (onProductsChanged) onProductsChanged();
      showToast(
        persistedServer
          ? `${normalized.length} Vinted-Artikel serverweit live synchronisiert!`
          : `${normalized.length} Vinted-Artikel importiert (lokal aktiv).`
      );
    } catch (err) {
      showToast(`Ungültiges JSON: ${err.message}`);
    }
  });

  addForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const products = getProducts();
    const nextLotNum = String(products.length + 1).padStart(2, '0');
    const newItem = {
      id: `manual-${Date.now()}`,
      vintedId: null,
      lot: `069 // ${nextLotNum}`,
      name: document.getElementById('admName').value.trim(),
      brand: document.getElementById('admBrand')?.value.trim() || 'A Bathing Ape (BAPE)',
      category: document.getElementById('admCategory').value,
      price: Number(document.getElementById('admPrice').value) || 0,
      size: document.getElementById('admSize').value.trim() || 'L',
      condition: document.getElementById('admCondition').value.trim() || '9.2 / 10 Archive',
      featured: true,
      source: 'manual',
      image: document.getElementById('admImage').value.trim() || '/images/jeremy-bapesta-mint.jpg',
      fallbackImage: document.getElementById('admImage').value.trim() || '/images/jeremy-bapesta-mint.jpg',
      vintedUrl: document.getElementById('admVintedUrl')?.value.trim() || SITE_CONFIG.vinted.profileUrl,
      measurements: 'Verifizierte Archive-Specs im Vault hinterlegt',
      legitCheck: '7-Punkte Legit-Check durch Jeremy Tyler Wolfram (@BapeBoy069) bestätigt.',
      description: document.getElementById('admDesc').value.trim() || 'Handverlesenes Piece aus Jeremys Archive.',
    };
    products.unshift(newItem);
    saveProducts(products);
    addForm.reset();
    renderAllTables();
    if (onProductsChanged) onProductsChanged();
    showToast(`„${newItem.name}“ im Vault veröffentlicht!`);
  });

  document.getElementById('adminResetCatalogBtn')?.addEventListener('click', () => {
    resetVintedSnapshot();
    renderAllTables();
    if (onProductsChanged) onProductsChanged();
    showToast('Standard-Vault wiederhergestellt.');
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
      showToast('Tylers Designers Cockpit entsperrt.');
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
  showTab('vinted');
  handleHashRoute();

  return {
    refresh: renderAllTables,
  };
}
