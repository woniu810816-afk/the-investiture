import { escapeHtml, withBase } from '../lib/paths.mjs';

export function renderCharacterCard({ character, site, t, filterAttr = false }) {
  const href = withBase(`/characters/${character.slug}/`);
  const portrait = withBase(character.portrait);
  const filterMarkup = filterAttr ? ` data-filter-item="${escapeHtml(character.factionKey)}"` : '';

  return `
<article class="character-card"${filterMarkup}>
  <a class="character-portrait-wrap" href="${href}" aria-label="${escapeHtml(character.name.en)}">
    <img src="${portrait}" alt="${escapeHtml(character.name.en)} — ${escapeHtml(character.epithet.en)}" loading="lazy" width="420" height="560" />
    <span class="seal-stamp" aria-hidden="true">${escapeHtml(character.sealChar)}</span>
  </a>
  <div class="character-card-body">
    <div class="character-faction">${t.span(character.faction)}</div>
    <h3 class="character-name">
      <a href="${href}">${t.span(character.name)}</a>
    </h3>
    <p class="character-epithet">${t.span(character.epithet)}</p>
    <p class="character-summary">${t.span(character.summary)}</p>
    <a class="card-action" href="${href}">
      ${t.span(site.ui.viewDossier)}
      <span aria-hidden="true">→</span>
    </a>
  </div>
</article>`;
}
