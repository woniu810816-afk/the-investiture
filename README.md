# The Investiture (新封神)

Official trilingual static website, episode guide, and Shang-Zhou mythology encyclopedia for YouTube **@TheInvestiture8**.

- **Production URL**: https://woniu810816-afk.github.io/the-investiture/
- **Build Architecture**: Zero-dependency Node.js pure static pre-rendering SSG (`site.config.mjs` configured with `base: "/the-investiture/"` and `site: "https://woniu810816-afk.github.io"`).
- **SEO & Languages**: Static HTML renders pure English by default for global Google Search indexing, with instant one-click switching to 繁體中文 and 简体中文.

## Local Development & Build

```bash
# Build all static HTML, sitemap.xml, robots.txt, and run integrity verification
npm run build

# Preview locally at http://localhost:4321/the-investiture/
npm run preview
```

## Updating Content

All content is data-driven under `data/`:

1. **`data/episodes.json`** — Replace `youtubeId` with your real 11-character YouTube video IDs, set `isPlaceholderVideo: false`, update `uploadDate` / `durationISO` / `clips` timestamps (automatically rendered as both clickable chapters and Google `VideoObject` + `Clip` JSON-LD).
2. **`data/characters.json`** — Add or edit deity dossiers; appearing episodes are linked automatically via `episode.characterIds`.
3. **`data/site.json`** — Fill in `"ga4MeasurementId": "G-XXXXXXXXXX"` to enable Google Analytics 4 automatically across all pages.

## GitHub Pages Auto-Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `./dist` and deploys directly to GitHub Pages. Make sure **Settings → Pages → Source** is set to **GitHub Actions**.
