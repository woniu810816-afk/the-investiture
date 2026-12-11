import { createTranslator } from '../lib/i18n.mjs';
import { escapeHtml, withBase } from '../lib/paths.mjs';
import { getEpisodeFallbackThumbnail, getEpisodeThumbnail } from '../lib/data.mjs';
import { buildWebSiteJsonLd } from '../lib/seo.mjs';
import { renderBaseLayout } from '../layouts/BaseLayout.mjs';
import { renderEpisodeCard } from '../components/EpisodeCard.mjs';
import { renderCharacterCard } from '../components/CharacterCard.mjs';

export function renderHomePage({ site, episodes, characters }) {
  const t = createTranslator();
  const featured =
    episodes.find((ep) => ep.youtubeId === 'nryn04btklE') ||
    episodes.find((ep) => ep.featured) ||
    episodes[0];
  const arcCompilations = episodes.filter(
    (ep) => ep.type === 'compilation' && ep.id !== featured?.id
  );
  const singleEpisodes = episodes.filter((ep) => ep.type === 'episode');

  const featuredHref = withBase(`/episodes/${featured.slug}/`);
  const featuredThumb = withBase(getEpisodeThumbnail(featured));
  const featuredFallback = withBase(getEpisodeFallbackThumbnail(featured));
  const previewClips = (featured.clips || []).slice(0, 4);

  const contentHtml = `
<section class="hero">
  <div class="hero-backdrop">
    <img
      src="${withBase('/images/hero-shang-zhou.jpg')}"
      alt="Ancient Shang-Zhou bronze ritual ding cauldron amid storm clouds"
      width="1280"
      height="720"
    />
  </div>
  <div class="container hero-content">
    <span class="eyebrow">${t.span(site.ui.heroEyebrow)}</span>
    <h1 class="hero-title">${t.span(site.ui.heroTitle)}</h1>
    <p class="hero-subtitle">${t.span(site.ui.heroSubtitle)}</p>
    <p class="hero-lead">${t.span(site.ui.heroLead)}</p>
    <div class="cta-row">
      <a class="btn btn-primary" href="${featuredHref}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <polygon points="6,4 20,12 6,20" />
        </svg>
        ${t.span(site.ui.ctaWatchFeature)}
      </a>
      <a class="btn btn-bronze" href="${withBase('/characters/')}">
        ${t.span(site.ui.ctaBrowsePantheon)}
      </a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <span class="eyebrow">${t.span(site.ui.sectionFeatureLabel)}</span>
        <h2 class="section-title">${t.span(site.ui.sectionFeatureHeading)}</h2>
      </div>
      <a class="section-more" href="${withBase('/episodes/')}">
        ${t.span(site.ui.sectionEpisodesAll)}
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <article class="feature-slab">
      <a class="feature-media" href="${featuredHref}" aria-label="${escapeHtml(featured.title.en)}">
        <img
          src="${escapeHtml(featuredThumb)}"
          data-yt-fallback="${escapeHtml(featuredFallback)}"
          onerror="this.onerror=null;this.src='${escapeHtml(featuredFallback)}';"
          alt="${escapeHtml(featured.title.en)}"
          width="1280"
          height="720"
          loading="lazy"
        />
        <span class="media-code">${escapeHtml(featured.code)}</span>
        <span class="media-duration">${escapeHtml(featured.durationDisplay)}</span>
      </a>
      <div class="feature-body">
        <h3 class="feature-title">
          <a href="${featuredHref}">${t.span(featured.title)}</a>
        </h3>
        <p class="feature-desc">${t.span(featured.summary)}</p>
        <ul class="mini-clips">
          ${previewClips
            .map(
              (clip) => `
            <li>
              <span class="timecode">${escapeHtml(clip.timecode)}</span>
              <span>${t.span(clip.name)}</span>
            </li>`
            )
            .join('')}
        </ul>
        <div class="cta-row">
          <a class="btn btn-primary" href="${featuredHref}">
            ${t.span(site.ui.watchEpisode)}
          </a>
          <a
            class="btn btn-subtle"
            href="https://www.youtube.com/watch?v=${escapeHtml(featured.youtubeId)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${t.span(site.ui.watchOnYoutube)}
          </a>
        </div>
      </div>
    </article>

    ${
      arcCompilations.length > 0
        ? `
    <div class="arcs-grid">
      ${arcCompilations.map((episode) => renderEpisodeCard({ episode, site, t })).join('')}
    </div>`
        : ''
    }
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-header">
      <div>
        <span class="eyebrow">${t.span(site.ui.sectionEpisodesLabel)}</span>
        <h2 class="section-title">${t.span(site.ui.sectionEpisodesHeading)}</h2>
      </div>
      <a class="section-more" href="${withBase('/episodes/')}">
        ${t.span(site.ui.sectionEpisodesAll)}
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <div class="episodes-grid">
      ${singleEpisodes.map((episode) => renderEpisodeCard({ episode, site, t })).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <span class="eyebrow">${t.span(site.ui.sectionPantheonLabel)}</span>
        <h2 class="section-title">${t.span(site.ui.sectionPantheonHeading)}</h2>
      </div>
      <a class="section-more" href="${withBase('/characters/')}">
        ${t.span(site.ui.sectionPantheonAll)}
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <div class="characters-grid">
      ${characters.map((character) => renderCharacterCard({ character, site, t })).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="worldview-box">
      <span class="eyebrow">${t.span(site.ui.worldviewEyebrow)}</span>
      <h2 class="section-title">${t.span(site.ui.worldviewHeading)}</h2>
      <p class="worldview-body">${t.span(site.ui.worldviewBody)}</p>
    </div>
  </div>
</section>`;

  return renderBaseLayout({
    site,
    t,
    titleObj: site.seo.homeTitle,
    description: site.seo.homeDescription.en,
    canonicalPath: '/',
    ogImage: site.defaultOgImage,
    ogType: 'website',
    activeNav: 'home',
    jsonLdList: [buildWebSiteJsonLd(site)],
    contentHtml,
  });
}
