import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/vhs.css';

import Lenis from 'lenis';
import { SITE_CONFIG } from './config/site.js';
import { FAQ_ITEMS } from './data/faq.js';
import { BAPESTA_COLORWAYS } from './three/bapestaModel.js';
import { initBapestaStage } from './three/bapestaStage.js';
import { initShop } from './js/shop.js';
import { initSourcing } from './js/sourcing.js';
import { initUgcHub } from './js/ugc.js';
import { initAdmin } from './js/admin.js';
import { initVhsAudioPlayer } from './js/vhsAudio.js';
import { initVhsExperience } from './js/vhsExperience.js';
import {
  escapeHtml,
  getSavedGlow,
  getSavedTheme,
  saveGlow,
  saveTheme,
  showToast,
} from './js/storage.js';

// =========================================================================
// 1. Dynamic Domain-Ready SEO Canonical / OG Sync (tylers-designers.de)
// =========================================================================
function syncSeoDomainMetadata() {
  const base = SITE_CONFIG.canonicalUrl || SITE_CONFIG.siteUrl;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = `${base}/`;

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = `${base}/`;

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.content = `${base}/images/og-bapeboy069.jpg`;

  const twImage = document.querySelector('meta[name="twitter:image"]');
  if (twImage) twImage.content = `${base}/images/og-bapeboy069.jpg`;
}

// =========================================================================
// 2. Smooth Scroll (Lenis) — respects prefers-reduced-motion
// =========================================================================
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;
if (!reducedMotion) {
  lenis = new Lenis({
    duration: 1.12,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// =========================================================================
// 3. FAQ Accordion Renderer
// =========================================================================
function renderFaq() {
  const faqList = document.getElementById('faqList');
  if (!faqList) return;
  faqList.innerHTML = FAQ_ITEMS.map(
    (item, index) => `
    <details class="faq-item" ${index === 0 ? 'open' : ''}>
      <summary>
        <span>${escapeHtml(item.question)}</span>
        <span class="faq-plus" aria-hidden="true">+</span>
      </summary>
      <div class="faq-answer">${escapeHtml(item.answer)}</div>
    </details>`
  ).join('');
}

// =========================================================================
// 4. Reveal-on-Scroll Observer
// =========================================================================
function initRevealObserver() {
  const els = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!els.length) return;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealInView = () => {
    const vh = window.innerHeight || 900;
    els.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120 && rect.bottom > -120) {
        el.classList.add('is-visible');
      }
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
  );
  els.forEach((el) => io.observe(el));
  window.addEventListener('scroll', revealInView, { passive: true });
  revealInView();
}

// =========================================================================
// 5. Initialize Core Interactive Modules
// =========================================================================
syncSeoDomainMetadata();
renderFaq();
initRevealObserver();

let adminCtrl = null;
let vhsCtrl = null;

const sourcingCtrl = initSourcing({
  onRequestSubmitted: () => adminCtrl?.refresh(),
});

const shopCtrl = initShop({
  onRequestPiece: (prefill) => sourcingCtrl?.prefill(prefill),
  onSyncMetaChanged: () => adminCtrl?.refresh(),
});

initUgcHub({
  openModal: (el) => shopCtrl.openModal(el),
  closeAllOverlays: () => shopCtrl.closeAllOverlays(),
  onUgcSubmitted: () => adminCtrl?.refresh(),
});

vhsCtrl = initVhsExperience({
  onWaitlistUpdated: () => adminCtrl?.refresh(),
});

initVhsAudioPlayer();

adminCtrl = initAdmin({
  onProductsChanged: () => shopCtrl.refresh(),
  onTriggerAutoSync: () => shopCtrl.triggerLiveSync(),
  getSyncMeta: () => shopCtrl.getSyncMeta(),
  onDropDateChanged: () => vhsCtrl?.refreshCountdown(),
});

// =========================================================================
// 6. Initialize 3D Bapesta Scroll Stage & Colorway Vault Lab
// =========================================================================
const CHAPTER_LABELS = [
  '00 / 04 · 069 VHS CHROME',
  '01 / 04 · HERITAGE & CHROME CRAFT',
  '02 / 04 · CITY CAMO GLOW & STA',
  '03 / 04 · 7-PUNKTE LEGIT-CHECK',
  '04 / 04 · 360° COLORWAY LAB',
];

let currentChapter = 0;
let currentColorwayLabel = '069 VHS CHROME';

function syncStageLabel() {
  const labelEl = document.getElementById('stageChapterLabel');
  if (!labelEl) return;
  labelEl.textContent =
    currentChapter === 0
      ? `00 / 04 · ${currentColorwayLabel}`
      : CHAPTER_LABELS[currentChapter] || CHAPTER_LABELS[0];
}

const stageCtrl = initBapestaStage({
  onChapterChange: (chapterIdx) => {
    currentChapter = chapterIdx;
    syncStageLabel();
  },
  onColorwayChange: (cw) => {
    currentColorwayLabel = cw.name.toUpperCase();
    syncStageLabel();
    const nameEl = document.getElementById('vaultColorwayName');
    const subEl = document.getElementById('vaultColorwaySub');
    if (nameEl) nameEl.textContent = cw.name;
    if (subEl) subEl.textContent = cw.subtitle;
    document.querySelectorAll('#colorwaySwatches .swatch-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.cw === cw.id);
    });
  },
});

