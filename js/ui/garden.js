window.WG = window.WG || {};
WG.gardenFilter = 'all';

window.setGardenFilter = function (filter) {
    WG.gardenFilter = filter;
    document.querySelectorAll('.gfilter-btn').forEach(btn => {
        const active = btn.dataset.gfilter === filter;
        btn.className = active
            ? 'gfilter-btn px-3 py-1.5 rounded-xl text-xs font-display font-bold bg-slate-800 text-white'
            : 'gfilter-btn px-3 py-1.5 rounded-xl text-xs font-display font-bold bg-white text-slate-600 border border-cream-200';
    });
    WG.renderGardenGrid();
};

WG.renderGardenView = function () {
    const words = WG.getFilteredWords();
    const prof = WG.getActiveProfile();
    const seeds = words.filter(w => (w.stage || 0) === 0).length;
    const sprouts = words.filter(w => (w.stage || 0) === 1).length;
    const buds = words.filter(w => (w.stage || 0) === 2).length;
    const blooms = words.filter(w => (w.stage || 0) >= 3).length;
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('stat-seeds', seeds);
    setText('stat-sprouts', sprouts);
    setText('stat-buds', buds);
    setText('stat-blooms', blooms);
    const dueToWater = words.filter(w => WG.isDue(w)).length;
    setText('count-seeds-btn', seeds);
    setText('count-water-btn', dueToWater);
    setText('garden-showing-count', words.length);
    const total = words.length || 1;
    const routeScore = words.reduce((sum, w) => sum + Math.min(3, w.stage || 0), 0);
    const pct = Math.round((routeScore / (total * 3)) * 100);
    const pctEl = document.getElementById('garden-route-pct');
    const barEl = document.getElementById('garden-route-bar');
    const labelEl = document.getElementById('garden-route-label');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (labelEl) {
        let stageLabel = 'Just getting started';
        if (pct >= 100) stageLabel = 'Full garden in bloom! 🌻';
        else if (pct >= 60) stageLabel = 'Budding beautifully 🌷';
        else if (pct >= 25) stageLabel = 'Sprouting up 🌱';
        labelEl.textContent = `${stageLabel} — ${routeScore} of ${total * 3} growth points earned.`;
    }
    WG.renderBadgesShelf();
    WG.renderGardenGrid();
};

// Badges are counted over ALL words and saved, so they are never lost
WG.BADGES = [
    { id: 'first-seed', icon: '🌰', name: 'First Seed', desc: 'Plant your first word', goal: 1, count: (w) => w.filter(x => (x.stage || 0) >= 1).length },
    { id: 'ten-words', icon: '🌱', name: 'Ten Sprouts', desc: 'Reach 10 sprouted words', goal: 10, count: (w) => w.filter(x => (x.stage || 0) >= 1).length },
    { id: 'five-blooms', icon: '🌷', name: 'Five Buds', desc: 'Grow 5 full buds', goal: 5, count: (w) => w.filter(x => (x.stage || 0) >= 2).length },
    { id: 'streak-10', icon: '🔥', name: 'Streak of 10', desc: '10 correct answers in a row', goal: 10, count: (w, p) => p.streak || 0 },
    { id: 'century', icon: '💯', name: '100 Points', desc: 'Earn 100 garden points', goal: 100, count: (w, p) => p.points || 0 }
];

WG.checkBadges = function () {
    const prof = WG.getActiveProfile();
    // First run on existing progress: keep what is already earned, without a party
    const first = !Array.isArray(prof.badges);
    if (first) prof.badges = [];
    const fresh = WG.BADGES.filter(b => !prof.badges.includes(b.id) && b.count(prof.words || [], prof) >= b.goal);
    if (!first && !fresh.length) return;
    fresh.forEach(b => prof.badges.push(b.id));
    WG.saveState();
    if (first || !fresh.length) return;
    const mascot = document.querySelector('#view-learn:not(.hidden) #session-arena:not(.hidden) .quiz-mascot');
    if (mascot) {
        const badge = document.createElement('span');
        badge.className = 'quiz-badge';
        badge.setAttribute('role', 'status');
        badge.setAttribute('aria-label', 'Badge earned: ' + fresh.map(b => b.name).join(', '));
        badge.title = fresh.map(b => b.name).join(', ');
        badge.textContent = '🏅';
        mascot.querySelector('.quiz-badge')?.remove();
        mascot.append(badge);
        return;
    }
    WG.showToast('New badge: ' + fresh.map(b => b.icon + ' ' + b.name).join(', '), 'success');
    const last = WG.BADGES.indexOf(fresh[fresh.length - 1]) + 1;
    WG.celebrate?.('🏅 New badge!', fresh.map(b => b.name).join(', '), `img/badge-${last}.webp`);
};

