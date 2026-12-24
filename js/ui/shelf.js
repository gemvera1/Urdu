// Themes, chapter shelf and parent time report
(function () {
const el = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html || ''; return n; };
// Themes
const THEMES = { calm: '🌿 Calm', night: '🌙 Night', sepia: '📜 Sepia', day: '☀️ Bright' };
let theme = 'calm';
try { theme = localStorage.getItem('wg-theme') || theme; } catch (e) {}
const picker = el('select', 'theme-pick', Object.entries(THEMES).map(([k, v]) => `<option value="${k}">${v}</option>`).join(''));
picker.setAttribute('aria-label', 'Colour theme');
picker.value = theme;
const apply = t => { document.documentElement.dataset.theme = t; try { localStorage.setItem('wg-theme', t); } catch (e) {} };
picker.onchange = () => apply(picker.value);
apply(theme);
document.querySelector('header').appendChild(picker);

// Chapter shelf, grouped, with a clear choice for each chapter
const GROUPS = [['📖 Stories and good manners', ['2', '3', '4', '6', '8', '9', '11', '18', '20', '24']],
  ['🎵 Poems', ['1', '7', '10', '17', '19', '22', '25']],
  ['🇵🇰 Our country and daily life', ['5', '13', '14', '16', '21', '23', '12', '15']]];
const openGroups = new Set([0]);
const sheet = el('div', 'sheet hidden');
document.body.appendChild(sheet);
sheet.onclick = e => { if (e.target === sheet) sheet.classList.add('hidden'); };
function choose(l) {
  sheet.innerHTML = `<div class="sheet-box"><img src="img/ch${l.id}.webp" alt=""><p class="urdu-text text-2xl leading-loose">${l.urduTitle}</p>
    <button data-a="read">📖 Read the chapter</button><button data-a="play">🎈 Play with its words</button><button data-a="close">Close</button></div>`;
  sheet.classList.remove('hidden');
  sheet.querySelectorAll('button').forEach(b => b.onclick = () => {
    sheet.classList.add('hidden');
    if (b.dataset.a === 'play') WG.practiseChapter(l.id);
    if (b.dataset.a === 'read') { WG.getActiveProfile().readingChapterId = l.id; WG.saveState(); window.switchTab('poem'); WG.renderPoemView(); window.scrollTo(0, 0); }
  });
}
function shelf() {
  const grid = document.querySelector('.ch-grid');
  if (!grid) return;
  const p = WG.getActiveProfile();
  grid.className = 'shelf';
  grid.innerHTML = '';
  GROUPS.forEach(([name, ids], g) => {
    const group = el('details', '', `<summary>${name}</summary>`);
    group.open = openGroups.has(g);
    group.ontoggle = () => group.open ? openGroups.add(g) : openGroups.delete(g);
    ids.forEach(id => {
      const l = WG.LESSONS.find(x => x.id === id), words = p.words.filter(w => String(w.lessonId) === id);
      if (!l) return;
      const bloom = words.filter(w => w.stage >= 3).length;
      const row = el('button', 'row', `<img src="img/ch${id}.webp" alt="" loading="lazy"><span><b class="urdu-text">${l.urduTitle}</b><progress max="${words.length || 1}" value="${bloom}"></progress></span><i>›</i>`);
      row.onclick = () => choose(l);
      group.appendChild(row);
    });
    grid.appendChild(group);
  });
}

// Parent view: how long the child actually practised
const report = el('div', 'bg-white rounded-3xl p-5 border-2 border-cream-200 space-y-2');
document.getElementById('view-parent').prepend(report);
function time() {
  const rows = Object.entries(WG.appState.profiles).flatMap(([who, p]) =>
    Object.entries(p.history || {}).slice(-7).reverse().map(([day, h]) =>
      `<tr><td>${who}</td><td>${day.slice(0, 10)}</td><td>${Math.round(h.sec / 60)} min</td><td>${h.steps} activities</td><td>${h.done ? '✅ Finished' : '⏳ Not finished'}</td></tr>`));
  report.innerHTML = `<h2 class="font-black text-lg">⏱️ Practice time</h2>` + (rows.length ? `<div class="overflow-x-auto"><table class="w-full text-sm">${rows.join('')}</table></div>` : '<p class="text-sm">No lessons recorded yet.</p>');
}
const oldTab = window.switchTab;
window.switchTab = function () { oldTab.apply(this, arguments); time(); };
const old = WG.updateHeaderStats;
WG.updateHeaderStats = function () { old.apply(this, arguments); shelf(); time(); };
})();
