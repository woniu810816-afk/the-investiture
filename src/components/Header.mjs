import { withBase } from '../lib/paths.mjs';

export function renderHeader({ site, t, activeNav = 'home' }) {
  return `
<header class="site-header">
  <div class="container header-inner">
    <a class="brand-link" href="${withBase('/')}" aria-label="${site.brand.en}">
      <span class="brand-seal" aria-hidden="true">封</span>
      <span class="brand-text">
        ${t.span(site.brand, { className: 'brand-name' })}
        ${t.span(site.brandSubtitle, { className: 'brand-sub' })}
      </span>
    </a>

    <button
      id="mobile-menu-toggle"
      class="menu-toggle"
      type="button"
      aria-label="Toggle navigation menu"
      aria-expanded="false"
      aria-controls="site-nav-group"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <line x1="4" y1="7" x2="20" y2="7" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="17" x2="20" y2="17" />
      </svg>
    </button>

    <div id="site-nav-group" class="nav-group">
      <nav class="primary-nav" aria-label="Main navigation">
        <a class="nav-link ${activeNav === 'home' ? 'is-active' : ''}" href="${withBase('/')}">
          ${t.span(site.ui.navHome)}
        </a>
        <a class="nav-link ${activeNav === 'episodes' ? 'is-active' : ''}" href="${withBase('/episodes/')}">
          ${t.span(site.ui.navEpisodes)}
        </a>
        <a class="nav-link ${activeNav === 'characters' ? 'is-active' : ''}" href="${withBase('/characters/')}">
          ${t.span(site.ui.navCharacters)}
        </a>
        <a
          class="nav-link-yt"
          href="${site.youtubeChannelUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/>
          </svg>
          ${t.span(site.ui.navSubscribe)}
        </a>
      </nav>

      <div class="lang-switcher" role="group" aria-label="Language switcher">
        <button id="lang-btn-en" class="lang-btn" type="button" data-lang-btn="en" aria-pressed="true">EN</button>
        <button id="lang-btn-zh-hant" class="lang-btn" type="button" data-lang-btn="zhHant" aria-pressed="false">繁體</button>
        <button id="lang-btn-zh-hans" class="lang-btn" type="button" data-lang-btn="zhHans" aria-pressed="false">简体</button>
      </div>
    </div>
  </div>
</header>`;
}
