import siteConfig from '../../site.config.mjs';

export const SITE_URL = siteConfig.site.replace(/\/+$/, '');
export const BASE_PATH = '/' + siteConfig.base.replace(/^\/+|\/+$/g, '') + '/';

/**
 * Prefix an internal path with the configured GitHub Pages base (/the-investiture/).
 * Leaves external URLs, anchors, and mailto links untouched.
 */
export function withBase(input = '/') {
  if (!input) return BASE_PATH;
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(input)) {
    return input;
  }
  const cleaned = input.replace(/^\/+/, '');
  if (!cleaned) return BASE_PATH;
  return `${BASE_PATH}${cleaned}`;
}

/**
 * Build a fully qualified canonical / Open Graph / JSON-LD URL.
 */
export function absoluteUrl(input = '/') {
  if (/^https?:\/\//i.test(input)) return input;
  return `${SITE_URL}${withBase(input)}`;
}

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
