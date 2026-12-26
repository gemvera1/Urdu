(function () {
    WG.loadState();

    // Ensure reading chapter is valid (fixes stuck-on-chapter-1 bug from old localStorage)
    ['son', 'parent'].forEach(k => {
        const p = WG.appState.profiles[k];
        if (!p) return;
        if (!p.readingChapterId || !WG.LESSONS.some(l => l.id !== 'all' && l.id === String(p.readingChapterId))) {
            p.readingChapterId = '1';
        }
    });
    WG.saveState();

    const icon = document.getElementById('mute-icon');
    if (icon) icon.textContent = WG.appState.muted ? '🔇' : '🔊';
    document.getElementById('mute-toggle')?.setAttribute('aria-pressed', String(WG.appState.muted));

    WG.renderProfileSwitcherUI();
    WG.renderFreqToggleUI();
    WG.renderLessonPills();
    WG.updateLessonContextLabels();
    WG.updateHeaderStats();

    window.switchTab('garden');

    if (!('speechSynthesis' in window)) {
        console.warn('WordGarden: speechSynthesis not available — pronunciation will be silent.');
    }
})();