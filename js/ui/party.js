// Confetti, "level complete" celebrations and tap-to-enlarge pictures
(function () {
const W = window.WG = window.WG || {};
const COLORS = ['#ef4444', '#f59e0b', '#facc15', '#22c55e', '#0ea5e9', '#a855f7', '#ec4899'];
const rand = (a, b) => a + Math.random() * (b - a);
let canvas, ctx, bits = [], running = false;

// Own confetti, so it also works offline
window.confetti = function (o = {}) {
  if (W.reducedMotion?.() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'confetti-layer';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
  }
  if (!running) { canvas.width = innerWidth; canvas.height = innerHeight; }
  const at = o.origin || {}, x = (at.x ?? .5) * canvas.width, y = (at.y ?? .6) * canvas.height;
  const spread = o.spread || 70, speed = (o.startVelocity || 35) * Math.max(.7, Math.min(1.3, canvas.height / 800));
  for (let i = 0; i < (o.particleCount || 50); i++) {
    const a = ((o.angle ?? 90) + rand(-spread / 2, spread / 2)) * Math.PI / 180, v = speed * rand(.4, 1);
    bits.push({ x, y, vx: Math.cos(a) * v * .55, vy: -Math.sin(a) * v * .55, s: rand(6, 12), r: rand(0, 6), vr: rand(-.3, .3),
      c: COLORS[i % COLORS.length], life: rand(32, 65) });
  }
  if (bits.length > 900) bits = bits.slice(-900);
  if (running) return;
  running = true;
  let last = performance.now();
  (function frame(now) {
    const step = Math.min(3, Math.max(0, (now - last) / 16.7)); last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits = bits.filter(p => (p.life -= step) > 0 && p.y < canvas.height + 20);
    for (const p of bits) {
      p.vy += .22 * step; p.vx *= .985; p.vy = Math.min(p.vy, 5);
      p.x += p.vx * step; p.y += p.vy * step; p.r += p.vr * step;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2 * Math.abs(Math.cos(p.r * 2)) + 2);
      ctx.restore();
    }
    if (bits.length) requestAnimationFrame(frame);
    else { running = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  })(last);
};

// small: a correct answer
W.burst = () => window.confetti({ particleCount: 45, spread: 70, startVelocity: 32, origin: { y: .65 } });
// massive: a level is finished
function blast() {
  const fire = () => {
    window.confetti({ particleCount: 110, angle: 65, spread: 60, startVelocity: 55, origin: { x: 0, y: .9 } });
    window.confetti({ particleCount: 110, angle: 115, spread: 60, startVelocity: 55, origin: { x: 1, y: .9 } });
    window.confetti({ particleCount: 130, spread: 160, startVelocity: 45, origin: { y: .35 } });
  };
  fire();
}

W.mascotButton = (mood, action, label) =>
  `<button type="button" class="mascot-action" data-mascot-action="${action}" aria-label="${label}"><img src="img/${mood}.webp" alt="" width="64" height="64"><span>${label}</span></button>`;
W.playMascot = (button, mood) => {
  const img = button.querySelector('img');
  const rest = img.getAttribute('src');
  if (button.classList.contains('playing')) return;
  img.src = 'img/' + mood + '.webp';
  button.classList.add('playing');
  button.mascotTimer = setTimeout(() => { img.src = rest; button.classList.remove('playing'); }, 1400);
};
const CHEERS = ['dance', 'jump', 'jet', 'pro', 'clown', 'master', 'cool', 'kind', 'gem'];
let turn = 0, box = null;
const waiting = [];
function next() {
  if (box || !waiting.length) return;
  const { title, text, img } = waiting.shift();
  box = document.createElement('div');
  box.className = 'cheer';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', title);
  box.innerHTML = `<h2></h2><img src="${img}" alt="Plant friend celebrating"><p></p><button type="button">Continue ➜</button>`;
  box.querySelector('h2').textContent = title;
  box.querySelector('p').textContent = text;
  const btn = box.querySelector('button');
  // a short pause so an excited tap does not skip the party
  btn.disabled = true;
  setTimeout(() => { btn.disabled = false; btn.focus(); }, 900);
  btn.onclick = () => { box.remove(); box = null; next(); };
  document.body.appendChild(box);
  blast();
}
W.celebrate = function (title, text = 'شاباش! You did it!', img) {
  waiting.push({ title, text, img: img || `img/cheer-${CHEERS[turn++ % CHEERS.length]}.webp` });
  next();
};

// Tap a helping picture to see it big
document.addEventListener('click', e => {
  const pic = e.target.closest && e.target.closest('img.vpic');
  if (!pic || pic.closest('button, #word-library-list')) return;
  e.stopPropagation(); e.preventDefault();
  const zoom = document.createElement('button');
  zoom.type = 'button';
  zoom.className = 'zoom';
  zoom.setAttribute('aria-label', 'Close picture');
  const big = document.createElement('img');
  big.src = pic.src; big.alt = '';
  zoom.append(big, Object.assign(document.createElement('span'), { textContent: '✕ Tap to close' }));
  zoom.onclick = ev => { ev.stopPropagation(); zoom.remove(); };
  document.body.appendChild(zoom);
}, true);
})();
