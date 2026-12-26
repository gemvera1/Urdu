// Themes, chapter shelf and parent time report
(function () {
const el = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html || ''; return n; };
// Chapter shelf, grouped, with a clear choice for each chapter
const GROUPS = [['📖 Stories and good manners', ['2', '3', '4', '6', '8', '9', '11', '18', '20', '24']],
  ['🎵 Poems', ['1', '7', '10', '17', '19', '22', '25']],
  ['🇵🇰 Our country and daily life', ['5', '13', '14', '16', '21', '23', '12', '15']]];
const openGroups = new Set([0]);
const sheet = el('dialog', 'chapter-dialog');
sheet.setAttribute('aria-labelledby', 'chapter-dialog-title');
document.body.appendChild(sheet);
sheet.onclick = e => { if (e.target === sheet) sheet.close(); };
function choose(l) {
  sheet.innerHTML = `<div class="sheet-box"><img src="img/ch${l.id}.webp" alt=""><h2 id="chapter-dialog-title" class="urdu-text text-2xl leading-loose" lang="ur" dir="rtl">${l.urduTitle}</h2>
    <button data-a="read">📖 Read the chapter</button><button data-a="play">🎈 Play with its words</button><button data-a="close">Close</button></div>`;
  sheet.showModal();
  sheet.querySelectorAll('button').forEach(b => b.onclick = () => {
    sheet.close();
    if (b.dataset.a === 'play') WG.practiseChapter(l.id);
    if (b.dataset.a === 'read') {
      window.switchTab('poem');
      window.selectReadingChapter(l.id);
    }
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
      const row = el('button', 'row', `<img src="img/ch${id}.webp" alt="" loading="lazy"><span><b class="urdu-text" lang="ur" dir="rtl">${l.urduTitle}</b><progress aria-label="${bloom} of ${words.length} words in bloom" max="${words.length || 1}" value="${bloom}"></progress></span><i>›</i>`);
      row.onclick = () => choose(l);
      group.appendChild(row);
    });
    grid.appendChild(group);
  });
}

// Parent view: how long the child actually practised
const report = el('div', 'bg-white rounded-3xl p-5 border-2 border-cream-200 space-y-2');
report.id = 'parent-progress-report';
report.tabIndex = -1;
document.getElementById('view-parent').prepend(report);
document.getElementById('open-progress-report').onclick = () => {
  window.switchTab('parent');
  report.focus({ preventScroll: true });
  report.scrollIntoView({ block: 'start' });
};
function time() {
  if (WG.currentTab !== 'parent') return;
  report.replaceChildren(WG.progressCard(WG.appState.profiles.son, '📊 Progress report', 'What has been studied on this account'));
}
const old = WG.updateHeaderStats;
WG.updateHeaderStats = function () { old.apply(this, arguments); shelf(); time(); };
})();
