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
<<<<<<< HEAD
=======
// Plant friend during lessons, treasure chest when finished
new MutationObserver(() => {
  const lesson = document.querySelector('#practice-card [data-lesson]');
  if (lesson && !lesson.dataset.art) {
    lesson.dataset.art = 1;
    // the talking plant friend (lantern.js) is the mascot here; only the finish chest is added
    if (/complete|done/i.test(lesson.textContent)) lesson.insertAdjacentHTML('afterbegin', pic(`img/chest.webp`, 'art-mid'));
  }
  const end = document.getElementById('session-complete');
  if (end && !end.querySelector('.art-mid')) end.insertAdjacentHTML('afterbegin', pic(`img/party.webp`, 'art-mid'));
}).observe(document.getElementById('view-learn'), { childList: true, subtree: true });
>>>>>>> 987c62e78879cf26a477c8a50cd1a482499157df
})();
