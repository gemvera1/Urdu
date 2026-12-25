// Today's lesson: 20 minutes of new words, older words, hard words, then reading
(function () {
const NEW_MAX = 8;
// Share of the lesson time after which no more older words are added
const OLD_END = .55;
let extra = false, again = new Set();
const $ = id => document.getElementById(id), today = () => new Date().toDateString();
const card = document.createElement('div');
card.className = 'bg-white rounded-3xl p-5 border-4 border-sunny-400 shadow-card space-y-3';
document.querySelector('#view-garden > div').before(card);
let q = [], phase = '', seen = '', last = Date.now(), ticks = 0;
const P = () => WG.getActiveProfile(), box = () => $('practice-card');
const word = id => P().words.find(w => w.id === id);
const isHard = w => w.difficult || (w.missedCount || 0) >= 2;
const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
function state() {
  const p = P();
  if (!p.daily || p.daily.date !== today()) {
    // fewer new words when many are still hard
    const fresh = p.words.filter(w => w.meaning && !(w.stage > 0) && !isHard(w));
    const chosen = fresh.filter(w => p.selectedLesson === 'all' || String(w.lessonId) === p.selectedLesson);
    const n = p.words.filter(isHard).length >= 8 ? 4 : NEW_MAX;
    p.daily = { date: today(), sec: 0, steps: 0, fresh: [...new Set([...chosen, ...fresh])].slice(0, n).map(w => w.id), taught: [], old: [], reads: {} };
  }
  p.daily.steps = p.daily.steps || 0;
  p.daily.right = p.daily.right || {};
  return p.daily;
}
const live = () => !!box()?.querySelector('[data-lesson]') && !$('view-learn').classList.contains('hidden');
const goal = () => (P().dailyMin || 20) * 60;
const part = () => state().sec / goal();
const minutes = () => Math.floor(state().sec / 60);
// A ring that fills with minutes practised
const pie = (done, size) => `<div class="pie" style="--p:${done ? 100 : Math.min(100, part() * 100)}%;width:${size}px;height:${size}px" role="img" aria-label="Lesson progress"></div>`;
const ring = (done, size = 64) => pie(done, size);
function paint() {
  const left = Math.max(0, goal() - state().sec);
  $('session-counter').innerHTML = extra ? '📚 Chapter practice' : pie(false, 56);
  $('session-progress-bar').style.width = Math.min(100, part() * 100) + '%';
}
// One record per day, kept for the parent's progress report
WG.today = function () {
  const p = P();
  p.history = p.history || {};
  const h = p.history[today()] || (p.history[today()] = { sec: 0, steps: 0, done: false });
  const days = Object.keys(p.history).sort((a, b) => Date.parse(a) - Date.parse(b));
  days.slice(0, Math.max(0, days.length - 180)).forEach(k => delete p.history[k]);
  // old days keep the number of words, not the list
  days.slice(0, Math.max(0, days.length - 30)).forEach(k => {
    const old = p.history[k];
    if (old && old.seen) { old.words = old.seen.length; delete old.seen; }
  });
  return h;
};
WG.track = function (w, result) {
  const h = WG.today(), k = w && WG.normalizeTargetKey(w.target);
  if (k) { h.seen = h.seen || []; if (!h.seen.includes(k)) h.seen.push(k); }
  if (result) h[result] = (h[result] || 0) + 1;
};
function log() {
  const p = P(), d = state();
  Object.assign(WG.today(), { sec: d.sec, steps: d.steps, done: p.lessonDone === d.date });
}
// The timer only counts while the lesson is open and being used
setInterval(() => {
  if (document.hidden || Date.now() - last > 120000) return;
  if (!live()) {
    // other practice and the reading page count as study time too
    if ((WG.session && !$('view-learn').classList.contains('hidden')) || WG.currentTab === 'poem') {
      const h = WG.today(); h.other = (h.other || 0) + 1;
      if (h.other % 10 === 0) WG.saveState();
    }
    return;
  }
  state().sec++; log(); if (!extra) paint();
  if (++ticks % 10 === 0) WG.saveState();
}, 1000);
document.addEventListener('click', () => { last = Date.now(); }, true);
document.addEventListener('scroll', () => { last = Date.now(); }, true);
const step = (n = 1) => { if (!extra) state().steps += n; log(); };

// Games on the words met today, used whenever a step has time to spare
function games() {
  const d = state(), p = P();
  let ids = [...new Set([...d.taught, ...d.old])];
  if (!ids.length) ids = p.words.filter(w => w.meaning && w.stage > 0).map(w => w.id);
  const some = mix(ids.filter(id => word(id)?.meaning)).slice(0, 4), type = mix(['balloon', 'build', 'meaning', 'pick'])[0];
  return some.length ? [['match', some], ...some.map(id => [type, id])] : [['story']];
}
// Untaught words in chapter order, starting from the chapter taught last
function nextWords(n) {
  const d = state(), p = P(), order = WG.LESSONS.map(l => l.id).filter(i => i !== 'all');
  const last = word(d.fresh[d.fresh.length - 1]);
  const from = Math.max(0, order.indexOf(String(last ? last.lessonId : p.selectedLesson)));
  return [...order.slice(from), ...order.slice(0, from)]
    .flatMap(c => p.words.filter(w => String(w.lessonId) === c && w.meaning && !(w.stage > 0) && !isHard(w) && !d.fresh.includes(w.id)))
    .slice(0, n).map(w => w.id);
}
// Build the next round of activities for whatever part of the lesson we are in
function fill() {
  const d = state(), p = P();
  again = new Set();
  const waiting = d.fresh.filter(id => !d.taught.includes(id) && word(id));
  // every planned new word is introduced, however long it takes
  if (waiting.length) {
    const next = waiting.slice(0, 2);
    d.taught.push(...next); phase = '🌱 New words';
    return [...next.map(id => ['learn', id]), ...mix(next).map(id => ['meaning', id]), ['match', next], ...mix(next).map(id => ['build', id]), ...mix(next).map(id => ['balloon', id])];
  }
  // one game round on today's new words, never repeated to fill time
  if (d.taught.length && !d.played) { d.played = true; phase = '⭐ Word games'; return games(); }
  if (part() < OLD_END) {
    const next = p.words.filter(w => w.meaning && w.stage > 0 && !isHard(w) && !d.old.includes(w.id) && !d.fresh.includes(w.id))
      .sort((a, b) => (a.nextReview || 0) - (b.nextReview || 0)).slice(0, 5);
    if (next.length) {
      d.old.push(...next.map(w => w.id)); phase = '💧 Older words';
      return next.map((w, i) => [i % 2 ? 'pick' : 'meaning', w.id]);
    }
  }
  const hard = mix(p.words.filter(isHard)).slice(0, 5);
  if (!d.hardDone && hard.length) {
    d.hardDone = true;
    phase = '💫 Hard words';
    return [...hard.map(w => ['read', w.id]), ...mix(hard).filter(w => w.meaning).map(w => ['pick', w.id])];
  }
  // one chapter of reading per lesson
  if (!d.story) { phase = '📖 Reading time'; return [['story']]; }
  // time to spare: bring in new words, finishing this chapter and then the next one
  const more = nextWords(2);
  if (more.length) { d.fresh.push(...more); d.played = false; return fill(); }
  return [['end']];
}
function screen(html) {
  // moving to the next part of the lesson means a level was finished
  if (phase !== seen) {
    if (seen && WG.celebrate) {
      if (/Lesson complete/.test(phase)) WG.celebrate('🌟 Lesson complete!', 'You are a legend!', 'img/cheer-legend.webp');
      else WG.celebrate(/Chapter done/.test(phase) ? '📚 Chapter complete!' : '⭐ Level complete!');
    }
    seen = phase;
  }
  box().innerHTML = `<div data-lesson class="text-center space-y-4"><p class="font-black text-slate-500">${phase}</p>${html}</div>`;
  paint();
}
const button = (a, text, cls = 'bg-cream-100') => `<button data-a="${a}" class="px-4 py-3 rounded-2xl font-black ${cls}">${text}</button>`;
const on = (a, fn) => box().querySelectorAll(`[data-a="${a}"]`).forEach(b => b.onclick = () => fn(b));
const say = w => WG.speakUrdu(w.target, w.translit || '');
const big = w => `<div class="urdu-text text-5xl leading-loose">${w.target}</div>`;
function reward(w, checked) {
  const p = P(), d = state();
  p.points = (p.points || 0) + 2;
  WG.track(w, checked ? 'right' : '');
  if (checked) {
    d.right[w.id] = (d.right[w.id] || 0) + 1;
    if (isHard(w) && d.right[w.id] >= 2) { w.difficult = false; w.missedCount = 0; return; }
  }
  if (!isHard(w) && (!(w.stage > 0) || WG.isDue(w))) { w.stage = Math.min(3, (w.stage || 0) + 1); w.nextReview = WG.nextDue(w.stage); }
}
function struggle(w, item) {
  WG.track(w, 'wrong');
  w.difficult = true; state().right[w.id] = 0; w.nextReview = WG.nextDue(1);
  // one more go per round, so mistakes never hold up the lesson
  if (!again.has(w.id)) { again.add(w.id); q.splice(Math.min(3, q.length), 0, item); }
}
function show() {
  if (extra && !q.length) return finishExtra();
  if (!extra && state().sec >= goal() && !state().fresh.some(id => !state().taught.includes(id) && word(id))) return end();
  if (!q.length) q = fill();
  const item = q.shift(), [type, id] = item;
  if (type === 'end') return end();
  if (type === 'story') return story();
  if (type === 'match') return match(id);
  const w = word(id);
  if (!w) return show();
  const done = () => { step(); WG.saveState(); WG.updateHeaderStats(); show(); };
  if (type === 'build') return build(w, done);
  if (type === 'learn') {
    screen(`${WG.picHTML(w, 'big')}${big(w)}<p class="text-lg font-bold text-garden-700">${w.meaning}</p><p class="text-sm text-slate-500">Listen, then say it aloud three times.</p>
      <div class="flex justify-center gap-3">${button('hear', '🔊 Hear it')}${button('ok', 'I said it ➜', 'bg-garden-500 text-white')}</div>`);
    on('hear', () => say(w)); on('ok', () => { WG.track(w); done(); }); say(w);
  } else if (type === 'read') {
    screen(`<p class="text-sm text-slate-500">Read this word aloud</p>${big(w)}${button('hear', '🔊 Check how it sounds')}
      <div class="grid grid-cols-2 gap-3">${button('yes', '✅ I read it', 'bg-garden-500 text-white')}${button('no', 'Still hard', 'bg-rose-100 text-rose-700')}</div>`);
    on('hear', () => say(w));
    on('yes', () => { reward(w); done(); });
    on('no', () => { say(w); struggle(w, item); done(); });
  } else {
    const balloon = type === 'balloon', pick = balloon || type === 'pick', pool = [], seen = new Set([pick ? w.target : w.meaning]);
    for (const o of mix(P().words)) {
      const v = pick ? o.target : o.meaning;
      if (o.meaning && o.meaning !== w.meaning && !seen.has(v)) { seen.add(v); pool.push(v); }
      if (pool.length === 3) break;
    }
    const choices = mix([...seen]);
    screen(`${pick ? `<p class="text-sm text-slate-500">Which word means</p><p class="text-2xl font-black">${w.meaning}</p>` : `${big(w)}<p class="text-sm text-slate-500">What does it mean?</p>`}
      <div class="grid grid-cols-2 gap-3">${choices.map((c, i) => button('c' + i, c, (balloon ? 'balloon b' + i + ' ' : 'bg-white border-2 border-cream-200 ') + (pick ? 'urdu-text text-2xl' : ''))).join('')}</div>`);
    choices.forEach((c, i) => on('c' + i, b => {
      const right = c === (pick ? w.target : w.meaning);
      box().querySelectorAll('button').forEach(x => x.disabled = true);
      b.style.background = right ? '#bbf7d0' : '#fecdd3';
      say(w);
      if (right) { reward(w, true); WG.saveState(); setTimeout(() => live() && done(), 1100); return; }
      struggle(w, item);
      box().firstElementChild.insertAdjacentHTML('beforeend', `<p class="font-bold">${w.target} = ${w.meaning}</p>${button('next', 'Next ➜', 'bg-rose-500 text-white')}`);
      on('next', done);
    }));
  }
}
function match(ids) {
  const words = ids.map(word).filter(w => w && w.meaning);
  if (!words.length) return show();
  let chosen = null, left = words.length;
  screen(`<p class="font-bold">Match each word with its meaning</p><div class="grid grid-cols-2 gap-3"><div class="grid gap-3">${mix(words).map(w => button('w' + words.indexOf(w), w.target, 'urdu-text text-2xl bg-white border-2 border-cream-200')).join('')}</div>
    <div class="grid gap-3">${mix(words).map(w => button('m' + words.indexOf(w), w.meaning)).join('')}</div></div>`);
  words.forEach((w, i) => {
    on('w' + i, b => { box().querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); chosen = { i, b }; say(w); });
    on('m' + i, b => {
      if (!chosen) return;
      if (words[chosen.i].meaning !== w.meaning) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
      [b, chosen.b].forEach(x => { x.disabled = true; x.style.opacity = .35; });
      chosen = null;
      WG.burst?.();
      WG.track(w, 'right');
      if (--left === 0) { step(); WG.saveState(); setTimeout(() => live() && show(), 700); }
    });
  });
}
function build(w, done) {
  const letters = Array.from(w.target.replace(/[\u064B-\u065F\u0670\s]/g, ''));
  if (letters.length < 2 || letters.length > 7) return show();
  let made = '';
  screen(`${WG.picHTML(w, 'small')}<p class="font-bold">Build the word: ${w.meaning || ''}</p>${big(w)}<div class="urdu-text text-4xl leading-loose min-h-[4rem] text-garden-700" id="made" dir="rtl"></div>
    <div class="flex flex-wrap justify-center gap-2" dir="rtl">${mix(letters.map((l, i) => i)).map(i => button('l' + i, letters[i], 'urdu-text text-2xl bg-white border-2 border-cream-200')).join('')}</div>`);
  letters.forEach((l, i) => on('l' + i, b => {
    if (l !== letters[made.length]) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
    made += l; b.disabled = true; b.style.visibility = 'hidden'; $('made').textContent = made;
    if (made.length === letters.length) { WG.track(w); WG.burst?.(); say(w); setTimeout(() => live() && done(), 900); }
  }));
}
function finishExtra() {
  extra = false; phase = '📚 Chapter done';
  screen(`<p class="text-2xl font-black">Well done!</p>${button('home', 'Back to my garden', 'bg-garden-500 text-white')}`);
  on('home', () => { window.exitSession(); window.switchTab('garden'); });
}
WG.practiseChapter = function (id) {
  const ids = mix(P().words.filter(w => w.meaning && String(w.lessonId) === id)).slice(0, 6).map(w => w.id);
  if (!ids.length) return WG.showToast('No practice words in this chapter yet', 'info');
  open();
  extra = true; phase = '📚 Chapter practice';
  q = [...ids.map(i => ['learn', i]), ['match', ids.slice(0, 3)], ...mix(ids).map(i => ['balloon', i]), ...mix(ids).map(i => ['build', i])];
  show();
};
function story() {
  const p = P(), id = p.readingChapterId, lines = p.chapterReadings[id] || [];
  screen(`<p class="text-sm text-slate-500">Read aloud. Tap any word that is hard.</p>
    <div class="space-y-3 text-right" dir="rtl">${lines.map((l, n) => `<p class="urdu-text text-2xl leading-loose" data-line="${n}">${l.urdu.split(/\s+/).map(t => `<span class="urdu-word cursor-pointer px-1">${t}</span>`).join(' ')}</p>`).join('')}</div>
    ${button('next', 'I finished reading ➜', 'bg-garden-500 text-white')}`);
  box().querySelectorAll('span.urdu-word').forEach(s => s.onclick = () => { WG.speakPoemWord(s.textContent); s.style.background = '#fde68a'; });
  lockForReading(box().querySelector('[data-a="next"]'));
  on('next', b => {
    if (b.classList.contains('locked')) return WG.mascot?.('no', 'No skipping! Read a little more.');
    // the next reading turn moves on to the following chapter
    const ids = WG.LESSONS.map(l => l.id).filter(i => (p.chapterReadings[i] || []).length);
    p.readingChapterId = ids[(ids.indexOf(id) + 1) % ids.length];
    p.points = (p.points || 0) + 5; state().story = true; step(5); WG.saveState(); WG.updateHeaderStats(); show();
  });
}
function lockForReading(btn) {
  const label = btn.textContent;
  let left = 60;
  btn.setAttribute('aria-disabled', 'true');
  btn.classList.add('locked');
  const show = () => { btn.textContent = `📖 Keep reading… ${left}s`; };
  show();
  const timer = setInterval(() => {
    if (!btn.isConnected) return clearInterval(timer);
    // only time spent with the page open counts
    if (document.hidden || !live()) return;
    if (--left > 0) {
      if (left === 30) WG.mascot?.('hiding', 'Shh… keep reading, I’m listening.');
      return show();
    }
    clearInterval(timer);
    btn.removeAttribute('aria-disabled');
    btn.classList.remove('locked');
    btn.textContent = label;
  }, 1000);
}
function end() {
  const d = state(), p = P();
  p.lessonDone = today(); phase = '🌟 Lesson complete';
  screen(`<p class="text-2xl font-black">Shabash! Lesson complete! ⭐</p><p class="font-bold text-slate-600">${d.taught.length} new words · ${d.old.length} older words · ${p.words.filter(isHard).length} still to practise tomorrow</p>${button('home', 'Back to my garden', 'bg-garden-500 text-white')}`);
  on('home', () => { window.exitSession(); window.switchTab('garden'); });
  WG.saveState(); WG.updateHeaderStats();
}
function open() {
  WG.session = null; q = []; seen = ''; last = Date.now();
  window.switchTab('learn');
  $('session-lobby').classList.add('hidden'); $('session-complete').classList.add('hidden'); $('session-arena').classList.remove('hidden');
}
function start() {
  open(); extra = false;
  const d = state();
  // words introduced but not yet practised come back after a break
  const owed = d.taught.filter(id => word(id) && !(word(id).stage > 0) && !isHard(word(id)));
  if (owed.length) { phase = '🌱 New words'; q = owed.map(id => ['meaning', id]); }
  show();
}
function render() {
  const d = state(), done = P().lessonDone === today();
  card.innerHTML = `<div class="flex items-center gap-4">${ring(done, 84)}<div><p class="font-black text-lg text-slate-800">${done ? '🌟 Today’s lesson is done!' : '☀️ Today’s lesson'}</p></div></div>
    ${done ? '' : `<button class="btn-3d w-full py-3 rounded-2xl bg-garden-500 text-white font-black">${d.sec ? 'Continue' : 'Start'}</button>`}`;
  const b = card.querySelector('button');
  if (b) b.onclick = start;
}
const old = WG.updateHeaderStats;
WG.updateHeaderStats = function () { old.apply(this, arguments); render(); };
})();
