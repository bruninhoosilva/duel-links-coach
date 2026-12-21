import { buildName, cardButton, esc } from './dom.js';

function optionCard(name, ctx) {
  const card = ctx.cards[name];
  const face = card?.image
    ? `<img src="${esc(card.image)}" alt="" loading="lazy">`
    : `<span class="bcard-name">${esc(name)}</span>`;
  return `<button type="button" class="syn-card" data-card="${esc(name)}" title="${esc(name)}">${face}<span class="syn-name">${esc(name)}</span></button>`;
}

const countsOf = (list) => {
  const counts = new Map();
  for (const e of [...(list.main ?? []), ...(list.extra ?? [])]) counts.set(e.name, (counts.get(e.name) ?? 0) + e.count);
  return counts;
};
const sizeOf = (entries = []) => entries.reduce((n, e) => n + e.count, 0);

// Several builds from several videos side by side: who plays what, what changes and exactly which cards differ.
// buildDifferences rows name the builds by letter: a is the first video, b the second, c the third...
const NUMBER_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
export function renderBuilds(guide) {
  const lists = guide.videoLists ?? [];
  const diffs = guide.buildDifferences ?? [];
  if (lists.length < 2) return '';
  const names = lists.map((l, i) => buildName(i, l));
  const keys = lists.map((_, i) => String.fromCharCode(97 + i));
  const head = (name) => `<strong>${esc(name)}</strong>`;
  const panel = (l, name) => `<div class="build-card"><h3>${esc(name)}</h3><p class="muted small">${l.url ? `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">Watch the video</a> by ${esc(l.creator ?? 'the creator')}. ` : ''}${sizeOf(l.main)} main deck and ${sizeOf(l.extra)} Extra Deck cards.</p></div>`;
  const rows = diffs
    .map((d) => `<tr><th scope="row">${esc(d.topic)}</th>${keys.map((k) => `<td>${esc(d[k] ?? '')}</td>`).join('')}<td>${esc(d.why)}</td></tr>`)
    .join('');
  const table = rows
    ? `<div class="table-wrap"><table class="builds-table"><thead><tr><th>What changes</th>${names.map((n) => `<th>${head(n)}</th>`).join('')}<th>Why it matters</th></tr></thead><tbody>${rows}</tbody></table></div>`
    : '';

  const counts = lists.map(countsOf);
  const differs = [...new Set(counts.flatMap((c) => [...c.keys()]))].filter((n) => new Set(counts.map((c) => c.get(n) ?? 0)).size > 1);
  const cell = (n) => (n ? `×${n}` : '<span class="muted">not played</span>');
  const cardRows = differs
    .sort((x, y) => {
      for (const c of counts) { const d = !c.has(x) - !c.has(y); if (d) return d; }
      return x.localeCompare(y);
    })
    .map((n) => `<tr><th scope="row">${cardButton(n)}</th>${counts.map((c) => `<td>${cell(c.get(n))}</td>`).join('')}</tr>`)
    .join('');
  const cardTable = cardRows
    ? `<h3>Cards that are different</h3><div class="table-wrap"><table class="builds-table"><thead><tr><th>Card</th>${names.map((n) => `<th>${head(n)}</th>`).join('')}</tr></thead><tbody>${cardRows}</tbody></table></div>`
    : `<p class="muted">${lists.length === 2 ? 'Both builds' : 'All builds'} play the same cards.</p>`;
  const word = NUMBER_WORDS[lists.length] ?? String(lists.length);
  return `<section class="panel builds">
      <h2>${word} builds, ${word.toLowerCase()} videos</h2>
      <p class="muted">This guide follows ${lists.length === 2 ? 'two creators who play different lists' : `${word.toLowerCase()} creators who play different lists`} of the same deck. Here is what changes between them; the Deck lists tab shows every full list, and the swaps below work for any build.</p>
      <div class="build-pair">${lists.map((l, i) => panel(l, names[i])).join('')}</div>
      ${table}
      ${cardTable}
    </section>`;
}

// "No card X? Use Y because Z": one picture pair per substitute, grouped by the missing card.
export function renderOptions(guide, ctx) {
  const groups = (guide.cards ?? []).filter((c) => (c.substitutes ?? []).length > 0);
  const blocks = groups
    .map(
      (c) => `
    <section class="panel">
      <h2>No ${cardButton(c.name)}?</h2>
      ${c.substitutes
        .map(
          (s) => `<div class="syn">
        <div class="syn-flow">${optionCard(c.name, ctx)}<span class="syn-link"><span class="syn-label">use instead</span><span class="syn-arrow" aria-hidden="true">→</span></span>${optionCard(s.name, ctx)}</div>
        <p class="syn-reason">${esc(s.why)}</p>
      </div>`,
        )
        .join('')}
    </section>`,
    )
    .join('');
  const skills = (guide.sideSkills ?? [])
    .map((s) => {
      const text = ctx.skills?.[s.name]?.text;
      return `
    <section class="panel">
      <h2>Other skill: ${esc(s.name)}</h2>
      ${text ? `<blockquote class="skill-text">${esc(text)}</blockquote>` : ''}
      <p>${esc(s.reason)}</p>
    </section>`;
    })
    .join('');
  const all = renderBuilds(guide) + blocks + skills;
  return `<p class="muted">You do not need every card in the list. If you are missing one, these are the swaps the creators recommend, and why they work. Tap a card to read its text.</p>${all || '<p>No alternatives listed yet for this deck.</p>'}`;
}
