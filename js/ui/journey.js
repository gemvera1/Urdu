// Daily goal + tappable chapter path on the garden page
(function () {
const box = document.getElementById('chapter-shelf');
box.className = 'chapter-shelf bg-white rounded-3xl border-2 border-cream-200';
function render() {
  const p = WG.getActiveProfile();
  box.innerHTML = '<h2 class="font-display font-extrabold text-xl">Chapter shelf</h2><div class="ch-grid overflow-x-auto"></div>';
  WG.LESSONS.filter(l => l.id !== 'all').forEach(l => {
    const words = p.words.filter(w => String(w.lessonId) === l.id);
    if (!words.length) return;
    const bloom = words.filter(w => w.stage >= 3).length;
    const b = document.createElement('button');
    b.className = 'ch-card' + (p.selectedLesson === l.id ? ' on' : '');
    b.innerHTML = `<img src="img/ch${l.id}.webp" alt="" loading="lazy">${bloom === words.length ? '<img class="medal" src="img/gold.webp" alt="Completed">' : ''}<b dir="rtl">${l.urduTitle}</b><progress max="${words.length}" value="${bloom}"></progress><small>${bloom} of ${words.length} bloomed</small>`;
    b.onclick = () => { p.selectedLesson = p.readingChapterId = l.id; WG.renderPoemView(); WG.saveState(); WG.renderLessonPills(); WG.updateLessonContextLabels(); WG.updateHeaderStats(); WG.renderGardenView(); };
    box.lastElementChild.appendChild(b);
  });
}
const old = WG.updateHeaderStats;
WG.updateHeaderStats = function () { old.apply(this, arguments); render(); };
const sel = document.getElementById('input-lesson');
if (sel) { sel.innerHTML = WG.LESSONS.filter(l => l.id !== 'all').map(l => `<option value="${l.id}">${l.shortTitle}</option>`).join(''); sel.value = '15'; }
})();

// Upgrade the earlier two-line versions already saved on a device
WG.loadState();
Object.values(WG.appState.profiles).forEach(p => ['19', '22'].forEach(id => {
  if (!localStorage.getItem('wg-text-v4') && p.chapterReadings?.[id]?.length === 2) p.chapterReadings[id] = WG.DEFAULT_CHAPTER_READINGS[id].map(v => ({ ...v }));
}));
WG.saveState();

// Replace older, shorter built-in versions saved on this device (pasted text is left alone)
const key = s => s.replace(/[^\u0621-\u064A\u0671-\u06D3]/g, '');
Object.values(WG.appState.profiles).forEach(p => Object.entries(WG.DEFAULT_CHAPTER_READINGS).forEach(([id, def]) => {
  if (localStorage.getItem('wg-text-v5')) return;
  const saved = p.chapterReadings[id] || [], all = key(def.map(l => l.urdu).join(''));
  if (saved.length < def.length && saved.every(l => all.includes(key(l.urdu)))) p.chapterReadings[id] = def.map(v => ({ ...v }));
}));
localStorage.setItem('wg-text-v4', '1'); localStorage.setItem('wg-text-v5', '1');
WG.saveState();

// Fill the chapter picker on the reading page
const oldPoem = WG.renderPoemView;
WG.renderPoemView = function () {
  oldPoem.apply(this, arguments);
  const bar = document.getElementById('poem-chapter-pills'), cur = WG.getActiveProfile().readingChapterId;
  bar.innerHTML = '';
  WG.LESSONS.filter(l => l.id !== 'all').forEach(l => {
    const b = document.createElement('button');
    b.className = 'reading-chapter-choice urdu-text';
    b.type = 'button';
    if (l.id === cur) b.setAttribute('aria-current', 'true');
    b.lang = 'ur';
    b.dir = 'rtl';
    b.textContent = l.urduTitle;
    b.onclick = () => window.selectReadingChapter(l.id);
    bar.appendChild(b);
  });
};

// Chapter artwork above the reader
const banner = document.createElement('figure');
banner.className = 'ch-banner';
document.getElementById('view-poem')?.prepend(banner);
const plainPoem = WG.renderPoemView;
WG.renderPoemView = function () {
  plainPoem.apply(this, arguments);
  const id = WG.getActiveProfile().readingChapterId, l = WG.LESSONS.find(x => x.id === id);
  if (l) banner.innerHTML = `<img src="img/ch${id}.webp" alt="">`;
};