if (lenis && stageCtrl?.syncScroll) {
  lenis.on('scroll', () => stageCtrl.syncScroll());
}

const swatchesWrap = document.getElementById('colorwaySwatches');
if (swatchesWrap && stageCtrl) {
  swatchesWrap.innerHTML = Object.values(BAPESTA_COLORWAYS)
    .map(
      (cw, idx) => `
    <button type="button" class="swatch-btn ${idx === 0 ? 'is-active' : ''}" data-cw="${cw.id}">
      <span class="swatch-dots">
        ${cw.swatch.map((hex) => `<span style="background:${hex};"></span>`).join('')}
      </span>
      <span>${escapeHtml(cw.name)}</span>
    </button>`
    )
    .join('');

  swatchesWrap.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stageCtrl.setColorway(btn.dataset.cw);
      if (btn.dataset.cw === 'cityGlow' && document.documentElement.dataset.glow !== 'on') {
        applyGlow(true, { silent: true });
      } else if (btn.dataset.cw === 'heritageCheck' && document.documentElement.dataset.theme !== 'heritage') {
        applyTheme('heritage', { silent: true });
      } else if (btn.dataset.cw === 'vhsChrome' && document.documentElement.dataset.theme !== 'vhs') {
        applyTheme('vhs', { silent: true });
      }
    });
  });

  document.getElementById('vaultExplodeBtn')?.addEventListener('click', (e) => {
    const exploded = stageCtrl.toggleExplode();
    e.currentTarget.textContent = exploded ? 'Zusammenbauen' : 'Layer-Ansicht';
  });

  document.getElementById('vaultResetBtn')?.addEventListener('click', () => {
    stageCtrl.resetOrbit();
    const expBtn = document.getElementById('vaultExplodeBtn');
    if (expBtn) expBtn.textContent = 'Layer-Ansicht';
  });

  document.getElementById('vaultSourcePairBtn')?.addEventListener('click', () => {
    const cw = stageCtrl.getColorway();
    sourcingCtrl?.prefill({
      brand: 'Bapesta Sneaker',
      model: `Bapesta Low — ${cw.name}`,
      category: 'Sneaker',
      notes: `Direkt aus dem 3D Bapesta Vault Lab angefragt (${cw.subtitle}).`,
    });
  });
}

