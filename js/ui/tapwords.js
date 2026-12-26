// A word tapped while reading goes into the Difficult list
(function () {
const hear = WG.speakPoemWord;
WG.speakPoemWord = function (raw) {
  const started = hear.apply(this, arguments);
  const target = String(raw).replace(/[۔،؟!:؛"'“”‘’()…,.\-]/g, '').trim();
  const key = WG.normalizeTargetKey(target);
  if (!key || !/\p{Script=Arabic}/u.test(key)) return started;
  const p = WG.getActiveProfile();
  let w = p.words.find(x => WG.normalizeTargetKey(x.target) === key);
  WG.studyWord(w || { target }, 'assisted');
  if (w && w.difficult) return started;
  if (!w) {
    w = { id: 'custom-tap-' + Date.now(), lessonId: String(p.readingChapterId), target, translit: '', meaning: '', freq: 2, pic: '👆', mem: '', lang: 'ur-PK', stage: 0, streak: 0, missedCount: 0, wrongHistory: [], nextReview: Date.now(), createdAt: Date.now() };
    p.words.push(w);
  }
  w.difficult = true;
  WG.saveState();
  WG.updateHeaderStats();
  if (started) WG.showToast('Saved to words to revisit: ' + target, 'info');
  return started;
};
const draw = WG.renderDifficultView;
WG.renderDifficultView = function () {
  draw.apply(this, arguments);
  const p = WG.getActiveProfile();
  const list = p.words.filter(w => (w.missedCount || 0) >= 2 || w.difficult === true);
  [...document.getElementById('difficult-words-grid').children].forEach((card, i) => {
    const w = list[i];
    if (!w) return;
    if (!w.meaning) {
      const input = document.createElement('input');
      input.placeholder = 'Parent: type the meaning';
      input.className = 'border-2 border-cream-200 rounded-lg px-2 py-1 text-sm';
      input.onchange = () => { w.meaning = input.value.trim(); WG.saveState(); WG.renderDifficultView(); };
      card.appendChild(input);
    }
    const done = document.createElement('button');
    done.textContent = '✅ I know it now';
    done.className = 'px-3 py-1.5 rounded-lg bg-garden-50 border border-garden-200 text-garden-700 text-xs font-bold self-start';
    done.onclick = () => { w.difficult = false; w.missedCount = 0; WG.saveState(); WG.updateHeaderStats(); WG.renderDifficultView(); };
    card.appendChild(done);
  });
};
})();
