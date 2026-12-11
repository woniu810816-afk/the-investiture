import { createTranslator } from '../lib/i18n.mjs';
import { withBase } from '../lib/paths.mjs';
import { buildBreadcrumbJsonLd } from '../lib/seo.mjs';
import { renderBaseLayout } from '../layouts/BaseLayout.mjs';
import { renderEpisodeCard } from '../components/EpisodeCard.mjs';

export function renderEpisodesIndexPage({ site, episodes }) {
  const t = createTranslator();

  const contentHtml = `
<section class="page-banner">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="${withBase('/')}">${t.span(site.ui.navHome)}</a>
      <span aria-hidden="true">/</span>
      <span>${t.span(site.ui.navEpisodes)}</span>
    </nav>
    <h1 class="page-title">${t.span(site.ui.episodesPageHeading)}</h1>
    <p class="page-lead">${t.span(site.ui.episodesPageLead)}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="filter-bar" data-filter-group="episodes-archive-grid" role="group" aria-label="Filter episodes">
      <button class="filter-btn is-active" type="button" data-filter-value="all">${t.span(site.ui.filterAll)}</button>
      <button class="filter-btn" type="button" data-filter-value="compilation">${t.span(site.ui.filterCompilation)}</button>
      <button class="filter-btn" type="button" data-filter-value="episode">${t.span(site.ui.filterEpisodes)}</button>
    </div>

    <div id="episodes-archive-grid" class="episodes-grid">
      ${episodes.map((episode) => renderEpisodeCard({ episode, site, t, filterAttr: true })).join('')}
    </div>
  </div>
</section>`;

  return renderBaseLayout({
    site,
    t,
    titleObj: site.seo.episodesTitle,
    description: site.seo.episodesDescription.en,
    canonicalPath: '/episodes/',
    ogImage: site.defaultOgImage,
    ogType: 'website',
    activeNav: 'episodes',
    jsonLdList: [
      buildBreadcrumbJsonLd([
        { name: site.brand.en, path: '/' },
        { name: 'Episodes', path: '/episodes/' },
      ]),
    ],
    contentHtml,
  });
}
