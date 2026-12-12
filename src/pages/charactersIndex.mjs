import { createTranslator } from '../lib/i18n.mjs';
import { withBase } from '../lib/paths.mjs';
import { buildBreadcrumbJsonLd } from '../lib/seo.mjs';
import { renderBaseLayout } from '../layouts/BaseLayout.mjs';
import { renderCharacterCard } from '../components/CharacterCard.mjs';

export function renderCharactersIndexPage({ site, characters }) {
  const t = createTranslator();

  const contentHtml = `
<section class="page-banner">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="${withBase('/')}">${t.span(site.ui.navHome)}</a>
      <span aria-hidden="true">/</span>
      <span>${t.span(site.ui.navCharacters)}</span>
    </nav>
    <h1 class="page-title">${t.span(site.ui.charactersPageHeading)}</h1>
    <p class="page-lead">${t.span(site.ui.charactersPageLead)}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="filter-bar" data-filter-group="characters-archive-grid" role="group" aria-label="Filter pantheon by allegiance">
      <button class="filter-btn is-active" type="button" data-filter-value="all">${t.span(site.ui.filterAll)}</button>
      <button class="filter-btn" type="button" data-filter-value="chanjiao">${t.span(site.ui.filterChanjiao)}</button>
      <button class="filter-btn" type="button" data-filter-value="zhou">${t.span(site.ui.filterZhou)}</button>
      <button class="filter-btn" type="button" data-filter-value="shang">${t.span(site.ui.filterShang)}</button>
    </div>

    <div id="characters-archive-grid" class="characters-grid">
      ${characters.map((character) => renderCharacterCard({ character, site, t, filterAttr: true })).join('')}
    </div>
  </div>
</section>`;

  return renderBaseLayout({
    site,
    t,
    titleObj: site.seo.charactersTitle,
    description: site.seo.charactersDescription.en,
    canonicalPath: '/characters/',
    ogImage: site.defaultOgImage,
    ogType: 'website',
    activeNav: 'characters',
    jsonLdList: [
      buildBreadcrumbJsonLd([
        { name: site.brand.en, path: '/' },
        { name: 'Pantheon', path: '/characters/' },
      ]),
    ],
    contentHtml,
  });
}