WG.renderBadgesShelf = function () {
    const shelf = document.getElementById('badges-shelf');
    if (!shelf) return;
    WG.checkBadges();
    const prof = WG.getActiveProfile();
    const has = b => prof.badges.includes(b.id);
    const have = b => Math.min(b.goal, b.count(prof.words || [], prof));
    const next = WG.BADGES.filter(b => !has(b)).sort((a, b) => have(b) / b.goal - have(a) / a.goal)[0];
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('badges-earned-count', WG.BADGES.filter(has).length);
    setText('badges-total-count', WG.BADGES.length);
    shelf.innerHTML = WG.BADGES.map(b => `
        <div class="rounded-2xl p-3 border-2 ${has(b) ? 'bg-sunny-100 border-sunny-400' : b === next ? 'bg-white border-garden-500' : 'bg-cream-50 border-cream-200 opacity-60'} flex items-center gap-2.5">
            <div class="text-2xl">${has(b) ? b.icon : '🔒'}</div>
            <div class="min-w-0">
                <div class="font-display font-extrabold text-xs text-slate-800 truncate">${b.name}</div>
                <div class="text-[11px] text-slate-500 leading-tight">${b.desc}</div>
                ${b === next ? `<div class="text-[11px] font-extrabold text-garden-700">Next: ${have(b)} of ${b.goal}</div>` : ''}
            </div>
        </div>
    `).join('');
};

WG.renderGardenGrid = function () {
    const grid = document.getElementById('garden-grid');
    if (!grid) return;
    let words = WG.getFilteredWords();
    const filter = WG.gardenFilter;
    if (filter === 'seed') words = words.filter(w => (w.stage || 0) === 0);
    else if (filter === 'water') words = words.filter(w => WG.isDue(w));
    else if (filter === 'bloom') words = words.filter(w => (w.stage || 0) >= 3);
    const showingEl = document.getElementById('garden-showing-count');
    if (showingEl) showingEl.textContent = words.length;
    if (words.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl p-8 border-2 border-cream-200 text-center text-slate-500 font-display font-bold">🌱 Nothing here yet — try another filter or plant new seeds!</div>`;
        return;
    }
    grid.innerHTML = words.map(w => {
        const stage = Math.min(3, w.stage || 0);
        const meta = WG.STAGE_META[stage];
        const due = WG.isDue(w);
        const reviewText = WG.formatNextReview(w);
        return `
        <div class="bg-white rounded-2xl p-4 border-2 border-cream-200 shadow-sm hover:shadow-card transition-all flex flex-col gap-3 cursor-pointer"
             onclick="WG.speakWordWithMeaning('${escapeForAttr(w.target)}', '${escapeForAttr(w.translit || '')}', '${escapeForAttr(w.meaning)}')"
             title="Click to hear the word and its meaning">
            <div class="flex items-start justify-between gap-2">
                ${WG.picHTML(w, 'small')}
                <div class="flex flex-col items-end gap-1">
                    <span class="px-2 py-0.5 rounded-full border text-[10px] font-display font-extrabold ${meta.badgeClass}">${meta.emoji} ${meta.name}</span>
                    ${due ? '<span class="px-2 py-0.5 rounded-full bg-skybrand-100 text-skybrand-600 text-[10px] font-extrabold">💧 Thirsty</span>' : ''}
                </div>
            </div>
            <div>
                <div class="urdu-text text-2xl text-slate-800 leading-snug">${w.target}</div>
                <div class="text-sm font-semibold text-slate-600 mt-1">${w.meaning}</div>
                <div class="text-xs italic text-slate-400">${w.translit || ''}</div>
            </div>
            ${w.mem ? `<div class="text-[11px] text-slate-500 bg-cream-50 rounded-lg px-2.5 py-1.5 border border-cream-200">💡 ${w.mem}</div>` : ''}
            <div class="flex items-center justify-between gap-2 mt-auto pt-1">
                <span class="text-[10px] font-bold text-slate-400">${reviewText}</span>
                <button onclick="event.stopPropagation(); WG.speakWordWithMeaning('${escapeForAttr(w.target)}', '${escapeForAttr(w.translit || '')}', '${escapeForAttr(w.meaning)}')"
                        class="px-2.5 py-1 rounded-lg bg-cream-100 hover:bg-cream-200 text-slate-600 text-xs font-bold" title="Hear word + meaning">🔊</button>
            </div>
        </div>`;
    }).join('');
};

WG.renderDifficultView = function () {
    const grid = document.getElementById('difficult-words-grid');
    if (!grid) return;
    const prof = WG.getActiveProfile();
    const difficult = (prof.words || []).filter(w => (w.missedCount || 0) >= 2 || w.difficult === true);
    if (difficult.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl p-8 border-2 border-cream-200 text-center text-slate-500 font-display font-bold">🌟 No difficult words yet — keep practicing and any tricky ones will appear here!</div>`;
        return;
    }
    grid.innerHTML = difficult.map(w => `
        <div class="bg-white rounded-2xl p-4 border-2 border-rose-200 shadow-sm flex flex-col gap-2">
            <div class="flex items-start justify-between">
                <div class="text-3xl">${w.pic || '📖'}</div>
                <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-600 text-[10px] font-extrabold">${w.missedCount || 0}x missed</span>
            </div>
            <div class="urdu-text text-2xl text-slate-800">${w.target}</div>
            <div class="text-sm font-semibold text-slate-600">${w.meaning}</div>
            <div class="text-xs italic text-slate-400">${w.translit || ''}</div>
            <button onclick="WG.speakUrdu('${escapeForAttr(w.target)}', '${escapeForAttr(w.translit || '')}')"
                    class="mt-1 px-3 py-1.5 rounded-lg bg-cream-100 hover:bg-cream-200 text-slate-600 text-xs font-bold self-start">🔊 Listen</button>
        </div>
    `).join('');
};

function escapeForAttr(str) {
    return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
}
window.escapeForAttr = escapeForAttr;