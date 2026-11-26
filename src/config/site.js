/**
 * Single Source of Truth — Domain-Ready Configuration
 * Sobald die finale Custom-Domain steht, genügt das Setzen von VITE_SITE_URL in Vercel
 * (oder das Aktualisieren von fallbackUrl hier), um Canonical, Open Graph und JSON-LD
 * automatisiert auf die neue Domain umzustellen.
 */
const envSiteUrl =
  typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).replace(/\/+$/, '')
    : '';

const runtimeOrigin =
  typeof window !== 'undefined' && window.location && window.location.origin.startsWith('http')
    ? window.location.origin.replace(/\/+$/, '')
    : '';

export const SITE_CONFIG = {
  brandName: 'Tylers Designerz',
  creatorFullName: 'Jeremy Tyler Wolfram',
  creatorHandle: 'BapeBoy069',
  creatorHandleAt: '@BapeBoy069',
  tagline: 'Vintage BAPE Archive · UGC Creator · Custom Piece Sourcing',
  siteUrl: envSiteUrl || runtimeOrigin || 'https://v0-tylers-designerz-website.vercel.app',
  locale: 'de_DE',
  language: 'de',
  location: 'Deutschland · DACH & Worldwide Shipping',
  contactEmail: 'booking@tylers-designerz.de',
  socials: {
    instagram: {
      handle: '@BapeBoy069',
      url: 'https://www.instagram.com/bapeboy069/',
      label: 'Instagram @BapeBoy069',
      cta: 'Auf Instagram folgen',
    },
    tiktok: {
      handle: '@BapeBoy069',
      url: 'https://www.tiktok.com/@bapeboy069',
      label: 'TikTok @BapeBoy069',
      cta: 'Auf TikTok ansehen',
    },
  },
  shipping: {
    carrier: 'DHL Express Versichert',
    freeThresholdEur: 350,
    standardFeeEur: 12,
    dispatchTime: '24–48h aus dem Archive Vault',
  },
  ugc: {
    turnaround: '48–72 Std.',
    formats: '9:16 4K 60fps · Organic & Paid Ads',
    languages: 'DE / EN',
  },
};
