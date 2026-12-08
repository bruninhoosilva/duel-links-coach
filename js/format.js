import { esc } from './dom.js';

// Speed Duel or Rush Duel: which game the reader is looking at. Pure helpers plus the remembered choice.
export const FORMATS = ['speed', 'rush'];
export const FORMAT_LABELS = { speed: 'Speed Duel', rush: 'Rush Duel' };
const KEY = 'duel-links-coach-format-v1';
const RUSH = 'rush:';

export const formatOfGuide = (guide) => (guide?.format === 'rush' ? 'rush' : 'speed');

const store = () => {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
};

export function loadFormat(storage = store()) {
  try {
    const saved = storage?.getItem(KEY);
    return FORMATS.includes(saved) ? saved : 'speed';
  } catch {
    return 'speed';
  }
}

export function saveFormat(format, storage = store()) {
  try {
    storage?.setItem(KEY, FORMATS.includes(format) ? format : 'speed');
  } catch {
    // storage unavailable: the choice lasts until the page closes
  }
}

// Rush reuses Speed card names with different cards, so the collection stores a Rush card as "rush:<name>".
// Existing collections (Speed only, plain names) need no change.
export const ownKey = (name, format) => (format === 'rush' ? `${RUSH}${name}` : name);

// The part of the collection for one format, keyed by plain card name, so every page reads it the same way.
export function ownedView(owned, format) {
  const out = {};
  for (const [key, n] of Object.entries(owned ?? {})) {
    const rush = key.startsWith(RUSH);
    if (format === 'rush' && rush) out[key.slice(RUSH.length)] = n;
    else if (format !== 'rush' && !rush) out[key] = n;
  }
  return out;
}

// The guided decks of one format (an index built before Rush support has no format: those are Speed).
export const decksOfFormat = (index, format) => ({ ...index, decks: (index?.decks ?? []).filter((d) => (d.format ?? 'speed') === format) });

// The switch shown at the top of the decks, collection, boxes and build pages.
export function renderFormatSwitch(format) {
  const chips = FORMATS.map((f) => `<button type="button" class="chip" data-format="${f}" aria-pressed="${f === format}">${esc(FORMAT_LABELS[f])}</button>`).join('');
  return `<div class="format-switch chips" role="group" aria-label="Game mode">${chips}</div>`;
}
