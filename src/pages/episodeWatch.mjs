import { createTranslator } from '../lib/i18n.mjs';
import { escapeHtml, withBase } from '../lib/paths.mjs';
import { formatReleaseDate, getEpisodeCharacters, getEpisodeThumbnail } from '../lib/data.mjs';
import { buildBreadcrumbJsonLd, buildVideoObjectJsonLd } from '../lib/seo.mjs';
import { renderBaseLayout } from '../layouts/BaseLayout.mjs';
import { renderYouTubeFacade } from '../components/YouTubeFacade.mjs';
import { renderCharacterCard } from '../components/CharacterCard.mjs';

export function renderEpisodeWatchPage({ episode, site, characters }) {
  const t = createTranslator();
  const pagePath = `/episodes/${episode.slug}/`;
  const appearingCharacters = getEpisodeCharacters(episode, characters);
  const clips = Array.isArray(episode.clips) ? episode.clips : [];

  const pageTitleObj = {
    en: `${episode.title.en} — ${site.brand.en}`,
    zhHant: `${episode.title.zhHant} — ${site.brand.zhHant}`,
    zhHans: `${episode.title.zhHans} — ${site.brand.zhHans}`,
  };

  const contentHtml = `
<section class="page-banner">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="${withBase('/')}">${t.span(site.ui.navHome)}</a>
      <span aria-hidden="true">/</span>
      <a href="${withBase('/episodes/')}">${t.span(site.ui.navEpisodes)}</a>
      <span aria-hidden="true">/</span>
      <span>${escapeHtml(episode.code)}</span>
    </nav>
    <span class="eyebrow">${escapeHtml(episode.code)} · ${escapeHtml(episode.durationDisplay)}</span>
    <h1 class="page-title">${t.span(episode.title)}</h1>
    <p class="page-lead">${t.span(episode.subtitle)}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="watch-layout">
      <div>
        ${renderYouTubeFacade({ episode, site, t })}

        <div class="watch-meta-strip">
          <div class="watch-stats">
            <span>${t.span(site.ui.durationLabel)}:<strong>${escapeHtml(episode.durationDisplay)}</strong></span>
            <span>${t.span(site.ui.publishedLabel)}:<strong>${escapeHtml(formatReleaseDate(episode.uploadDate))}</strong></span>
            <span>${t.span(site.ui.chaptersCountLabel)}:<strong>${clips.length}</strong></span>
          </div>
          <a
            class="btn btn-subtle"
            href="https://www.youtube.com/watch?v=${escapeHtml(episode.youtubeId)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${t.span(site.ui.watchOnYoutube)} ↗
          </a>
        </div>

        <article class="prose-panel">
          <h2 class="panel-heading">${t.span(site.ui.synopsisHeading)}</h2>
          ${t.paragraphs(episode.synopsis)}

          ${
            episode.loreNote
              ? `
          <aside class="lore-callout">
            <h3 class="lore-callout-title">${t.span(site.ui.loreHeading)}</h3>
            <p style="margin: 0;">${t.span(episode.loreNote)}</p>
          </aside>`
              : ''
          }
        </article>
      </div>

      <aside class="chapters-panel" aria-label="Video chapters">
        <h2 class="panel-heading">${t.span(site.ui.chaptersHeading)}</h2>
        <p class="chapters-hint">${t.span(site.ui.chaptersHint)}</p>
        <ol class="chapter-list">
          ${clips
            .map(
              (clip, idx) => `
          <li>
            <button
              id="chapter-btn-${idx + 1}"
              class="chapter-btn"
              type="button"
              data-clip-start="${clip.startOffset}"
            >
              <span class="chapter-time">${escapeHtml(clip.timecode)}</span>
              <span class="chapter-name">${t.span(clip.name)}</span>
            </button>
          </li>`
            )
            .join('')}
        </ol>

        <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
          <a class="section-more" href="${withBase('/episodes/')}">
            ${t.span(site.ui.backToEpisodes)}
          </a>
        </div>
      </aside>
    </div>
  </div>
</section>

${
  appearingCharacters.length > 0
    ? `
<section class="section section-alt">
  <div class="container">
    <div class="section-header">
      <div>
        <span class="eyebrow">${t.span(site.ui.sectionPantheonLabel)}</span>
        <h2 class="section-title">${t.span(site.ui.featuredCharactersHeading)}</h2>
      </div>
      <a class="section-more" href="${withBase('/characters/')}">
        ${t.span(site.ui.sectionPantheonAll)}
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <div class="characters-grid">
      ${appearingCharacters.map((character) => renderCharacterCard({ character, site, t })).join('')}
    </div>
  </div>
</section>`
    : ''
}`;

  return renderBaseLayout({
    site,
    t,
    titleObj: pageTitleObj,
    description: episode.summary.en,
    canonicalPath: pagePath,
    ogImage: getEpisodeThumbnail(episode),
    ogType: 'video.other',
    activeNav: 'episodes',
    jsonLdList: [
      buildVideoObjectJsonLd(episode, site, pagePath),
      buildBreadcrumbJsonLd([
        { name: site.brand.en, path: '/' },
        { name: 'Episodes', path: '/episodes/' },
        { name: episode.title.en, path: pagePath },
      ]),
    ],
    contentHtml,
  });
}
