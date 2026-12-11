import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import siteConfig from '../site.config.mjs';
import { loadSiteData } from '../src/lib/data.mjs';
import { absoluteUrl, BASE_PATH } from '../src/lib/paths.mjs';
import { renderHomePage } from '../src/pages/home.mjs';
import { renderEpisodesIndexPage } from '../src/pages/episodesIndex.mjs';
import { renderEpisodeWatchPage } from '../src/pages/episodeWatch.mjs';
import { renderCharactersIndexPage } from '../src/pages/charactersIndex.mjs';
import { renderCharacterProfilePage } from '../src/pages/characterProfile.mjs';
import { renderNotFoundPage } from '../src/pages/notFound.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, siteConfig.outDir || 'dist');

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeOutput(relativeFilePath, content) {
  const target = path.join(DIST_DIR, relativeFilePath);
  ensureDir(path.dirname(target));
  fs.writeFileSync(target, content, 'utf-8');
}

function copyDirRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  ensureDir(destDir);
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function generateSitemapXml(entries) {
  const rows = entries
    .map(
      (entry) => `  <url>
    <loc>${absoluteUrl(entry.path)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>
`;
}

function generateRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`;
}

function verifyBuildOutput(htmlFiles) {
  const errors = [];

  for (const relHtml of htmlFiles) {
    const fullPath = path.join(DIST_DIR, relHtml);
    const html = fs.readFileSync(fullPath, 'utf-8');

    if (!/<title>[^<]+<\/title>/.test(html)) {
      errors.push(`${relHtml}: missing <title>`);
    }
    if (!/<meta name="description" content="[^"]+"/.test(html)) {
      errors.push(`${relHtml}: missing meta description`);
    }
    if (!/<link rel="canonical" href="https:\/\/woniu810816-afk\.github\.io\/the-investiture\//.test(html)) {
      errors.push(`${relHtml}: invalid canonical URL`);
    }

    // Validate every JSON-LD & i18n JSON block parses cleanly
    const jsonBlocks = html.matchAll(
      /<script type="application\/(?:ld\+)?json"[^>]*>([\s\S]*?)<\/script>/g
    );
    for (const match of jsonBlocks) {
      try {
        JSON.parse(match[1]);
      } catch (err) {
        errors.push(`${relHtml}: invalid JSON block (${err.message})`);
      }
    }

    // Check every local base-prefixed href/src resolves to a real file in dist/
    const assetMatches = html.matchAll(/(?:href|src)="(\/the-investiture\/[^"#?]*)"/g);
    for (const match of assetMatches) {
      const urlPath = match[1];
      const subPath = urlPath.slice(BASE_PATH.length);
      let candidate;
      if (!subPath || subPath.endsWith('/')) {
        candidate = path.join(DIST_DIR, subPath, 'index.html');
      } else {
        candidate = path.join(DIST_DIR, subPath);
      }
      if (!fs.existsSync(candidate)) {
        errors.push(`${relHtml}: broken local link/asset "${urlPath}" -> missing ${candidate}`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(`Build verification failed:\n - ${errors.join('\n - ')}`);
  }
}

export function buildSite() {
  const startedAt = Date.now();
  const { site, episodes, characters } = loadSiteData();
  const today = new Date().toISOString().slice(0, 10);

  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  ensureDir(DIST_DIR);

  // Copy static assets
  copyDirRecursive(path.join(ROOT_DIR, 'public'), DIST_DIR);
  writeOutput(
    'styles/global.css',
    fs.readFileSync(path.join(ROOT_DIR, 'src/styles/global.css'), 'utf-8')
  );
  writeOutput(
    'scripts/app.js',
    fs.readFileSync(path.join(ROOT_DIR, 'src/scripts/app.js'), 'utf-8')
  );
  writeOutput('.nojekyll', '');

  const generatedHtml = [];
  const sitemapEntries = [];

  // 1. Home page
  writeOutput('index.html', renderHomePage({ site, episodes, characters }));
  generatedHtml.push('index.html');
  sitemapEntries.push({ path: '/', lastmod: today, changefreq: 'weekly', priority: '1.0' });

  // 2. Episodes index
  writeOutput('episodes/index.html', renderEpisodesIndexPage({ site, episodes }));
  generatedHtml.push('episodes/index.html');
  sitemapEntries.push({
    path: '/episodes/',
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.9',
  });

  // 3. Individual episode watch pages (with VideoObject + Clip JSON-LD)
  for (const episode of episodes) {
    const relHtml = `episodes/${episode.slug}/index.html`;
    writeOutput(relHtml, renderEpisodeWatchPage({ episode, site, characters }));
    generatedHtml.push(relHtml);
    sitemapEntries.push({
      path: `/episodes/${episode.slug}/`,
      lastmod: (episode.uploadDate || today).slice(0, 10),
      changefreq: 'monthly',
      priority: episode.featured ? '0.95' : '0.85',
    });
  }

  // 4. Characters index
  writeOutput('characters/index.html', renderCharactersIndexPage({ site, characters }));
  generatedHtml.push('characters/index.html');
  sitemapEntries.push({
    path: '/characters/',
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.9',
  });

  // 5. Individual character dossiers (auto-linked to episodes)
  for (const character of characters) {
    const relHtml = `characters/${character.slug}/index.html`;
    writeOutput(relHtml, renderCharacterProfilePage({ character, site, episodes }));
    generatedHtml.push(relHtml);
    sitemapEntries.push({
      path: `/characters/${character.slug}/`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
    });
  }

  // 6. 404 fallback page
  writeOutput('404.html', renderNotFoundPage({ site }));
  generatedHtml.push('404.html');

  // 7. Sitemap & robots.txt
  writeOutput('sitemap.xml', generateSitemapXml(sitemapEntries));
  writeOutput('robots.txt', generateRobotsTxt());

  // 8. Integrity verification
  verifyBuildOutput(generatedHtml);

  const elapsed = Date.now() - startedAt;
  console.log(
    `[the-investiture] Built ${generatedHtml.length} static HTML pages + sitemap.xml + robots.txt into dist/ in ${elapsed}ms (base: ${BASE_PATH})`
  );
}

buildSite();
