// Pictures for growth stages, badges, empty states and celebrations
(function () {
const pic = (src, cls) => `<img class="${cls}" src="${src}" alt="">`;
// Word growth: seed, sprout, young tree, fruit tree
[`img/stage0.webp`, `img/stage1.webp`, `img/stage2.webp`, `img/stage3.webp`].forEach((src, i) => { WG.STAGE_META[i].emoji = pic(src, 'stage-ic'); });
// Badges
const shelf = WG.renderBadgesShelf;
WG.renderBadgesShelf = function () {
  shelf.apply(this, arguments);
  const have = WG.getActiveProfile().badges || [];
  [...(document.getElementById('badges-shelf')?.children || [])].forEach((card, i) => {
    const b = WG.BADGES[i];
    if (!b) return;
    card.classList.add('badge-card');
    card.firstElementChild.innerHTML = pic(have.includes(b.id) ? `img/badge-${i + 1}.webp` : `img/block.webp`, 'medal-ic');
  });
};
// Nothing difficult: celebrate it
const difficult = WG.renderDifficultView;
WG.renderDifficultView = function () {
  difficult.apply(this, arguments);
  const grid = document.getElementById('difficult-words-grid');
  if (!WG.getActiveProfile().words.some(w => w.difficult || (w.missedCount || 0) >= 2)) grid.firstElementChild?.insertAdjacentHTML('afterbegin', pic(`img/proud.webp`, 'art-mid'));
};
})();
