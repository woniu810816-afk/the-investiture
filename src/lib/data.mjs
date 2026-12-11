import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');

function readJson(relativePath) {
  const fullPath = path.join(ROOT_DIR, relativePath);
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
}

export function loadSiteData() {
  const site = readJson('data/site.json');
  const episodes = readJson('data/episodes.json');
  const characters = readJson('data/characters.json').sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99)
  );

  return { site, episodes, characters };
}

export function getEpisodeThumbnail(episode) {
  if (episode.youtubeId) {
    return `https://i.ytimg.com/vi/${episode.youtubeId}/maxresdefault.jpg`;
  }
  return episode.thumbnail || '/images/hero-shang-zhou.jpg';
}

export function getEpisodeFallbackThumbnail(episode) {
  if (episode.thumbnailFallback) {
    return episode.thumbnailFallback;
  }
  if (episode.youtubeId) {
    return `https://i.ytimg.com/vi/${episode.youtubeId}/hqdefault.jpg`;
  }
  return '/images/hero-shang-zhou.jpg';
}

export function getCharacterEpisodes(characterId, episodes) {
  return episodes.filter(
    (ep) => Array.isArray(ep.characterIds) && ep.characterIds.includes(characterId)
  );
}

export function getEpisodeCharacters(episode, characters) {
  const ids = Array.isArray(episode.characterIds) ? episode.characterIds : [];
  return ids
    .map((id) => characters.find((char) => char.id === id))
    .filter(Boolean);
}

export function formatReleaseDate(isoDate) {
  try {
    const date = new Date(isoDate);
    return date.toISOString().slice(0, 10);
  } catch {
    return isoDate;
  }
}
