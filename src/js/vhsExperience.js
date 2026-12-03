import { addWaitlistEntry, getDropTargetIso, saveDropTargetIso, showToast } from './storage.js';

/**
 * VHS Streetwear Drop Portal, Live Camcorder HUD Clock, Drop Countdown Timer,
 * VIP Waitlist (SMS/Email) & Optional Tactical Chrome Reticle Cursor
 */
export function initVhsExperience({ onWaitlistUpdated } = {}) {
  const portal = document.getElementById('vhsPortal');
  const vhsVideo = document.getElementById('vhsBgVideo');
  const clockEls = document.querySelectorAll('[data-vhs-clock]');
  const cdDaysEls = document.querySelectorAll('[data-cd-days]');
  const cdHoursEls = document.querySelectorAll('[data-cd-hours]');
  const cdMinsEls = document.querySelectorAll('[data-cd-mins]');
  const cdSecsEls = document.querySelectorAll('[data-cd-secs]');
  const openPortalBtns = document.querySelectorAll('[data-open-portal]');
  const enterBtns = document.querySelectorAll('[data-enter-portal]');
  const waitlistForms = document.querySelectorAll('[data-waitlist-form]');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // 1. Live VHS Camcorder Timestamp (DEC 03 2026 · 21:24:09)
  // =========================================================================
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  function updateClock() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${MONTHS[now.getMonth()]} ${pad(now.getDate())} ${now.getFullYear()} · ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    clockEls.forEach((el) => {
      el.textContent = stamp;
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // =========================================================================
  // 2. Live Drop Countdown Timer (Admin-configurable, auto-rolls forward)
  // =========================================================================
  function getEffectiveTargetMs() {
    const saved = getDropTargetIso();
    const parsed = saved ? Date.parse(saved) : NaN;
    if (!Number.isNaN(parsed) && parsed > Date.now() + 60_000) {
      return parsed;
    }
    // Always default cleanly to upcoming Sunday 20:00 local time (or +3d if <2h away)
    const d = new Date();
    const daysToSun = (7 - d.getDay()) % 7 || 7;
    d.setDate(d.getDate() + daysToSun);
    d.setHours(20, 0, 0, 0);
    if (d.getTime() - Date.now() < 2 * 3600 * 1000) {
      d.setDate(d.getDate() + 7);
    }
    saveDropTargetIso(d.toISOString());
    return d.getTime();
  }

  let targetMs = getEffectiveTargetMs();

  function updateCountdown() {
    const diff = Math.max(0, targetMs - Date.now());
    const totalSecs = Math.floor(diff / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    const pad = (n) => String(n).padStart(2, '0');

    cdDaysEls.forEach((el) => (el.textContent = pad(days)));
    cdHoursEls.forEach((el) => (el.textContent = pad(hours)));
    cdMinsEls.forEach((el) => (el.textContent = pad(mins)));
    cdSecsEls.forEach((el) => (el.textContent = pad(secs)));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================================
  // 3. VHS Enter Portal Gate (1-Click Enter, Auto-Skips Deep Links / #admin)
  // =========================================================================
  function closePortal(targetSelector = null) {
    if (!portal) return;
    portal.classList.add('is-dismissed');
    portal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-portal-open');
    try {
      sessionStorage.setItem('td069_portal_entered', '1');
    } catch {
      // ignore
    }
    if (targetSelector && targetSelector !== '#top') {
      setTimeout(() => {
        document.querySelector(targetSelector)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }, 120);
    }
  }

  function openPortal() {
    if (!portal) return;
    portal.classList.remove('is-dismissed');
    portal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-portal-open');
  }

  // Decide initial portal visibility: show on fresh root visit, auto-skip for deep anchors / #admin / already entered
  const hash = window.location.hash;
  let alreadyEntered = false;
  try {
    alreadyEntered = sessionStorage.getItem('td069_portal_entered') === '1';
  } catch {
    alreadyEntered = false;
  }

  if (portal) {
    if (alreadyEntered || (hash && hash !== '#' && hash !== '#top' && hash !== '#portal')) {
      portal.classList.add('is-dismissed');
      portal.setAttribute('aria-hidden', 'true');
    } else {
      document.body.classList.add('is-portal-open');
    }
  }

  enterBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = btn.dataset.enterPortal || btn.getAttribute('href');
      if (target && target.startsWith('#')) e.preventDefault();
      closePortal(target && target.startsWith('#') ? target : null);
    });
  });

  openPortalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openPortal();
    });
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') {
      closePortal();
    }
  });

  // =========================================================================
  // 4. VIP Drop Waitlist (SMS / E-Mail / Instagram Handle)
  // =========================================================================
  waitlistForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const val = input?.value.trim();
      if (!val || val.length < 3) {
        showToast('Bitte E-Mail, Handynummer oder @Instagram eingeben.');
        input?.focus();
        return;
      }
      const type = val.includes('@') && val.includes('.') ? 'E-Mail' : val.startsWith('@') ? 'Instagram' : 'SMS';
      addWaitlistEntry({
        id: `WL-${Math.floor(1000 + Math.random() * 9000)}`,
        contact: val,
        type,
        createdAt: new Date().toISOString(),
      });
      if (input) input.value = '';
      if (onWaitlistUpdated) onWaitlistUpdated();
      showToast(`VIP Drop-Alert aktiv (${type}) — du bekommst Early Access vor dem nächsten 069 Drop!`);
    });
  });

  // =========================================================================
  // 5. VHS Background Video Playback Sync (Saves CPU when other themes active)
  // =========================================================================
  function syncVideoState(theme) {
    if (!vhsVideo) return;
    if (theme === 'vhs' && !reducedMotion) {
      const p = vhsVideo.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      vhsVideo.pause();
    }
  }

  // =========================================================================
  // 6. Subtle Custom 069 Chrome Reticle Cursor (Desktop Fine Pointer Only)
  // =========================================================================
  const cursorEl = document.getElementById('customCursor');
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (cursorEl && isFinePointer && !reducedMotion) {
    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let visible = false;

    window.addEventListener(
      'pointermove',
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!visible) {
          visible = true;
          cx = tx;
          cy = ty;
          cursorEl.classList.add('is-visible');
        }
        const interactive = e.target?.closest?.('a, button, input, select, textarea, [role="button"], summary');
        cursorEl.classList.toggle('is-active', Boolean(interactive));
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      visible = false;
      cursorEl.classList.remove('is-visible');
    });

    function moveCursor() {
      cx += (tx - cx) * 0.28;
      cy += (ty - cy) * 0.28;
      cursorEl.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(moveCursor);
    }
    requestAnimationFrame(moveCursor);
  }

  return {
    openPortal,
    closePortal,
    syncVideoState,
    refreshCountdown() {
      targetMs = getEffectiveTargetMs();
      updateCountdown();
    },
  };
}
