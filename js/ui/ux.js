// Small layout helpers for phones and tablets
(function () {
const header = document.querySelector('header'), picker = header.querySelector('.theme-pick');
const sound = [...header.querySelectorAll('button')].find(b => /🔊|🔇/.test(b.textContent));
if (picker && sound) sound.after(picker);

const grid = document.getElementById('garden-grid');
const more = document.createElement('button');
more.className = 'more-words';
grid.after(more);
const label = () => {
  const n = grid.querySelectorAll(':scope > div:not(.col-span-full)').length;
  more.hidden = n <= (matchMedia('(max-width: 639px)').matches ? 12 : 24);
  more.textContent = grid.classList.contains('all') ? 'Show fewer words' : `Show all ${n} words`;
};
more.onclick = () => { grid.classList.toggle('all'); label(); if (!grid.classList.contains('all')) grid.scrollIntoView(); };
new MutationObserver(label).observe(grid, { childList: true });
addEventListener('resize', label);
label();
})();
