import { escapeHtml, withBase } from '../lib/paths.mjs';
import { getEpisodeFallbackThumbnail, getEpisodeThumbnail } from '../lib/data.mjs';

export function renderYouTubeFacade({ episode, site, t }) {
  const poster = withBase(getEpisodeThumbnail(episode));
  const fallback = withBase(getEpisodeFallbackThumbnail(episode));

  return `
<div
  class="yt-facade"
  data-yt-facade
  data-youtube-id="${escapeHtml(episode.youtubeId)}"
  data-video-title="${escapeHtml(episode.title.en)}"
>
  <img
    class="yt-facade-poster"
    src="${escapeHtml(poster)}"
    data-yt-fallback="${escapeHtml(fallback)}"
    onerror="this.onerror=null;this.src='${escapeHtml(fallback)}';"
    alt="${escapeHtml(episode.title.en)}"
    width="1280"
    height="720"
  />
  <button
    id="yt-play-button"
    class="yt-facade-trigger"
    type="button"
    data-yt-trigger
    aria-label="Play ${escapeHtml(episode.title.en)}"
  >
    <span class="yt-play-emblem" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" style="margin-left: 3px;">
        <polygon points="6,4 20,12 6,20" />
      </svg>
    </span>
    <span class="yt-play-label">${t.span(site.ui.playVideo)}</span>
    <span class="yt-lazy-hint">${t.span(site.ui.lazyHint)}</span>
  </button>
</div>`;
}
