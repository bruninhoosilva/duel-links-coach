import { buildSearchIndex } from './card-search.js';

async function loadJson(base, name, fallback) {
  const res = await fetch(`${base}${name}.json`, { cache: 'no-cache' });
  if (res.status === 404 && fallback !== undefined) return fallback;
  if (!res.ok) throw new Error(`${name}.json: HTTP ${res.status}`);
  return res.json();
}

// Loads the JSON files the build script wrote into site/data/. The Rush files are optional (an older build has none).
export async function loadData(base = 'data/') {
  const [index, guides, cards, skills, decklists, rushCards, rushSkills] = await Promise.all([
    loadJson(base, 'index'),
    loadJson(base, 'guides'),
    loadJson(base, 'cards'),
    loadJson(base, 'skills'),
    loadJson(base, 'decklists'),
    loadJson(base, 'rush-cards', {}),
    loadJson(base, 'rush-skills', {}),
  ]);
  return { index, guides, cards, skills, decklists, rushCards, rushSkills };
}

// The files of the extra data for a format: Speed's have no prefix, Rush's start with "rush-".
export const extraFiles = (format = 'speed') => ['allcards', 'otherdecks', 'extracards'].map((n) => (format === 'rush' ? `rush-${n}` : n));

// Loaded only when "My collection", "What can I build?", a deck without a guide or My version is opened,
// once per format.
export async function loadExtra(base = 'data/', format = 'speed') {
  const [allcards, otherdecks, extracards] = await Promise.all(extraFiles(format).map((name) => loadJson(base, name)));
  return { searchIndex: buildSearchIndex(allcards), otherdecks, extracards };
}

// The card and skill maps a page reads. Rush reuses Speed card names with different text, so a Rush page reads
// the Rush maps and the Rush extra data only: `extra` must be the extra data of the same format.
export function cardContext(data, extra, format = 'speed') {
  if (format === 'rush') return { cards: { ...(extra?.extracards ?? {}), ...(data.rushCards ?? {}) }, skills: data.rushSkills ?? {} };
  return { cards: { ...(extra?.extracards ?? {}), ...data.cards }, skills: data.skills };
}
