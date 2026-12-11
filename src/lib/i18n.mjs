import { escapeHtml } from './paths.mjs';

/**
 * Creates a per-page translator that outputs pure English in static HTML
 * while collecting compact { en, zhHant, zhHans } entries for instant client-side switching.
 */
export function createTranslator() {
  const dict = {};
  let counter = 0;

  function register(entry) {
    const normalized =
      typeof entry === 'string'
        ? { en: entry, zhHant: entry, zhHans: entry }
        : {
            en: entry?.en ?? '',
            zhHant: entry?.zhHant ?? entry?.en ?? '',
            zhHans: entry?.zhHans ?? entry?.zhHant ?? entry?.en ?? '',
          };

    counter += 1;
    const key = `k${counter}`;
    dict[key] = normalized;
    return { key, en: normalized.en };
  }

  /**
   * Renders an inline span (or custom tag) containing pure English text in static HTML.
   */
  function span(entry, { tag = 'span', className = '', extraAttrs = '' } = {}) {
    const { key, en } = register(entry);
    const cls = className ? ` class="${escapeHtml(className)}"` : '';
    const extra = extraAttrs ? ` ${extraAttrs}` : '';
    return `<${tag} data-i18n="${key}"${cls}${extra}>${escapeHtml(en)}</${tag}>`;
  }

  /**
   * Splits multi-paragraph trilingual copy into <p> elements with pure English text in static HTML.
   */
  function paragraphs(entry, className = '') {
    const enParts = (entry?.en ?? '').split(/\n\n+/).filter(Boolean);
    const hantParts = (entry?.zhHant ?? entry?.en ?? '').split(/\n\n+/).filter(Boolean);
    const hansParts = (entry?.zhHans ?? entry?.zhHant ?? entry?.en ?? '').split(/\n\n+/).filter(Boolean);
    const cls = className ? ` class="${escapeHtml(className)}"` : '';

    return enParts
      .map((enText, idx) => {
        const { key, en } = register({
          en: enText,
          zhHant: hantParts[idx] ?? hantParts[0] ?? enText,
          zhHans: hansParts[idx] ?? hansParts[0] ?? enText,
        });
        return `<p data-i18n="${key}"${cls}>${escapeHtml(en)}</p>`;
      })
      .join('\n');
  }

  /**
   * Registers a title/description bundle without outputting a DOM element directly.
   */
  function registerMeta(titleEntry) {
    return register(titleEntry);
  }

  function serializeDict(metaTitleKey) {
    return JSON.stringify({
      titleKey: metaTitleKey,
      entries: dict,
    }).replace(/</g, '\\u003c');
  }

  return {
    register,
    span,
    paragraphs,
    registerMeta,
    serializeDict,
  };
}
