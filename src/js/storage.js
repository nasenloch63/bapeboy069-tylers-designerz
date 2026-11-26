import { INITIAL_PRODUCTS } from '../data/products.js';

const KEYS = {
  PRODUCTS: 'td069_products_v2',
  CART: 'td069_cart_v2',
  SOURCING: 'td069_sourcing_v2',
  UGC: 'td069_ugc_v2',
  ORDERS: 'td069_orders_v2',
  THEME: 'td069_theme_v2',
};

const SEED_SOURCING = [
  {
    ticketId: 'TD-REQ-2026-0691',
    createdAt: '2026-11-24T14:20:00Z',
    brand: 'Bapesta Sneaker',
    model: 'Bapesta FS-001 "Kanye Dropout" / Patent 2006',
    category: 'Sneaker',
    size: 'EU 42.5 / US 9',
    condition: 'VNDS (9.5/10)',
    budget: 1450,
    contact: '@luca.archive',
    channel: 'Instagram DM',
    referenceUrl: '',
    notes: 'Idealerweise mit Originalbox und Extra Laces.',
    status: 'In Beschaffung',
  },
];

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatEur(amount) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function getProducts() {
  const stored = safeParse(localStorage.getItem(KEYS.PRODUCTS), null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
  return [...INITIAL_PRODUCTS];
}

export function saveProducts(products) {
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
}

export function resetProducts() {
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
  return [...INITIAL_PRODUCTS];
}

export function getCart() {
  return safeParse(localStorage.getItem(KEYS.CART), []);
}

export function saveCart(cart) {
  localStorage.setItem(KEYS.CART, JSON.stringify(cart));
}

export function getSourcingRequests() {
  const stored = safeParse(localStorage.getItem(KEYS.SOURCING), null);
  if (Array.isArray(stored)) return stored;
  localStorage.setItem(KEYS.SOURCING, JSON.stringify(SEED_SOURCING));
  return [...SEED_SOURCING];
}

export function addSourcingRequest(req) {
  const list = getSourcingRequests();
  list.unshift(req);
  localStorage.setItem(KEYS.SOURCING, JSON.stringify(list));
  return list;
}

export function updateSourcingStatus(ticketId, status) {
  const list = getSourcingRequests().map((item) =>
    item.ticketId === ticketId ? { ...item, status } : item
  );
  localStorage.setItem(KEYS.SOURCING, JSON.stringify(list));
  return list;
}

export function getUgcInquiries() {
  return safeParse(localStorage.getItem(KEYS.UGC), []);
}

export function addUgcInquiry(entry) {
  const list = getUgcInquiries();
  list.unshift(entry);
  localStorage.setItem(KEYS.UGC, JSON.stringify(list));
  return list;
}

export function getOrders() {
  return safeParse(localStorage.getItem(KEYS.ORDERS), []);
}

export function addOrder(order) {
  const list = getOrders();
  list.unshift(order);
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(list));
  return list;
}

export function getSavedTheme() {
  return localStorage.getItem(KEYS.THEME) || 'dark';
}

export function saveTheme(theme) {
  localStorage.setItem(KEYS.THEME, theme);
}

let toastTimer = null;
export function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-open');
  }, 3400);
}
