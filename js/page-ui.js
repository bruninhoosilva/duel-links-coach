// Small browser-only helpers of the page shell, kept out of app.js.

// Highlights the sidebar link of the section being shown.
const NAV_OF = { decks: 'decks', deck: 'decks', other: 'collection', collection: 'collection', boxes: 'collection', build: 'build', glossary: 'glossary' };
export function markNav(routeName) {
  for (const a of document.querySelectorAll('.side-nav a')) {
    if (a.dataset.nav === NAV_OF[routeName]) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

// Slide the card that was just added from where it was tapped into its place in the hand.
export function flyIntoHand(from, slot, delay = 0) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = document.querySelector(`[data-hand-slot="${slot}"]`);
  if (!el?.animate) return;
  const to = el.getBoundingClientRect();
  el.animate(
    [
      { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`, opacity: 0.85 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 380, delay, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' },
  );
}

// The boxes page: the boxes and the decks of the list filter the reader opened stay open when marking a card or
// a chip redraws the page. The best box starts open.
const openBoxes = new Set();
const openFilters = new Set();
let boxesSeeded = false;
export function trackOpenDetails(app) {
  app.addEventListener(
    'toggle',
    (event) => {
      const d = event.target;
      const [set, key] = d.matches?.('details.deck-filter') ? [openFilters, d.dataset.fdeck] : d.matches?.('details.box-details') ? [openBoxes, d.dataset.box] : [];
      if (!set) return;
      if (d.open) set.add(key);
      else set.delete(key);
    },
    true,
  );
}
export function restoreOpenDetails(app, route) {
  if (route.name !== 'boxes') return;
  const all = [...app.querySelectorAll('details.box-details')];
  if (!boxesSeeded && all.length) {
    openBoxes.add(all[0].dataset.box);
    boxesSeeded = true;
  }
  for (const d of all) if (openBoxes.has(d.dataset.box)) d.open = true;
  for (const f of app.querySelectorAll('details.deck-filter')) if (openFilters.has(f.dataset.fdeck)) f.open = true;
}
