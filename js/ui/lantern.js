// The plant friend talks, reacts to answers and cheers when tapped
(function () {
const view = document.getElementById('view-learn');
const PIC = { happy: `img/happy.webp`, party: `img/party.webp`, think: `img/thinking.webp`, proud: `img/proud.webp`, read: `img/reading.webp`,
  wow: `img/wow.webp`, calm: `img/calm.webp`, strong: `img/strong.webp`, yum: `img/yum.webp`, pro: `img/pro.webp`,
  write: `img/write.webp`, angry: `img/angry.webp`, no: `img/no.webp`, zombie: `img/zombie.webp`, crash: `img/crash.webp`, puzzled: `img/puzzled.webp`,
  forgive: `img/forgive.webp`, hiding: `img/hiding.webp`, nervous: `img/nervous.webp`, shades: `img/shades.webp`, crossed: `img/crossed.webp`, tongue: `img/tongue.webp`, dance: `img/dance.webp`, jump: `img/jump.webp`, confused: `img/confused.webp`, sad: `img/sad.webp`, dizzy: `img/dizzy.webp`, sleepy: `img/sleepy.webp`, tease: `img/tease.webp`, smirk: `img/smirk.webp` };
const SAY = {
  tease: ['Hehe, noob! Try again. 😜'],
  smirk: ['Noob move! You can beat it.'],
  forgive: ['All forgotten! What a comeback! 💚'],
  shades: ['Seven in a row! Too cool! 😎'],
  crossed: ['Fifteen in a row! Unstoppable!'],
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
const pick = a => a[Math.floor(Math.random() * a.length)];
let next = null, row = 0, miss = 0, taps = 0, quick = 0, lastTap = 0, idle, shown = '', intro = false;
// pictures with their own background are shown as rounded cards
const CARDS = ['forgive', 'hiding', 'nervous', 'shades', 'crossed', 'tongue'];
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
  const mood = !good
    ? (miss === 1 ? pick(['tease', 'smirk']) : miss === 2 ? pick(['confused', 'sad', 'puzzled']) : miss === 3 ? 'dizzy' : 'crash')
    : before >= 2 ? 'forgive' : row % 15 === 0 ? 'crossed' : row % 10 === 0 ? 'pro' : row % 7 === 0 ? 'shades'
    : row % 5 === 0 ? 'strong' : row % 3 === 0 ? 'proud' : pick(['party', 'party', 'dance', 'jump']);
  // a new section keeps its own greeting
  if (intro) return;
  next = [mood, pick(SAY[mood])];
  set(...next);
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
  idle = setTimeout(() => {
    if (reading()) return;
    set('sleepy', 'Zzz… tap me to wake up.');
    idle = setTimeout(() => reading() || set('zombie', 'Braaains… feed me some words!'), 135000);
  }, 45000);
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
