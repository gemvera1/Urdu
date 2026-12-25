// The plant friend talks, reacts to answers and cheers when tapped
(function () {
const view = document.getElementById('view-learn');
const PIC = { happy: `img/happy.webp`, party: `img/party.webp`, think: `img/thinking.webp`, proud: `img/proud.webp`, read: `img/reading.webp`,
  wow: `img/wow.webp`, calm: `img/calm.webp`, strong: `img/strong.webp`, yum: `img/yum.webp`, pro: `img/pro.webp`,
  write: `img/write.webp`, angry: `img/angry.webp`, no: `img/no.webp`, zombie: `img/zombie.webp`, crash: `img/crash.webp`, puzzled: `img/puzzled.webp`,
  forgive: `img/forgive.webp`, hiding: `img/hiding.webp`, nervous: `img/nervous.webp`, shades: `img/shades.webp`, crossed: `img/crossed.webp`, tongue: `img/tongue.webp`, dance: `img/dance.webp`, jump: `img/jump.webp`, confused: `img/confused.webp`, sad: `img/sad.webp`, dizzy: `img/dizzy.webp`, sleepy: `img/sleepy.webp`, tease: `img/tease.webp`, smirk: `img/smirk.webp`, beggar: `img/beggar.webp`,
  pro2: `img/pro2.webp`, master: `img/master.webp`, legend: `img/legend.webp` };
const SAY = {
  happy: ['Lovely! Keep going! 🎵'],

  no: ['Nope! Not that one.'],
  hiding: ['I’m hiding! Try slowly.'],
  beggar: ['Please, just one right answer? 🥺'],
  tease: ['Hehe, noob! Try again. 😜'],
  smirk: ['Noob move! You can beat it.'],
  forgive: ['All forgotten! What a comeback! 💚'],
  shades: ['So cool! 😎'],
  crossed: ['Look at that skill! 😎'],

  pro2: ['Twenty in a row! PRO LEVEL 2! 🏆🏆'],
  master: ['Thirty or more in a row! MASTER! 👑'],
  legend: ['Fifty or more in a row! LEGEND! 🌟'],
  puzzled: ['Huh? That one puzzled us. Try again.'],
  crash: ['Bonk! Slow down and look carefully.'],
  dance: ['Wonderful! Dance with me! 🎵'],
  jump: ['Yay! You got it!'],
  party: ['شاباش! Well done!', 'Yes! You got it!', 'Brilliant!', 'Super reading!'],
  think: ['Good try. Let’s see it again.', 'No worries, you will get it.', 'Say it slowly with me.'],
  proud: ['Three in a row! I’m so proud!', 'You are on fire! 🔥'],
  strong: ['Five in a row! So strong! 💪'],
  pro: ['Ten in a row! You are a pro! 🏆'],
  confused: ['Hmm, not that one. Let’s see it again.'],
  sad: ['That was a tricky one. We can do it together.'],
  dizzy: ['Whoa, my head is spinning! Let’s go slowly.']
};
// streak ranks, each with a full-screen celebration
const RANKS = { 10: ['pro', 'PRO!'], 20: ['pro2', 'PRO LEVEL 2!'], 30: ['master', 'MASTER!'], 50: ['legend', 'LEGEND!'] };
const pick = a => a[Math.floor(Math.random() * a.length)];
const turns = {};
let next = null, row = 0, miss = 0, taps = 0, quick = 0, lastTap = 0, idle, shown = '', intro = false;
// pictures with their own background are shown as rounded cards
const CARDS = ['pro2', 'master', 'legend', 'beggar', 'forgive', 'hiding', 'nervous', 'shades', 'crossed', 'tongue'];
const show = (guide, mood, line) => {
  const img = guide.querySelector('img');
  img.src = PIC[mood];
  img.classList.toggle('as-card', CARDS.includes(mood));
  guide.querySelector('span').textContent = line;
};
function set(mood, line) {
  const guide = view.querySelector('.buddy');
  if (!guide) return;
  show(guide, mood, line);
  guide.classList.remove('jump', 'wiggle'); void guide.offsetWidth;
  guide.classList.add(['confused', 'sad', 'dizzy', 'puzzled', 'crash', 'angry', 'no'].includes(mood) ? 'wiggle' : 'jump');
}
function react(good) {
  const before = miss;
  row = good ? row + 1 : 0;
  miss = good ? 0 : miss + 1;
  // every pose gets its turn: each list is walked in order
  const turn = (name, list) => list[(turns[name] = (turns[name] ?? -1) + 1) % list.length];
  // streak ranks: 10 Pro, 20 Pro 2, 30 Master, 50 Legend (then every 10 more)
  const big = row && row % 10 === 0;
  const mood = big ? (row >= 50 ? 'legend' : row >= 30 ? 'master' : row === 20 ? 'pro2' : 'pro')
    : !good ? (miss === 1 ? turn('one', ['tease', 'puzzled', 'smirk', 'confused', 'no'])
      : miss === 2 ? turn('two', ['sad', 'dizzy', 'crash', 'hiding']) : 'beggar')
    : before >= 2 ? 'forgive' : row % 5 === 0 ? 'strong' : row % 3 === 0 ? 'proud'
    : turn('good', ['party', 'jump', 'dance', 'shades', 'happy', 'crossed']);
  // a new section keeps its own greeting
  if (intro && !big) return;
  // count down to the next rank when it is close
  const goal = [10, 20, 30, 50].find(n => n > row && n - row <= 3);
  next = [mood, pick(SAY[mood]) + (good && goal ? ` ${goal - row} more to ${RANKS[goal][1]}` : '')];
  set(...next);
  if (RANKS[row]) WG.celebrate?.(`🏆 ${RANKS[row][1]}`, `${row} right answers in a row! شاباش!`, PIC[RANKS[row][0]]);
}
WG.mascot = set;
WG.react = react;
// read the answer after the lesson's own button code has run
view.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const a = b.dataset.a;
  // the games call WG.burst themselves for pairs and words
  if (a === 'yes' || a === 'ok') react(true);
  if (a === 'yes' || (/^c\d/.test(a) && b.style.background.includes('187, 247, 208'))) WG.burst?.();
  else if (a === 'no') react(false);
  else if (/^c\d/.test(a)) react(b.style.background.includes('187, 247, 208'));
  else if (/^[ml]\d/.test(a)) setTimeout(() => react(!b.classList.contains('shake')), 0);
}, false);
// the plant dozes off after 45 quiet seconds, and turns into a zombie after three minutes
function nap() {
  clearTimeout(idle);
  const reading = () => view.querySelector('[data-lesson] .urdu-word');
  const later = (ms, mood, line, then) => { idle = setTimeout(() => { if (reading()) return; set(mood, line); then?.(); }, ms); };
  later(20000, 'think', 'Hmm… take your time.', () =>
    later(25000, 'sleepy', 'Zzz… tap me to wake up.', () =>
      later(135000, 'zombie', 'Braaains… feed me some words!')));
}
view.addEventListener('click', nap);
function makeBuddy(mood, line) {
  const guide = document.createElement('button');
  guide.type = 'button';
  guide.className = 'buddy jump';
  guide.innerHTML = '<img alt="Plant friend"><span></span>';
  show(guide, mood, line);
  // tapping makes him cheeky, and too much tapping makes him grumpy
  guide.onclick = () => {
    const now = Date.now();
    quick = now - lastTap < 1500 ? quick + 1 : 1;
    lastTap = now;
    taps++;
    if (quick >= 6) return set('angry', 'Hmph! Stop poking me!');
    if (taps % 5 === 0) return set(['tease', 'smirk', 'tongue'][(taps / 5 - 1) % 3], 'Hehe, just teasing!');
    set(pick(['party', 'dance', 'jump']), 'شاباش! You can do it!'); WG.speakUrdu('شاباش', 'shabash');
  };
  return guide;
}
new MutationObserver(() => {
  const lesson = view.querySelector('[data-lesson]');
  if (!lesson || lesson.querySelector('.buddy')) return;
  const phase = lesson.firstElementChild?.textContent || '';
  const start = /complete|done/i.test(phase) ? ['party', 'We did it! شاباش!']
    : /Reading/.test(phase) ? ['read', 'Read to me! Tap any hard word.']
    : /Hard/.test(phase) ? ['nervous', 'Uh-oh, tricky ones… we can do it together!']
    : /New/.test(phase) ? ['wow', 'Ooh, new words!']
    : /Older/.test(phase) ? ['calm', 'Take a breath. You know these.']
    : /games/i.test(phase) ? ['yum', 'Yum, word games!']
    : ['happy', 'Let’s learn together. Tap me!'];
  const fresh = phase !== shown;
  shown = phase;
  if (fresh) { intro = true; setTimeout(() => { intro = false; }, 0); }
  // at the writing desk while a word is being built
  const [mood, line] = (!fresh && next) || (lesson.querySelector('#made') ? ['write', 'Let’s write it, letter by letter.'] : start);
  next = null;
  const guide = makeBuddy(mood, line);
  lesson.prepend(guide);
  nap();
}).observe(view, { childList: true, subtree: true });
// Plant, Water, Mix and Difficult practice get him too
const card = document.getElementById('practice-card');
new MutationObserver(() => {
  if (!WG.session || !card.firstElementChild || card.querySelector('[data-lesson], .buddy')) return;
  card.prepend(makeBuddy(...(next || ['happy', 'Let’s practise!'])));
  next = null;
  nap();
}).observe(card, { childList: true });
// a different welcome each time on the practice menu, and a fitting pose at the end
const lobby = document.getElementById('session-lobby'), complete = document.getElementById('session-complete');
new MutationObserver(() => {
  if (!lobby.classList.contains('hidden')) lobby.querySelector('.hero-buddy').src = PIC[pick(['happy', 'dance', 'jump', 'proud'])];
}).observe(lobby, { attributes: true, attributeFilter: ['class'] });
new MutationObserver(() => {
  if (complete.classList.contains('hidden')) return;
  const score = parseInt(document.getElementById('complete-accuracy').textContent, 10);
  complete.querySelector('.hero-buddy').src = PIC[score >= 90 ? 'strong' : score >= 60 ? 'dance' : 'calm'];
}).observe(complete, { attributes: true, attributeFilter: ['class'] });
})();
