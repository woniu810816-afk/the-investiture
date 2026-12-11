import { escapeHtml, withBase } from '../lib/paths.mjs';
import {
  formatReleaseDate,
  getEpisodeFallbackThumbnail,
  getEpisodeThumbnail,
} from '../lib/data.mjs';

export function renderEpisodeCard({ episode, site, t, filterAttr = false }) {
  const href = withBase(`/episodes/${episode.slug}/`);
  const thumb = withBase(getEpisodeThumbnail(episode));
  const fallback = withBase(getEpisodeFallbackThumbnail(episode));
  const filterMarkup = filterAttr ? ` data-filter-item="${escapeHtml(episode.type)}"` : '';

  return `
<article class="episode-card"${filterMarkup}>
  <a class="episode-thumb" href="${href}" aria-label="${escapeHtml(episode.title.en)}">
    <img
      src="${escapeHtml(thumb)}"
      data-yt-fallback="${escapeHtml(fallback)}"
      onerror="this.onerror=null;this.src='${escapeHtml(fallback)}';"
      alt="${escapeHtml(episode.title.en)}"
      loading="lazy"
      width="640"
      height="360"
    />
    <span class="media-code">${escapeHtml(episode.code)}</span>
    <span class="media-duration">${escapeHtml(episode.durationDisplay)}</span>
  </a>
  <div class="episode-card-body">
    <div class="episode-meta">
      <span>${escapeHtml(episode.code)}</span>
      <time datetime="${escapeHtml(episode.uploadDate)}">${escapeHtml(formatReleaseDate(episode.uploadDate))}</time>
    </div>
    <h3 class="episode-card-title">
      <a href="${href}">${t.span(episode.title)}</a>
    </h3>
    <p class="episode-card-summary">${t.span(episode.summary)}</p>
    <a class="card-action" href="${href}">
      ${t.span(site.ui.watchEpisode)}
      <span aria-hidden="true">→</span>
    </a>
  </div>
</article>`;
}