// =========================================================================
// 7. BULLETPROOF VHS + Heritage Check + Dark/Light + City-Camo Glow Toggle
//    Works 100% deterministically regardless of prefers-reduced-motion!
// =========================================================================
const themeToggleBtns = document.querySelectorAll('[data-toggle-theme]');
const vhsToggleBtns = document.querySelectorAll('[data-toggle-vhs]');
const heritageToggleBtns = document.querySelectorAll('[data-toggle-heritage]');
const glowToggleBtns = document.querySelectorAll('[data-toggle-glow]');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme, { silent = true } = {}) {
  const normalized =
    theme === 'light' || theme === 'dark' || theme === 'heritage' ? theme : 'vhs';
  const root = document.documentElement;
  const isLight = normalized === 'light';
  const isHeritage = normalized === 'heritage';
  const isVhs = normalized === 'vhs';

  // Instant zero-lag snap regardless of prefers-reduced-motion
  root.classList.add('is-theme-switching');
  root.setAttribute('data-theme', normalized);
  root.style.colorScheme = isLight ? 'light' : 'dark';

  if (isLight || isHeritage || isVhs) {
    root.setAttribute('data-glow', 'off');
    saveGlow(false);
    glowToggleBtns.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
  }
  saveTheme(normalized);

  vhsToggleBtns.forEach((b) => {
    b.classList.toggle('is-active', isVhs);
    b.setAttribute('aria-pressed', String(isVhs));
  });

  heritageToggleBtns.forEach((b) => {
    b.classList.toggle('is-active', isHeritage);
    b.setAttribute('aria-pressed', String(isHeritage));
  });

  themeToggleBtns.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute('aria-label', isLight ? 'Zu Dark Mode wechseln' : 'Zu Light Mode wechseln');
  });

  if (themeMeta) {
    themeMeta.content = isLight ? '#ede8df' : isHeritage ? '#13110f' : isVhs ? '#07080a' : '#080b0b';
  }

  // Force synchronous reflow so all CSS vars & WebGL lighting repaint on this exact frame
  void root.offsetHeight;
  stageCtrl?.setTheme(normalized);
  if (isLight || isHeritage || isVhs) stageCtrl?.setGlow(false);
  vhsCtrl?.syncVideoState(normalized);

  requestAnimationFrame(() => {
    root.classList.remove('is-theme-switching');
  });

  if (!silent) {
    const label = isVhs
      ? '069 VHS Video Theme aktiviert'
      : isHeritage
        ? 'Heritage Check Theme aktiviert'
        : isLight
          ? 'Tartan Canvas Light aktiviert'
          : '069 Obsidian Dark aktiviert';
    showToast(label);
  }
}

function applyGlow(enabled, { silent = true } = {}) {
  const next = Boolean(enabled);
  const root = document.documentElement;
  if (next && root.getAttribute('data-theme') !== 'dark') {
    applyTheme('dark', { silent: true });
  }
  root.setAttribute('data-glow', next ? 'on' : 'off');
  saveGlow(next);

  glowToggleBtns.forEach((b) => {
    b.classList.toggle('is-active', next);
    b.setAttribute('aria-pressed', String(next));
  });

  if (themeMeta && root.getAttribute('data-theme') === 'dark') {
    themeMeta.content = next ? '#050807' : '#080b0b';
  }

  stageCtrl?.setGlow(next);

  if (!silent) {
    showToast(next ? 'City-Camo Glow Mode aktiviert' : 'Glow Mode deaktiviert');
  }
}

// Initialize deterministically on boot (Default: VHS Drop Theme!)
const bootTheme = getSavedTheme();
applyTheme(bootTheme, { silent: true });
if (bootTheme === 'heritage') {
  stageCtrl?.setColorway('heritageCheck');
} else if (bootTheme === 'dark' && getSavedGlow()) {
  applyGlow(true, { silent: true });
  stageCtrl?.setColorway('cityGlow');
}

vhsToggleBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const isCurrentlyVhs = document.documentElement.getAttribute('data-theme') === 'vhs';
    if (isCurrentlyVhs) {
      applyTheme('heritage', { silent: false });
      stageCtrl?.setColorway('heritageCheck');
    } else {
      applyTheme('vhs', { silent: false });
      stageCtrl?.setColorway('vhsChrome');
    }
  });
});

heritageToggleBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const isCurrentlyHeritage = document.documentElement.getAttribute('data-theme') === 'heritage';
    if (isCurrentlyHeritage) {
      applyTheme('dark', { silent: false });
      stageCtrl?.setColorway('mint069');
    } else {
      applyTheme('heritage', { silent: false });
      stageCtrl?.setColorway('heritageCheck');
    }
  });
});

themeToggleBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next, { silent: false });
  });
});

glowToggleBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const isCurrentlyOn = document.documentElement.getAttribute('data-glow') === 'on';
    applyGlow(!isCurrentlyOn, { silent: false });
    if (!isCurrentlyOn && stageCtrl) {
      stageCtrl.setColorway('cityGlow');
    }
  });
});

// =========================================================================
// 8. Mobile Navigation Drawer
// =========================================================================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');

function closeMobileNav() {
  mobileNav?.classList.remove('is-open');
  hamburgerBtn?.setAttribute('aria-expanded', 'false');
}

hamburgerBtn?.addEventListener('click', () => {
  const open = mobileNav?.classList.toggle('is-open');
  hamburgerBtn.setAttribute('aria-expanded', String(Boolean(open)));
});

mobileNav?.querySelectorAll('a, [data-open-portal]').forEach((el) => {
  el.addEventListener('click', closeMobileNav);
});
