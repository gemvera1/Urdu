// The plant friend talks, reacts to answers and cheers when tapped
(function () {
const view = document.getElementById('view-learn');
const PIC = { happy: `img/happy.webp`, party: `img/party.webp`, think: `img/thinking.webp`, proud: `img/proud.webp`, read: `img/reading.webp`,
  wow: `img/wow.webp`, calm: `img/calm.webp`, strong: `img/strong.webp`, yum: `img/yum.webp`, pro: `img/pro.webp`,
  write: `img/write.webp`, angry: `img/angry.webp`, no: `img/no.webp`, zombie: `img/zombie.webp`, crash: `img/crash.webp`, puzzled: `img/puzzled.webp`,
  forgive: `img/forgive.webp`, hiding: `img/hiding.webp`, nervous: `img/nervous.webp`, shades: `img/shades.webp`, crossed: `img/crossed.webp`, tongue: `img/tongue.webp`, dance: `img/dance.webp`, jump: `img/jump.webp`, confused: `img/confused.webp`, sad: `img/sad.webp`, dizzy: `img/dizzy.webp`, sleepy: `img/sleepy.webp`, tease: `img/tease.webp`, smirk: `img/smirk.webp`, beggar: `img/beggar.webp`,
  pro2: `img/pro2.webp`, master: `img/master.webp`, legend: `img/legend.webp` };
const pick = a => a[Math.floor(Math.random() * a.length)];
let next = null, row = 0, miss = 0, taps = 0, idle, shown = '', intro = false;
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
  row = good ? row + 1 : 0;
  miss = good ? 0 : miss + 1;
  const mood = good ? (row % 3 === 0 ? 'proud' : pick(['happy', 'jump', 'dance', 'shades'])) : (miss > 1 ? 'calm' : 'think');
  const message = good ? pick(['Shabash! Keep growing.', 'You remembered it!', 'That practice is paying off.'])
    : pick(['Take your time. Listen and try again.', 'Let’s look at it together.', 'We can revisit this word.']);
  next = [mood, message];
  if (!intro) set(mood, message);
}
WG.mascot = set;
WG.react = react;
// read the answer after the lesson's own button code has run
view.addEventListener('click', e => {
  const line = e.target.closest('[data-line]');
  const buddy = line?.closest('[data-lesson]')?.querySelector('.buddy');
  if (buddy) buddy.dataset.readLine = line.dataset.line;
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
// Change to a calmer pose during pauses, except while reading.
function nap() {
  clearTimeout(idle);
  const reading = () => view.querySelector('[data-lesson] .urdu-word');
  const later = (ms, mood, line, then) => { idle = setTimeout(() => { if (reading()) return; set(mood, line); then?.(); }, ms); };
  later(20000, 'think', 'Hmm… take your time.', () =>
    later(25000, 'sleepy', 'Zzz… tap me to wake up.', () =>
      later(135000, 'calm', 'I’m here when you’re ready.')));
}
view.addEventListener('click', nap);
function makeBuddy(mood, line) {
  const guide = document.createElement('button');
  guide.type = 'button';
  guide.className = 'buddy jump';
  guide.innerHTML = '<img alt="Plant friend"><span></span>';
  show(guide, mood, line);
  guide.onclick = () => {
    const story = guide.closest('[data-lesson]')?.querySelector('[data-line]');
    if (story) {
      const profile = WG.getActiveProfile();
      const index = Number(guide.dataset.readLine || 0);
      const line = profile.chapterReadings?.[profile.readingChapterId]?.[index];
      if (line) {
        set('read', 'Listen, then read the line with me.');
        WG.speakUrdu(line.urdu, line.translit || '');
        return;
      }
    }
    const poses = ['party', 'dance', 'jump', 'shades'];
    set(poses[taps++ % poses.length], 'شاباش! Let’s keep going together.');
  };
  return guide;
}
new MutationObserver(() => {
  const lesson = view.querySelector('[data-lesson]');
  if (!lesson || lesson.querySelector('.buddy')) return;
  const phase = lesson.firstElementChild?.textContent || '';
  const start = /complete|done/i.test(phase) ? ['party', 'We did it! شاباش!']
    : /Reading/.test(phase) ? ['read', 'Read aloud, or tap me to hear a line.']
    : /revisit/.test(phase) ? ['calm', 'Let’s try these words together.']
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
