import { absoluteUrl } from './paths.mjs';
import { getEpisodeFallbackThumbnail, getEpisodeThumbnail } from './data.mjs';

export function buildWebSiteJsonLd(site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.brand.en,
    alternateName: ['新封神', 'The Investiture of the Gods'],
    url: absoluteUrl('/'),
    description: site.seo.homeDescription.en,
    inLanguage: ['en', 'zh-Hant', 'zh-Hans'],
    publisher: {
      '@type': 'Organization',
      name: site.brand.en,
      url: absoluteUrl('/'),
      sameAs: [site.youtubeChannelUrl],
    },
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Generates Google Video SEO compliant VideoObject + Clip (Key Moments) JSON-LD.
 */
export function buildVideoObjectJsonLd(episode, site, pagePath) {
  const pageUrl = absoluteUrl(pagePath);
  const primaryThumb = absoluteUrl(getEpisodeThumbnail(episode));
  const fallbackThumb = absoluteUrl(getEpisodeFallbackThumbnail(episode));
  const thumbnailUrls =
    primaryThumb === fallbackThumb ? [primaryThumb] : [primaryThumb, fallbackThumb];
  const clips = Array.isArray(episode.clips) ? episode.clips : [];

  const videoObject = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: episode.title.en,
    description: episode.summary.en,
    thumbnailUrl: thumbnailUrls,
    uploadDate: episode.uploadDate,
    duration: episode.durationISO,
    contentUrl: `https://www.youtube.com/watch?v=${episode.youtubeId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${episode.youtubeId}`,
    url: pageUrl,
    inLanguage: 'en',
    publisher: {
      '@type': 'Organization',
      name: `${site.brand.en} (${site.youtubeHandle})`,
      url: absoluteUrl('/'),
      sameAs: [site.youtubeChannelUrl],
    },
  };

  if (clips.length > 0) {
    videoObject.hasPart = clips.map((clip) => ({
      '@type': 'Clip',
      name: clip.name.en,
      startOffset: clip.startOffset,
      endOffset: clip.endOffset,
      url: `${pageUrl}?t=${clip.startOffset}`,
    }));
  }

  return videoObject;
}

export function buildCharacterJsonLd(character, site, pagePath) {
  const pageUrl = absoluteUrl(pagePath);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${character.name.en} — ${character.epithet.en}`,
    description: character.summary.en,
    image: [absoluteUrl(character.portrait)],
    mainEntityOfPage: pageUrl,
    inLanguage: 'en',
    author: {
      '@type': 'Organization',
      name: site.brand.en,
      url: absoluteUrl('/'),
    },
    about: {
      '@type': 'Person',
      name: character.name.en,
      alternateName: [character.name.zhHant, character.name.zhHans],
      description: character.summary.en,
      image: absoluteUrl(character.portrait),
      affiliation: {
        '@type': 'Organization',
        name: character.faction.en,
      },
    },
  };
}
