import { absoluteUrl, escapeHtml, withBase } from '../lib/paths.mjs';
import { renderHeader } from '../components/Header.mjs';
import { renderFooter } from '../components/Footer.mjs';

function renderGa4(measurementId) {
  const cleanId = (measurementId || '').trim();
  if (!cleanId) {
    return `<!-- Google Analytics 4 (GA4): set "ga4MeasurementId": "G-XXXXXXXXXX" in data/site.json to enable -->`;
  }
  const safeId = escapeHtml(cleanId);
  return `<!-- Google Analytics 4 (GA4) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${safeId}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${safeId}');
  </script>`;
}

export function renderBaseLayout({
  site,
  t,
  titleObj,
  description,
  canonicalPath,
  ogImage,
  ogType = 'website',
  activeNav = 'home',
  jsonLdList = [],
  contentHtml,
}) {
  const titleMeta = t.registerMeta(titleObj);
  const canonicalUrl = absoluteUrl(canonicalPath);
  const resolvedOgImage = absoluteUrl(ogImage || site.defaultOgImage);
  const pageDescription = typeof description === 'string' ? description : description?.en || '';

  const jsonLdScripts = jsonLdList
    .filter(Boolean)
    .map(
      (schema) =>
        `  <script type="application/ld+json">\n${JSON.stringify(schema, null, 2).replace(/</g, '\\u003c')}\n  </script>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en" data-lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(titleMeta.en)}</title>
  <meta name="description" content="${escapeHtml(pageDescription)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-video-preview:-1" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="icon" type="image/svg+xml" href="${withBase('/favicon.svg')}" />

  <!-- Open Graph / Social Card -->
  <meta property="og:site_name" content="${escapeHtml(site.brand.en)}" />
  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:title" content="${escapeHtml(titleMeta.en)}" />
  <meta property="og:description" content="${escapeHtml(pageDescription)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(resolvedOgImage)}" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:locale:alternate" content="zh_TW" />
  <meta property="og:locale:alternate" content="zh_CN" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(titleMeta.en)}" />
  <meta name="twitter:description" content="${escapeHtml(pageDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(resolvedOgImage)}" />

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&family=Noto+Serif+SC:wght@500;600&family=Noto+Serif+TC:wght@500;600&display=swap"
    rel="stylesheet"
  />

  <link rel="stylesheet" href="${withBase('/styles/global.css')}" />
  ${renderGa4(site.ga4MeasurementId)}
${jsonLdScripts}
</head>
<body>
  ${renderHeader({ site, t, activeNav })}
  <main id="main-content">
    ${contentHtml}
  </main>
  ${renderFooter({ site, t })}

  <script type="application/json" id="i18n-dict">${t.serializeDict(titleMeta.key)}</script>
  <script src="${withBase('/scripts/app.js')}" defer></script>
</body>
</html>
`;
}
