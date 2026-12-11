import { withBase } from '../lib/paths.mjs';

export function renderFooter({ site, t }) {
  return `
<footer class="site-footer">
  <div class="container">
    <div class="bronze-divider" aria-hidden="true">
      <svg width="72" height="14" viewBox="0 0 72 14" fill="none" stroke="currentColor" stroke-width="1.2">
        <path d="M2 7h16v-4h6v8h-4v-4h4M70 7H54v-4h-6v8h4v-4h-4M31 7l5-5 5 5-5 5-5-5Z" />
      </svg>
    </div>

    <div class="footer-inner" style="margin-top: 2rem;">
      <div>
        <a class="brand-link" href="${withBase('/')}">
          <span class="brand-seal" aria-hidden="true">封</span>
          <span class="brand-text">
            ${t.span(site.brand, { className: 'brand-name' })}
            ${t.span(site.brandSubtitle, { className: 'brand-sub' })}
          </span>
        </a>
        <p class="footer-tagline">${t.span(site.ui.footerTagline)}</p>
      </div>

      <div class="footer-links">
        <a href="${withBase('/')}">${t.span(site.ui.navHome)}</a>
        <a href="${withBase('/episodes/')}">${t.span(site.ui.navEpisodes)}</a>
        <a href="${withBase('/characters/')}">${t.span(site.ui.navCharacters)}</a>
        <a href="${withBase('/sitemap.xml')}">Sitemap</a>
        <a href="${site.youtubeChannelUrl}" target="_blank" rel="noopener noreferrer">${site.youtubeHandle}</a>
      </div>
    </div>

    <div class="footer-bottom">
      <span>${t.span(site.ui.footerCopyright)}</span>
      <span>Shang–Zhou Bronze Archive · Pure Static SSG</span>
    </div>
  </div>
</footer>`;
}
