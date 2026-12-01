import { SITE_CONFIG } from '../config/site.js';
import { addSourcingRequest, escapeHtml, formatEur, showToast } from './storage.js';

export function initSourcing({ onRequestSubmitted }) {
  const form = document.getElementById('sourcingForm');
  const brandInput = document.getElementById('srcBrand');
  const modelInput = document.getElementById('srcModel');
  const categorySelect = document.getElementById('srcCategory');
  const sizeInput = document.getElementById('srcSize');
  const conditionSelect = document.getElementById('srcCondition');
  const budgetRange = document.getElementById('srcBudget');
  const budgetOutput = document.getElementById('srcBudgetOutput');
  const refUrlInput = document.getElementById('srcRefUrl');
  const refFileInput = document.getElementById('srcRefFile');
  const refPreview = document.getElementById('srcRefPreview');
  const channelSelect = document.getElementById('srcChannel');
  const contactInput = document.getElementById('srcContact');
  const notesInput = document.getElementById('srcNotes');
  const confirmationBox = document.getElementById('sourcingConfirmation');
  const brandChips = document.querySelectorAll('.brand-chip');

  if (!form) return null;

  function syncBrandChips(selectedBrand) {
    brandChips.forEach((chip) => {
      chip.classList.toggle('is-selected', chip.dataset.brand === selectedBrand);
    });
  }

  brandChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.dataset.brand;
      if (brandInput) brandInput.value = val;
      syncBrandChips(val);
      if (categorySelect) {
        if (val === 'Bapesta Sneaker') categorySelect.value = 'Sneaker';
        else if (val === 'Purple Brand') categorySelect.value = 'Denim / Pants';
        else if (val === 'Burberry' || val === 'Prada') categorySelect.value = 'Accessory / Bag';
      }
    });
  });

  if (budgetRange && budgetOutput) {
    const updateBudget = () => {
      const val = Number(budgetRange.value);
      budgetOutput.textContent = val >= 3000 ? '3.000 €+ (Grail Tier)' : formatEur(val);
    };
    budgetRange.addEventListener('input', updateBudget);
    updateBudget();
  }

  // Client-side reference image preview (no external upload needed)
  refFileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file || !refPreview) return;
    if (!file.type.startsWith('image/')) {
      showToast('Bitte wähle eine Bilddatei (JPG, PNG, WEBP) als Referenz.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      refPreview.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px; padding:10px; border-radius:8px; border:1px solid var(--line-medium); background:var(--bg-elevated); margin-top:8px;">
          <img src="${reader.result}" alt="Referenzbild Vorschau" style="width:48px; height:48px; object-fit:cover; border-radius:6px;">
          <div style="font-size:0.8rem;">
            <strong>${escapeHtml(file.name)}</strong>
            <div style="color:var(--ink-muted);">Referenz angehängt (${Math.round(file.size / 1024)} KB)</div>
          </div>
        </div>
      `;
    };
    reader.readAsDataURL(file);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const ticketId = `TD-REQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      ticketId,
      createdAt: new Date().toISOString(),
      brand: brandInput.value.trim() || 'A Bathing Ape (BAPE)',
      model: modelInput.value.trim(),
      category: categorySelect.value,
      size: sizeInput.value.trim(),
      condition: conditionSelect.value,
      budget: Number(budgetRange.value),
      referenceUrl: refUrlInput.value.trim(),
      channel: channelSelect.value,
      contact: contactInput.value.trim(),
      notes: notesInput.value.trim(),
      status: 'Neu',
    };

    addSourcingRequest(payload);
    if (onRequestSubmitted) onRequestSubmitted(payload);

    const dmText = [
      `Hey @BapeBoy069 — Piece Sourcing Anfrage (${ticketId})`,
      `• Brand: ${payload.brand}`,
      `• Piece/Modell: ${payload.model}`,
      `• Kategorie & Größe: ${payload.category} · ${payload.size}`,
      `• Zustand: ${payload.condition}`,
      `• Budget: bis ${payload.budget >= 3000 ? '3.000 €+' : formatEur(payload.budget)}`,
      payload.referenceUrl ? `• Referenz: ${payload.referenceUrl}` : '',
      payload.notes ? `• Notiz: ${payload.notes}` : '',
      `• Kontakt: ${payload.contact} (${payload.channel})`,
    ]
      .filter(Boolean)
      .join('\n');

    if (confirmationBox) {
      confirmationBox.hidden = false;
      confirmationBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <span class="mono-tag" style="color:var(--accent-mint);">✓ PIECE-ANFRAGE IM CONCIERGE EINGEGANGEN</span>
          <span class="ticket-id">${ticketId}</span>
        </div>
        <p style="font-size:0.9rem; color:var(--ink-primary);">
          Gespeichert für <strong>${escapeHtml(payload.brand)} — ${escapeHtml(payload.model)}</strong> (${escapeHtml(payload.size)}).
          Jeremy prüft verfügbare EU- &amp; Japan-Archive und meldet sich über <strong>${escapeHtml(payload.contact)}</strong>.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button type="button" class="btn btn-secondary btn-sm" id="copyDmSummaryBtn">DM-Text kopieren</button>
          <a href="${SITE_CONFIG.socials.instagram.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            Direkt per Instagram DM an @BapeBoy069 ↗
          </a>
        </div>
      `;

      document.getElementById('copyDmSummaryBtn')?.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(dmText);
          showToast('Anfrage-Zusammenfassung kopiert — bereit für @BapeBoy069 DM!');
        } catch {
          showToast('Ticket ' + ticketId + ' gespeichert.');
        }
      });
    }

    form.reset();
    if (refPreview) refPreview.innerHTML = '';
    if (budgetRange && budgetOutput) {
      budgetRange.value = '650';
      budgetOutput.textContent = formatEur(650);
    }
    syncBrandChips('A Bathing Ape (BAPE)');
    if (brandInput) brandInput.value = 'A Bathing Ape (BAPE)';
    showToast(`Piece-Anfrage ${ticketId} erfolgreich gesendet!`);
  });

  return {
    prefill({ brand, model, category, size, notes } = {}) {
      if (brand && brandInput) {
        brandInput.value = brand;
        syncBrandChips(brand);
      }
      if (model && modelInput) modelInput.value = model;
      if (category && categorySelect) categorySelect.value = category;
      if (size && sizeInput) sizeInput.value = size;
      if (notes && notesInput) notesInput.value = notes;
      document.getElementById('sourcing')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => modelInput?.focus(), 600);
      showToast('Piece-Anfrage automatisch vorausgefüllt.');
    },
  };
}
