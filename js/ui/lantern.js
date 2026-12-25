// The lantern talks, reacts to answers and cheers when tapped
(function () {
const view = document.getElementById('view-learn');
const PIC = { happy: `img/happy.webp`, party: `img/party.webp`, think: `img/thinking.webp`, proud: `img/proud.webp`, read: `img/reading.webp` };
const SAY = {
  party: ['شاباش! Well done!', 'Yes! You got it!', 'Brilliant!', 'Super reading!'],
  think: ['Good try. Let’s see it again.', 'No worries, you will get it.', 'Say it slowly with me.'],
  proud: ['Three in a row! I’m so proud!', 'You are on fire! 🔥']
};
const pick = a => a[Math.floor(Math.random() * a.length)];
let next = null, row = 0;
function set(mood, line) {
  const guide = view.querySelector('.buddy');
  if (!guide) return;
  guide.querySelector('img').src = PIC[mood];
  guide.querySelector('span').textContent = line;
  guide.classList.remove('jump', 'wiggle'); void guide.offsetWidth;
  guide.classList.add(mood === 'think' ? 'wiggle' : 'jump');
}
function react(good) {
  row = good ? row + 1 : 0;
  const mood = !good ? 'think' : row % 3 === 0 ? 'proud' : 'party';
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
new MutationObserver(() => {
  const lesson = view.querySelector('[data-lesson]');
  if (!lesson || lesson.querySelector('.buddy')) return;
  lesson.querySelectorAll(':scope > img.art-mid').forEach(i => { if (!/chest/.test(i.src)) i.remove(); });
  const phase = lesson.textContent;
  const start = /Reading/.test(phase) ? ['read', 'Read to me! Tap any hard word.'] : /Hard/.test(phase) ? ['think', 'Hard words make you stronger.'] : /complete|done/i.test(phase) ? ['party', 'We did it! شاباش!'] : ['happy', 'Let’s learn together. Tap me!'];
  const [mood, line] = next || start;
  next = null;
  const guide = document.createElement('button');
  guide.type = 'button';
  guide.className = 'buddy jump';
  guide.innerHTML = `<img src="${PIC[mood]}" alt="Lantern friend"><span></span>`;
  guide.lastChild.textContent = line;
  guide.onclick = () => { set('party', 'شاباش! You can do it!'); WG.speakUrdu('شاباش', 'shabash'); };
  lesson.prepend(guide);
}).observe(view, { childList: true, subtree: true });
})();
