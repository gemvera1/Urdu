// Pictures for growth stages, badges, empty states and celebrations
(function () {
const pic = (src, cls) => `<img class="${cls}" src="${src}" alt="">`;
// Word growth: seed, sprout, young tree, fruit tree
[`img/stage0.webp`, `img/stage1.webp`, `img/stage2.webp`, `img/stage3.webp`].forEach((src, i) => { WG.STAGE_META[i].emoji = pic(src, 'stage-ic'); });
// Badges
const medals = { 'first-seed': `img/b1.webp`, 'ten-words': `img/b2.webp`, 'five-blooms': `img/b3.webp`, 'streak-10': `img/b4.webp`, century: `img/b5.webp` };
const shelf = WG.renderBadgesShelf;
WG.renderBadgesShelf = function () {
  shelf.apply(this, arguments);
  const have = WG.getActiveProfile().badges || [];
  [...(document.getElementById('badges-shelf')?.children || [])].forEach((card, i) => {
    const b = WG.BADGES[i];
    if (b) card.firstElementChild.innerHTML = pic(have.includes(b.id) ? medals[b.id] || `img/b5.webp` : `img/block.webp`, 'medal-ic');
  });
};
// Nothing difficult: celebrate it
const difficult = WG.renderDifficultView;
WG.renderDifficultView = function () {
  difficult.apply(this, arguments);
  const grid = document.getElementById('difficult-words-grid');
  if (!WG.getActiveProfile().words.some(w => w.difficult || (w.missedCount || 0) >= 2)) grid.firstElementChild?.insertAdjacentHTML('afterbegin', pic(`img/proud.webp`, 'art-mid'));
};
// Lantern friend during lessons, treasure chest when finished
new MutationObserver(() => {
  const lesson = document.querySelector('#practice-card [data-lesson]');
  if (lesson && !lesson.dataset.art) {
    lesson.dataset.art = 1;
    const text = lesson.firstElementChild.textContent;
    const src = /complete|done/i.test(text) ? `img/chest.webp` : /Reading/.test(text) ? `img/reading.webp` : /Hard/.test(text) ? `img/thinking.webp` : `img/happy.webp`;
    lesson.insertAdjacentHTML('afterbegin', pic(src, 'art-mid'));
  }
  const end = document.getElementById('session-complete');
  if (end && !end.querySelector('.art-mid')) end.insertAdjacentHTML('afterbegin', pic(`img/party.webp`, 'art-mid'));
}).observe(document.getElementById('view-learn'), { childList: true, subtree: true });
})();
