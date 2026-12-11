import { createTranslator } from '../lib/i18n.mjs';
import { withBase } from '../lib/paths.mjs';
import { renderBaseLayout } from '../layouts/BaseLayout.mjs';

export function renderNotFoundPage({ site }) {
  const t = createTranslator();

  const contentHtml = `
<section class="section">
  <div class="container">
    <div class="worldview-box">
      <span class="eyebrow">404 · LOST IN THE BRONZE MIST</span>
      <h1 class="page-title">${t.span({
        en: 'Chronicle Page Not Found',
        zhHant: '查無此篇封神典籍',
        zhHans: '查无此篇封神典籍',
      })}</h1>
      <p class="worldview-body">${t.span({
        en: 'The record you sought has faded from the oracle bones. Return to the main chronicle or browse the full episode archive.',
        zhHant: '您尋找的篇章未見於甲骨典藏，請返回首頁或前往劇集與神將圖鑑總覽。',
        zhHans: '您寻找的篇章未见于甲骨典藏，请返回首页或前往剧集与神将图鉴总览。',
      })}</p>
      <div class="cta-row" style="justify-content: center; margin-top: 2rem;">
        <a class="btn btn-primary" href="${withBase('/')}">${t.span(site.ui.navHome)}</a>
        <a class="btn btn-bronze" href="${withBase('/episodes/')}">${t.span(site.ui.navEpisodes)}</a>
      </div>
    </div>
  </div>
</section>`;

  return renderBaseLayout({
    site,
    t,
    titleObj: {
      en: `Page Not Found — ${site.brand.en}`,
      zhHant: `查無此頁 — ${site.brand.zhHant}`,
      zhHans: `查无此页 — ${site.brand.zhHans}`,
    },
    description: site.seo.homeDescription.en,
    canonicalPath: '/',
    ogImage: site.defaultOgImage,
    activeNav: '',
    contentHtml,
  });
}
