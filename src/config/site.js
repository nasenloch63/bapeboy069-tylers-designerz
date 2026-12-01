/**
 * Single Source of Truth — tylers-designers.de (Jeremy Tyler Wolfram / @BapeBoy069)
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
  brandName: 'Tylers Designers',
  creatorFullName: 'Jeremy Tyler Wolfram',
  creatorHandle: 'BapeBoy069',
  creatorHandleAt: '@BapeBoy069',
  tagline: 'BAPE Archive · Live Vinted Vault · Streetwear UGC · Custom Sourcing',
  siteUrl: envSiteUrl || runtimeOrigin || 'https://tylers-designers.de',
  canonicalUrl: 'https://tylers-designers.de',
  locale: 'de_DE',
  language: 'de',
  location: '069 / Kassel · DACH & EU',
  contactEmail: 'booking@tylers-designers.de',
  vinted: {
    userId: '287855403',
    username: 'fendimandy',
    handle: '@fendimandy',
    profileUrl: 'https://www.vinted.de/member/287855403-fendimandy',
    apiEndpoint: '/api/vinted-shop',
    syncEndpoint: '/api/vinted-sync',
  },
  socials: {
    instagram: {
      handle: '@BapeBoy069',
      url: 'https://www.instagram.com/bapeboy069/',
      label: 'Instagram @BapeBoy069',
    },
    tiktok: {
      handle: '@BapeBoy069',
      url: 'https://www.tiktok.com/@bapeboy069',
      label: 'TikTok @BapeBoy069',
    },
    youtube: {
      handle: '@BapeBoy069',
      url: 'https://www.youtube.com/@BapeBoy069',
      label: 'YouTube @BapeBoy069',
    },
  },
  ugc: {
    turnaround: '48–72 Std.',
    formats: '9:16 4K · Reels, TikTok & YouTube Shorts',
    languages: 'DE / EN',
  },
};
