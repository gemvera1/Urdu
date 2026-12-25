// The plant friend talks, reacts to answers and cheers when tapped
(function () {
const view = document.getElementById('view-learn');
const PIC = { happy: `img/happy.webp`, party: `img/party.webp`, think: `img/thinking.webp`, proud: `img/proud.webp`, read: `img/reading.webp`,
  wow: `img/wow.webp`, calm: `img/calm.webp`, strong: `img/strong.webp`, yum: `img/yum.webp`, pro: `img/pro.webp`,
  confused: `img/confused.webp`, sad: `img/sad.webp`, dizzy: `img/dizzy.webp`, sleepy: `img/sleepy.webp`, tease: `img/tease.webp`, smirk: `img/smirk.webp` };
const SAY = {
  party: ['شاباش! Well done!', 'Yes! You got it!', 'Brilliant!', 'Super reading!'],
  think: ['Good try. Let’s see it again.', 'No worries, you will get it.', 'Say it slowly with me.'],
  proud: ['Three in a row! I’m so proud!', 'You are on fire! 🔥'],
  strong: ['Five in a row! So strong! 💪'],
  pro: ['Ten in a row! You are a pro! 🏆'],
  confused: ['Hmm, not that one. Let’s see it again.'],
  sad: ['That was a tricky one. We can do it together.'],
  dizzy: ['Whoa, my head is spinning! Let’s go slowly.']
};
const pick = a => a[Math.floor(Math.random() * a.length)];
let next = null, row = 0, miss = 0, taps = 0, idle, shown = '', intro = false;
function set(mood, line) {
  const guide = view.querySelector('.buddy');
  if (!guide) return;
  guide.querySelector('img').src = PIC[mood];
  guide.querySelector('span').textContent = line;
  guide.classList.remove('jump', 'wiggle'); void guide.offsetWidth;
  guide.classList.add(['confused', 'sad', 'dizzy'].includes(mood) ? 'wiggle' : 'jump');
}
function react(good) {
  row = good ? row + 1 : 0;
  miss = good ? 0 : miss + 1;
  const mood = !good ? (miss === 1 ? 'confused' : miss === 2 ? 'sad' : 'dizzy')
    : row % 10 === 0 ? 'pro' : row % 5 === 0 ? 'strong' : row % 3 === 0 ? 'proud' : 'party';
  // a new section keeps its own greeting
  if (intro) return;
  next = [mood, pick(SAY[mood])];
  set(...next);
}
// read the answer after the lesson's own button code has run
view.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const a = b.dataset.a;
  if (a === 'yes' || a === 'ok') react(true);
  else if (a === 'no') react(false);
  else if (/^c\d/.test(a)) react(b.style.background.includes('187, 247, 208'));
  else if (/^[ml]\d/.test(a)) setTimeout(() => react(!b.classList.contains('shake')), 0);
}, false);
// the plant dozes off after 45 quiet seconds
function nap() {
  clearTimeout(idle);
  idle = setTimeout(() => set('sleepy', 'Zzz… tap me to wake up.'), 45000);
}
view.addEventListener('click', nap);
new MutationObserver(() => {
  const lesson = view.querySelector('[data-lesson]');
  if (!lesson || lesson.querySelector('.buddy')) return;
  lesson.querySelectorAll(':scope > img.art-mid').forEach(i => { if (!/chest/.test(i.src)) i.remove(); });
  const phase = lesson.firstElementChild?.textContent || '';
  const start = /complete|done/i.test(phase) ? ['party', 'We did it! شاباش!']
    : /Reading/.test(phase) ? ['read', 'Read to me! Tap any hard word.']
    : /Hard/.test(phase) ? ['think', 'Hard words make you stronger.']
    : /New/.test(phase) ? ['wow', 'Ooh, new words!']
    : /Older/.test(phase) ? ['calm', 'Take a breath. You know these.']
    : /games/i.test(phase) ? ['yum', 'Yum, word games!']
    : ['happy', 'Let’s learn together. Tap me!'];
  const fresh = phase !== shown;
  shown = phase;
  if (fresh) { intro = true; setTimeout(() => { intro = false; }, 0); }
  const [mood, line] = (!fresh && next) || start;
  next = null;
  const guide = document.createElement('button');
  guide.type = 'button';
  guide.className = 'buddy jump';
  guide.innerHTML = `<img src="${PIC[mood]}" alt="Plant friend"><span></span>`;
  guide.lastChild.textContent = line;
  // every fifth tap the plant gets cheeky; this never happens for a wrong answer
  guide.onclick = () => {
    taps++;
    if (taps % 5 === 0) return set(taps % 10 ? 'tease' : 'smirk', 'Hehe, just teasing!');
    set('party', 'شاباش! You can do it!'); WG.speakUrdu('شاباش', 'shabash');
  };
  lesson.prepend(guide);
  nap();
}).observe(view, { childList: true, subtree: true });
})();
