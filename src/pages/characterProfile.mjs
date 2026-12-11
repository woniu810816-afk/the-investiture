import { createTranslator } from '../lib/i18n.mjs';
import { escapeHtml, withBase } from '../lib/paths.mjs';
import { getCharacterEpisodes } from '../lib/data.mjs';
import { buildBreadcrumbJsonLd, buildCharacterJsonLd } from '../lib/seo.mjs';
import { renderBaseLayout } from '../layouts/BaseLayout.mjs';
import { renderEpisodeCard } from '../components/EpisodeCard.mjs';

export function renderCharacterProfilePage({ character, site, episodes }) {
  const t = createTranslator();
  const pagePath = `/characters/${character.slug}/`;
  const relatedEpisodes = getCharacterEpisodes(character.id, episodes);

  const pageTitleObj = {
    en: `${character.name.en} — ${character.epithet.en} | ${site.brand.en}`,
    zhHant: `${character.name.zhHant}（${character.epithet.zhHant}）— ${site.brand.zhHant}`,
    zhHans: `${character.name.zhHans}（${character.epithet.zhHans}）— ${site.brand.zhHans}`,
  };

  const contentHtml = `
<section class="page-banner">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="${withBase('/')}">${t.span(site.ui.navHome)}</a>
      <span aria-hidden="true">/</span>
      <a href="${withBase('/characters/')}">${t.span(site.ui.navCharacters)}</a>
      <span aria-hidden="true">/</span>
      <span>${t.span(character.name)}</span>
    </nav>
    <span class="eyebrow">${t.span(character.faction)}</span>
    <h1 class="page-title">${t.span(character.name)}</h1>
    <p class="page-lead">${t.span(character.epithet)}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="dossier-hero">
      <figure class="dossier-portrait-frame" style="margin: 0;">
        <img
          src="${withBase(character.portrait)}"
          alt="${escapeHtml(character.name.en)} — ${escapeHtml(character.epithet.en)}"
          width="840"
          height="1120"
        />
        <span class="seal-stamp" aria-hidden="true">${escapeHtml(character.sealChar)}</span>
      </figure>

      <div>
        <div class="dossier-meta-grid">
          <div class="meta-tile">
            <span class="meta-tile-label">${t.span(site.ui.factionLabel)}</span>
            <span class="meta-tile-value">${t.span(character.faction)}</span>
          </div>
          <div class="meta-tile">
            <span class="meta-tile-label">${t.span(site.ui.eraLabel)}</span>
            <span class="meta-tile-value">${t.span(character.era)}</span>
          </div>
        </div>

        ${
          character.quote
            ? `<blockquote class="dossier-quote">${t.span(character.quote)}</blockquote>`
            : ''
        }

        <article class="prose-panel" style="margin-top: 0;">
          <h2 class="panel-heading">${t.span(site.ui.biographyHeading)}</h2>
          ${t.paragraphs(character.biography)}

          ${
            character.mythicNote
              ? `
          <aside class="lore-callout">
            <h3 class="lore-callout-title">${t.span(site.ui.mythicNoteHeading)}</h3>
            <p style="margin: 0;">${t.span(character.mythicNote)}</p>
          </aside>`
              : ''
          }
        </article>

        ${
          Array.isArray(character.artifacts) && character.artifacts.length > 0
            ? `
        <section class="prose-panel">
          <h2 class="panel-heading">${t.span(site.ui.artifactsHeading)}</h2>
          <div class="artifacts-grid">
            ${character.artifacts
              .map(
                (item) => `
            <div class="artifact-card">
              <h3 class="artifact-name">${t.span(item.name)}</h3>
              <p class="artifact-desc">${t.span(item.desc)}</p>
            </div>`
              )
              .join('')}
          </div>
        </section>`
            : ''
        }

        <div style="margin-top: 1.75rem;">
          <a class="section-more" href="${withBase('/characters/')}">
            ${t.span(site.ui.backToCharacters)}
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

${
  relatedEpisodes.length > 0
    ? `
<section class="section section-alt">
  <div class="container">
    <div class="section-header">
      <div>
        <span class="eyebrow">${t.span(site.ui.sectionEpisodesLabel)}</span>
        <h2 class="section-title">${t.span(site.ui.appearancesHeading)}</h2>
      </div>
      <a class="section-more" href="${withBase('/episodes/')}">
        ${t.span(site.ui.sectionEpisodesAll)}
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <div class="episodes-grid">
      ${relatedEpisodes.map((episode) => renderEpisodeCard({ episode, site, t })).join('')}
    </div>
  </div>
</section>`
    : ''
}`;

  return renderBaseLayout({
    site,
    t,
    titleObj: pageTitleObj,
    description: character.summary.en,
    canonicalPath: pagePath,
    ogImage: character.portrait,
    ogType: 'profile',
    activeNav: 'characters',
    jsonLdList: [
      buildCharacterJsonLd(character, site, pagePath),
      buildBreadcrumbJsonLd([
        { name: site.brand.en, path: '/' },
        { name: 'Pantheon', path: '/characters/' },
        { name: character.name.en, path: pagePath },
      ]),
    ],
    contentHtml,
  });
}
