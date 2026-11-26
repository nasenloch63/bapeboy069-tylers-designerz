import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';

import Lenis from 'lenis';
import { SITE_CONFIG } from './config/site.js';
import { FAQ_ITEMS } from './data/faq.js';
import { BAPESTA_COLORWAYS } from './three/bapestaModel.js';
import { initBapestaStage } from './three/bapestaStage.js';
import { initShop } from './js/shop.js';
import { initSourcing } from './js/sourcing.js';
import { initUgcHub } from './js/ugc.js';
import { initAdmin } from './js/admin.js';
import { escapeHtml, getSavedTheme, saveTheme, showToast } from './js/storage.js';

// =========================================================================
// 1. Dynamic Domain-Ready SEO Canonical / OG Sync
// =========================================================================
function syncSeoDomainMetadata() {
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = `${SITE_CONFIG.siteUrl}/`;

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = `${SITE_CONFIG.siteUrl}/`;

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.content = `${SITE_CONFIG.siteUrl}/images/og-bapeboy069.jpg`;

  const twImage = document.querySelector('meta[name="twitter:image"]');
  if (twImage) twImage.content = `${SITE_CONFIG.siteUrl}/images/og-bapeboy069.jpg`;
}

// =========================================================================
// 2. Smooth Scroll (Lenis) — respects prefers-reduced-motion
// =========================================================================
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;
if (!reducedMotion) {
  lenis = new Lenis({
    duration: 1.15,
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
// 3. FAQ Accordion Renderer (Mirrors JSON-LD FAQPage Schema for GEO)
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

const sourcingCtrl = initSourcing({
  onRequestSubmitted: () => adminCtrl?.refresh(),
});

const shopCtrl = initShop({
  onRequestPiece: (prefill) => sourcingCtrl?.prefill(prefill),
  onOrdersUpdated: () => adminCtrl?.refresh(),
});

initUgcHub({
  openModal: (el) => shopCtrl.openModal(el),
  closeAllOverlays: () => shopCtrl.closeAllOverlays(),
  onUgcSubmitted: () => adminCtrl?.refresh(),
});

adminCtrl = initAdmin({
  onProductsChanged: () => shopCtrl.refresh(),
});

// =========================================================================
// 6. Initialize 3D Vintage Bapesta Scroll Cinema & Colorway Vault Lab
// =========================================================================
const CHAPTER_LABELS = [
  '00 / 04 · BAPEBOY069 VAULT',
  '01 / 04 · 2002 HARAJUKU SILHOUETTE',
  '02 / 04 · 3D STA BOLT & PATENT GLOSS',
  '03 / 04 · LEGIT-CHECK & SOLE PROVENANCE',
  '04 / 04 · 360° INTERACTIVE VAULT LAB',
];

const stageCtrl = initBapestaStage({
  onChapterChange: (chapterIdx) => {
    const labelEl = document.getElementById('stageChapterLabel');
    if (labelEl) labelEl.textContent = CHAPTER_LABELS[chapterIdx] || CHAPTER_LABELS[0];
  },
  onColorwayChange: (cw) => {
    const nameEl = document.getElementById('vaultColorwayName');
    const eraEl = document.getElementById('vaultColorwayEra');
    const subEl = document.getElementById('vaultColorwaySub');
    if (nameEl) nameEl.textContent = cw.name;
    if (eraEl) eraEl.textContent = cw.era;
    if (subEl) subEl.textContent = cw.subtitle;
  },
});

if (lenis && stageCtrl?.syncScroll) {
  lenis.on('scroll', () => stageCtrl.syncScroll());
}

// Render live Colorway Swatch buttons inside Chapter 04 Dock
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
      swatchesWrap.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      stageCtrl.setColorway(btn.dataset.cw);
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
      model: `Bapesta Low FS-001 — ${cw.name} (${cw.era})`,
      category: 'Sneaker',
      notes: `Direkt aus dem 3D Bapesta Vault Lab angefragt (${cw.subtitle}).`,
    });
  });
}

// =========================================================================
// 7. Theme Toggle (Harajuku Obsidian Dark <-> Archival Print Light)
// =========================================================================
const themeToggle = document.getElementById('themeToggleBtn');
const iconSun = document.getElementById('themeIconSun');
const iconMoon = document.getElementById('themeIconMoon');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  saveTheme(theme);
  const isLight = theme === 'light';
  if (iconSun) iconSun.style.display = isLight ? 'none' : 'block';
  if (iconMoon) iconMoon.style.display = isLight ? 'block' : 'none';
  stageCtrl?.setTheme(theme);
}

applyTheme(getSavedTheme());

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  showToast(next === 'light' ? 'Archival Print Mode aktiviert' : 'Harajuku Obsidian Mode aktiviert');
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

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});
