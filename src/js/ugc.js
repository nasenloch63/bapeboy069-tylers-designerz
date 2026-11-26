import { SITE_CONFIG } from '../config/site.js';
import { UGC_PACKAGES, UGC_REELS } from '../data/ugc.js';
import { addUgcInquiry, escapeHtml, showToast } from './storage.js';

export function initUgcHub({ openModal, closeAllOverlays, onUgcSubmitted }) {
  const reelsGrid = document.getElementById('ugcReelsGrid');
  const filterWrap = document.getElementById('ugcCategoryFilters');
  const packagesWrap = document.getElementById('ugcPackagesGrid');
  const reelModal = document.getElementById('reelModal');
  const reelModalContent = document.getElementById('reelModalContent');
  const ugcBriefModal = document.getElementById('ugcBriefModal');
  const ugcBriefForm = document.getElementById('ugcBriefForm');
  const ugcPackageSelect = document.getElementById('ugcBriefPackage');

  let activeCat = 'Alle';

  function renderFilters() {
    if (!filterWrap) return;
    const cats = ['Alle', ...new Set(UGC_REELS.map((r) => r.category))];
    filterWrap.innerHTML = cats
      .map(
        (cat) => `
      <button type="button" class="filter-pill ${cat === activeCat ? 'is-active' : ''}" data-ugc-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>`
      )
      .join('');

    filterWrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.ugcCat;
        renderFilters();
        renderReels();
      });
    });
  }

  function renderReels() {
    if (!reelsGrid) return;
    const list = activeCat === 'Alle' ? UGC_REELS : UGC_REELS.filter((r) => r.category === activeCat);

    reelsGrid.innerHTML = list
      .map(
        (reel) => `
      <article class="reel-card">
        <div class="reel-media">
          <picture>
            <source srcset="${escapeHtml(reel.image)}" type="image/webp">
            <img src="${escapeHtml(reel.fallbackImage)}" alt="${escapeHtml(reel.title)} — UGC von Jeremy Tyler Wolfram (@BapeBoy069)" loading="lazy" width="768" height="1376">
          </picture>
          <div class="reel-scrim"></div>
          <div class="reel-top-meta">
            <span class="reel-badge">${escapeHtml(reel.badge)}</span>
            <span class="reel-duration">${escapeHtml(reel.duration)}</span>
          </div>
          <button type="button" class="reel-play-trigger" data-open-reel="${escapeHtml(reel.id)}" aria-label="UGC Case Study ${escapeHtml(reel.title)} ansehen">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6,4 20,12 6,20"/>
            </svg>
          </button>
          <div class="reel-bottom-overlay">
            <p class="reel-hook">${escapeHtml(reel.hook)}</p>
            <span class="mono-tag" style="color:var(--accent-brass); font-size:0.65rem;">${escapeHtml(reel.platform)}</span>
          </div>
        </div>
        <div class="reel-body">
          <h3 class="reel-title">${escapeHtml(reel.title)}</h3>
          <p class="reel-role">${escapeHtml(reel.role)}</p>
        </div>
      </article>`
      )
      .join('');

    reelsGrid.querySelectorAll('[data-open-reel]').forEach((btn) => {
      btn.addEventListener('click', () => openReelCaseStudy(btn.dataset.openReel));
    });
  }

  function openReelCaseStudy(reelId) {
    const reel = UGC_REELS.find((r) => r.id === reelId);
    if (!reel || !reelModal || !reelModalContent) return;

    reelModalContent.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
        <span class="eyebrow">${escapeHtml(reel.badge)} · ${escapeHtml(reel.platform)}</span>
        <button type="button" class="icon-btn" id="closeReelModalBtn" aria-label="Case Study schließen">&times;</button>
      </div>
      <div class="quickview-grid">
        <div class="quickview-media">
          <img src="${escapeHtml(reel.fallbackImage)}" alt="${escapeHtml(reel.title)}" style="aspect-ratio:9/14;">
        </div>
        <div style="display:flex; flex-direction:column; gap:16px;">
          <h3 class="display-h3">${escapeHtml(reel.title)}</h3>
          <p class="serif-italic" style="font-size:1.35rem; line-height:1.3;">${escapeHtml(reel.hook)}</p>
          <p class="lead-copy" style="font-size:0.94rem;">${escapeHtml(reel.summary)}</p>
          <ul class="chapter-specs">
            <li><span>Creator</span><strong>${SITE_CONFIG.creatorFullName} (${SITE_CONFIG.creatorHandleAt})</strong></li>
            <li><span>Produktion</span><strong>${escapeHtml(reel.role)}</strong></li>
            <li><span>Format</span><strong>${escapeHtml(reel.deliverableType)} (${escapeHtml(reel.duration)})</strong></li>
            <li><span>Turnaround</span><strong>${SITE_CONFIG.ugc.turnaround}</strong></li>
          </ul>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:auto;">
            <button type="button" class="btn btn-primary" style="flex:1;" id="reelBookSimilarBtn">Ähnliches Format buchen</button>
            <a href="${escapeHtml(reel.socialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              Live auf @BapeBoy069 ↗
            </a>
          </div>
        </div>
      </div>
    `;

    openModal(reelModal);
    document.getElementById('closeReelModalBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('reelBookSimilarBtn')?.addEventListener('click', () => {
      openBriefModal('Paid-Ads Hook Bundle (3×)');
    });
  }

  function renderPackages() {
    if (!packagesWrap) return;
    packagesWrap.innerHTML = UGC_PACKAGES.map(
      (pkg) => `
      <article class="package-card ${pkg.featured ? 'package-card--featured' : ''}">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
            <span class="mono-tag" style="color:var(--accent-brass);">${escapeHtml(pkg.code)}</span>
            <span class="mono-tag" style="color:var(--ink-muted);">Turnaround: ${escapeHtml(pkg.turnaround)}</span>
          </div>
          <h3 class="display-h3" style="margin-bottom:8px;">${escapeHtml(pkg.name)}</h3>
          <p style="font-size:0.86rem; color:var(--ink-secondary);">${escapeHtml(pkg.idealFor)}</p>
          <ul class="package-list">
            ${pkg.includes.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="btn ${pkg.featured ? 'btn-primary' : 'btn-secondary'}" data-book-pkg="${escapeHtml(pkg.name)}">
          Brand-Briefing anfragen
        </button>
      </article>`
    ).join('');

    packagesWrap.querySelectorAll('[data-book-pkg]').forEach((btn) => {
      btn.addEventListener('click', () => openBriefModal(btn.dataset.bookPkg));
    });
  }

  function openBriefModal(selectedPkg = '') {
    if (selectedPkg && ugcPackageSelect) {
      ugcPackageSelect.value = selectedPkg;
    }
    openModal(ugcBriefModal);
  }

  document.querySelectorAll('[data-open-ugc-brief]').forEach((btn) => {
    btn.addEventListener('click', () => openBriefModal());
  });
  document.getElementById('closeUgcBriefBtn')?.addEventListener('click', closeAllOverlays);

  ugcBriefForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const refId = `TD-UGC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const entry = {
      refId,
      createdAt: new Date().toISOString(),
      brand: document.getElementById('ugcBriefBrand').value.trim(),
      contact: document.getElementById('ugcBriefContact').value.trim(),
      pkg: ugcPackageSelect.value,
      goals: document.getElementById('ugcBriefNotes').value.trim(),
    };
    addUgcInquiry(entry);
    if (onUgcSubmitted) onUgcSubmitted(entry);
    ugcBriefForm.reset();
    closeAllOverlays();
    showToast(`Brand-Briefing ${refId} gesendet! Jeremy antwortet binnen 24h.`);
  });

  renderFilters();
  renderReels();
  renderPackages();
}
