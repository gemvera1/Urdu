// The parent's progress report, used on the parent page and in "Everyone's progress"
(function () {
const DAY = 86400000;
const el = (tag, text, cls) => {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
const num = v => Number(v) || 0;
const time = sec => {
  const m = Math.round(sec / 60);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
};
// names are typed by other people, so everything is added as plain text
WG.progressCard = function (p, title, subtitle) {
  const card = el('section', undefined, 'pr');
  card.append(el('h3', title), el('small', subtitle || ''));
  const days = Object.entries(p.history || {}).map(([day, h]) => ({
    day, at: Date.parse(day), sec: num(h.sec) + num(h.other), words: h.seen ? h.seen.length : h.words,
    right: h.right, wrong: h.wrong, tracked: !!(h.seen || h.words || h.right || h.wrong), done: h.done, seen: h.seen || []
  })).filter(d => d.at).sort((a, b) => b.at - a.at);
  const start = new Date().setHours(0, 0, 0, 0);
  const week = days.filter(d => d.at > start - 7 * DAY), now = days.find(d => d.at === start);
  // saved accounts hold only the words with progress; this device holds the whole list
  const words = (p.words || []).map(w => w.full || w);
  const studied = words.filter(w => w.stage > 0 || w.missedCount > 0 || w.difficult);
  const hard = studied.filter(w => w.difficult || w.missedCount >= 2);
  const sum = (list, k) => list.reduce((n, d) => n + num(d[k]), 0);
  const right = sum(week, 'right'), answers = right + sum(week, 'wrong');
  const tiles = el('div', undefined, 'pr-tiles');
  [
    ['Time today', time(now ? now.sec : 0)],
    ['Words today', now && now.words !== undefined ? now.words : 0],
    ['Time, last 7 days', time(sum(week, 'sec'))],
    ['Days practised, last 7', week.filter(d => d.sec > 0).length + ' of 7'],
    ['Total time', time(sum(days, 'sec'))],
    ['Words studied', studied.length],
    ['Mastered 🌻', studied.filter(w => w.stage >= 3).length],
    ['Still difficult', hard.length],
    ['Correct answers, last 7 days', answers ? Math.round(right / answers * 100) + '%' : '—'],
    ['Lessons finished', days.filter(d => d.done).length],
    ['Points ⭐', num(p.points)],
    ['Streak 🔥', num(p.streak)]
  ].forEach(([label, value]) => {
    const t = el('div');
    t.append(el('small', label), el('b', String(value)));
    tiles.append(t);
  });
  card.append(tiles);

  card.append(el('h4', 'Day by day'));
  if (!days.length) card.append(el('p', 'No study time recorded yet.'));
  else {
    const table = el('table');
    const line = (cells, tag = 'td') => { const tr = el('tr'); cells.forEach(c => tr.append(el(tag, String(c)))); table.append(tr); };
    line(['Day', 'Time', 'Words', '✓', '✗', 'Lesson'], 'th');
    days.slice(0, 14).forEach(d => line([
      new Date(d.at).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }), time(d.sec),
      d.tracked ? num(d.words) : '—', d.tracked ? num(d.right) : '—', d.tracked ? num(d.wrong) : '—', d.done ? '✅' : '—']));
    card.append(table);
    if (days.some(d => !d.tracked)) card.append(el('small', '— means words and answers were not being counted on that day.'));
  }

  // look up the Urdu spelling for saved words
  const names = new Map();
  (WG.appState.profiles.son.words || []).forEach(w => names.set(WG.normalizeTargetKey(w.target), w.target));
  words.forEach(w => { if (w.target) names.set(WG.normalizeTargetKey(w.target), w.target); });
  const chips = (heading, keys) => {
    if (!keys.length) return;
    const box = el('div', undefined, 'pr-words');
    keys.slice(0, 40).forEach(k => box.append(el('span', names.get(k) || k, 'urdu-text')));
    card.append(el('h4', heading), box);
    if (keys.length > 40) card.append(el('small', `and ${keys.length - 40} more`));
  };
  chips('Studied today', now ? now.seen : []);
  chips('Needs more practice', hard.map(w => w.k || WG.normalizeTargetKey(w.target)));
  return card;
};
})();
