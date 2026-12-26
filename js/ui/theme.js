// Colour theme, accent colour and text size menu
(function () {
const THEMES = [['light', '☀️ Light', '#f3f7f5'], ['cream', '📜 Cream (paper)', '#f6efe0'], ['mint', '🌿 Mint', '#e4f2ea'], ['ocean', '🌊 Ocean (blue)', '#e6f1fb'], ['rose', '🌸 Rose (pink)', '#fdeef0'], ['lavender', '💜 Lavender', '#efeafb'],
  ['dusk', '🌆 Dusk (dark blue)', '#1c2438'], ['forest', '🌲 Forest (dark green)', '#0f1f18'], ['sunset', '🌇 Sunset (dark warm)', '#2a1620'], ['midnight', '🌙 Midnight (darkest)', '#0a0d14'], ['contrast', '◼️ High contrast', '#000000']];
const ACCENTS = [['', 'Theme colour'], ['#0e9a74', 'Green'], ['#1b72c4', 'Blue'], ['#c2355f', 'Red'], ['#d98200', 'Orange'], ['#6a47cf', 'Purple'], ['#0b8f9a', 'Teal'], ['#d6428c', 'Pink']];
const SIZES = [['Small', 90], ['Normal', 100], ['Large', 112.5], ['Extra large', 125], ['Huge', 137.5]];
const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
// choices saved by the earlier four-theme menu
const OLD = { calm: 'light', day: 'light', sepia: 'cream', night: 'midnight' };
let theme = get('wg-theme', 'light'); theme = OLD[theme] || theme;
if (!THEMES.some(t => t[0] === theme)) theme = 'light';
let accent = get('wg-accent', ''), size = Math.min(4, Math.max(0, Number(get('wg-size', 1)) || 0));
const root = document.documentElement;
let quiet = get('wg-quiet-practice', 'false') === 'true';
WG.reducedMotion = () => quiet || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rgb = (hex, k = 1) => [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k));
function apply() {
  root.toggleAttribute('data-quiet-practice', quiet);
  if (theme === 'light') root.removeAttribute('data-wg-theme'); else root.setAttribute('data-wg-theme', theme);
  const dark = ['dusk', 'forest', 'sunset', 'midnight', 'contrast'].includes(theme);
  ['--acc', '--acctext', '--accdark', '--accsoft'].forEach(v => root.style.removeProperty(v));
  if (accent && theme !== 'contrast') {
    const base = rgb(accent), mix = (to, a) => base.map(c => Math.round(c * a + to * (1 - a))).join(' ');
    root.style.setProperty('--acc', base.join(' '));
    root.style.setProperty('--accdark', rgb(accent, .7).join(' '));
    root.style.setProperty('--acctext', dark ? mix(255, .55) : rgb(accent, .75).join(' '));
    root.style.setProperty('--accsoft', dark ? mix(0, .35) : mix(255, .16));
  }
  root.style.fontSize = SIZES[size][1] + '%';
  root.style.colorScheme = dark ? 'dark' : 'only light';
}
const btn = document.createElement('button'), menu = document.createElement('div');
btn.className = 'look-btn'; btn.textContent = '🎨'; btn.setAttribute('aria-label', 'Appearance and practice settings');
menu.className = 'look'; menu.hidden = true;
const header = document.querySelector('header');
const sound = [...header.querySelectorAll('button')].find(b => /🔊|🔇/.test(b.textContent));
if (sound) sound.after(btn); else header.appendChild(btn);
document.body.appendChild(menu);
function draw() {
  const scroll = menu.scrollTop;
  menu.innerHTML = '<h4>Theme</h4>' + THEMES.map(([id, name, c]) => `<button type="button" class="th ${id === theme ? 'on' : ''}" data-t="${id}" aria-pressed="${id === theme}"><span class="sw" style="background:${c}"></span>${name}${id === theme ? ' ✓' : ''}</button>`).join('')
    + '<h4>Accent colour</h4><div class="accents">' + ACCENTS.map(([c, n]) => `<button type="button" class="ac ${accent === c ? 'on' : ''}" data-c="${c}" aria-label="${n}" aria-pressed="${accent === c}" style="background:${c || 'conic-gradient(#0e9a74,#1b72c4,#c2355f,#d98200,#6a47cf,#0e9a74)'}"></button>`).join('') + '</div>'
    + `<h4>Text size: <span>${SIZES[size][0]}</span></h4><div class="fs">A <input type="range" min="0" max="4" value="${size}" aria-label="Text size"> <span style="font-size:1.4em">A</span></div>`
    + `<label class="quiet-option"><input type="checkbox" data-quiet ${quiet ? 'checked' : ''}> Quiet practice</label>`;
  menu.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { theme = b.dataset.t; set('wg-theme', theme); apply(); draw(); });
  menu.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { accent = b.dataset.c; set('wg-accent', accent); apply(); draw(); });
  const range = menu.querySelector('input[type=range]');
  menu.querySelector('[data-quiet]').onchange = e => { quiet = e.target.checked; set('wg-quiet-practice', String(quiet)); apply(); };
  range.oninput = () => { size = +range.value; set('wg-size', size); apply(); menu.querySelector('h4 span').textContent = SIZES[size][0]; };
  menu.scrollTop = scroll;
}
btn.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; if (!menu.hidden) draw(); };
// composedPath still lists the menu after a redraw has replaced the tapped button
document.addEventListener('click', e => { if (!e.composedPath().includes(menu)) menu.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.hidden = true; });
apply();
})();
