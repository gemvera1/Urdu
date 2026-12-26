window.WG = window.WG || {};
WG.session = null;

function buildQueue(mode) {
    const words = WG.getFilteredWords().filter(WG.quizHasMeaning);
    let pool = [];
    if (mode === 'plant') {
        pool = words.filter(w => (w.stage || 0) === 0);
        if (pool.length === 0) pool = words.slice(0, 6);
    } else if (mode === 'water') {
        pool = words.filter(w => WG.isDue(w));
        if (pool.length === 0) pool = words.filter(w => (w.stage || 0) > 0);
        if (pool.length === 0) pool = words.slice(0, 6);
    } else {
        const fresh = words.filter(w => (w.stage || 0) === 0).slice(0, 3);
        const review = words.filter(w => (w.stage || 0) > 0)
            .sort((a, b) => (a.nextReview || 0) - (b.nextReview || 0)).slice(0, 3);
        pool = [...fresh, ...review];
        if (pool.length === 0) pool = words.slice(0, 6);
    }
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.map(w => ({ word: w, type: 'choice' }));
}

window.startSession = function (mode) {
    const queue = buildQueue(mode);
    if (!queue.length) {
        WG.showToast('No words available to practice yet — add some first!', 'warn');
        return;
    }
    WG.session = {
        mode, queue, index: 0, correct: 0,
        total: queue.length, pointsEarned: 0,
        answered: false, startedAt: Date.now()
    };
    window.switchTab('learn');
    document.getElementById('session-lobby').classList.add('hidden');
    document.getElementById('session-complete').classList.add('hidden');
    document.getElementById('session-arena').classList.remove('hidden');
    WG.beginStudy(mode);
    renderCurrentQuestion();
};

window.startDifficultSession = function () {
    const prof = WG.getActiveProfile();
    const difficult = (prof.words || []).filter(w => WG.quizHasMeaning(w) && ((w.missedCount || 0) >= 2 || w.difficult === true));
    if (!difficult.length) {
        WG.showToast('No words to revisit yet.', 'info');
        return;
    }
    WG.session = {
        mode: 'difficult',
        queue: difficult.map(w => ({ word: w, type: 'choice' })),
        index: 0, correct: 0, total: difficult.length,
        pointsEarned: 0, answered: false, startedAt: Date.now()
    };
    window.switchTab('learn');
    document.getElementById('session-lobby').classList.add('hidden');
    document.getElementById('session-complete').classList.add('hidden');
    document.getElementById('session-arena').classList.remove('hidden');
    WG.beginStudy('difficult');
    renderCurrentQuestion();
};

window.exitSession = function () {
    WG.endStudy();
    WG.stopPlayback();
    WG.session = null;
    document.getElementById('session-arena').classList.add('hidden');
    document.getElementById('session-complete').classList.add('hidden');
    document.getElementById('session-lobby').classList.remove('hidden');
};

function renderCurrentQuestion() {
    const s = WG.session;
    if (!s) return;
    const item = s.queue[s.index];
    const word = item.word;
    const card = document.getElementById('practice-card');
    if (!card) return;

    const position = s.index + 1;
    const bar = document.getElementById('session-progress-bar');
    const counter = document.getElementById('session-counter');
    const label = `Question ${position} of ${s.total}`;
    bar.hidden = false;
    bar.value = position / s.total * 100;
    bar.setAttribute('aria-label', 'Question progress');
    bar.setAttribute('aria-valuetext', label);
    counter.textContent = label;

    s.answered = false;

    const prof = WG.getActiveProfile();
    const key = WG.normalizeTargetKey(word.target);
    const lines = prof.chapterReadings?.[word.lessonId] || WG.DEFAULT_CHAPTER_READINGS[word.lessonId] || [];
    const line = lines.find(entry => entry.urdu.split(/\s+/).some(token => WG.normalizeTargetKey(token) === key));
    WG.renderWordQuiz(card, {
        word,
        pool: prof.words,
        hear: window.hearPracticeWord,
        coach: line ? () => WG.speakUrdu(line.urdu, line.translit || '') : null,
        answer: handleChoice,
        advance: window.nextQuestion
    });

    clearTimeout(WG.practiceAudioTimer);
    const cardIndex = s.index;
    WG.practiceAudioTimer = setTimeout(() => {
        if (!WG.appState.muted && WG.session === s && s.index === cardIndex && !s.answered) {
            hearPracticeWord();
        }
    }, 350);
}

function fireConfetti() {
    if (!window.confetti) return;
    try {
        window.confetti({
            particleCount: 45,
            spread: 55,
            startVelocity: 25,
            gravity: 1.1,
            ticks: 80,
            origin: { y: 0.6 },
            disableForReducedMotion: true
        });
    } catch (e) {}
}

window.hearPracticeWord = function () {
    clearTimeout(WG.practiceAudioTimer);
    const s = WG.session;
    if (!s) return;
    const word = s.queue[s.index].word;
    if (!word) return;
    WG.speakUrdu(word.target);
};

function handleChoice(isCorrect, choiceText) {
    const s = WG.session;
    if (!s || s.answered) return;
    s.answered = true;

    const item = s.queue[s.index];
    const word = item.word;
    const prof = WG.getActiveProfile();

    WG.track?.(word, isCorrect ? 'right' : 'wrong');
    WG.react?.(isCorrect);
    if (isCorrect) {
        s.correct++;
        const gain = Math.max(5, Math.round(10 + (word.freq || 1)));
        s.pointsEarned += gain;
        prof.points = (prof.points || 0) + gain;
        prof.streak = (prof.streak || 0) + 1;

        // Grow only a new seed or a thirsty word; anything else is extra practice
        const grew = !(word.stage > 0) || WG.isDue(word);
        if (grew) {
            word.stage = Math.min(3, (word.stage || 0) + 1);
            word.nextReview = WG.nextDue(word.stage);
        }
        word.streak = (word.streak || 0) + 1;
        word.missedCount = 0; // mastered again — remove from Difficult
        word.difficult = false;

        WG.playTone('good');
        if (grew) fireConfetti();
    } else {
        prof.streak = 0;
        word.missedCount = (word.missedCount || 0) + 1;
        word.wrongHistory = Array.isArray(word.wrongHistory) ? word.wrongHistory : [];
        word.wrongHistory.push({ at: Date.now(), chose: choiceText, correct: word.meaning });
        word.streak = 0;
        if ((word.stage || 0) > 0) word.stage = Math.max(0, word.stage - 1);
        // A missed word can grow back on another day, not minutes later
        word.nextReview = WG.nextDue(1);
        if (word.missedCount >= 2) word.difficult = true;

        // Re-queue this word at the end of the current session if not already queued
        const alreadyQueued = s.queue.slice(s.index + 1).some(q => q.word.id === word.id);
        if (!alreadyQueued && !s.queue[s.index].retry) {
            s.queue.push({ word, type: 'choice', retry: true });
            s.total = s.queue.length;
        }
    }
    if (WG.appState.activeProfile === 'son') window.recordMissionProgress?.('urdu', WG.STORAGE_KEY, WG.appState);
    WG.saveState();
    WG.updateHeaderStats();
}

window.nextQuestion = function () {
    const s = WG.session;
    if (!s?.answered) return;
    s.index++;
    if (s.index >= s.total) finishSession();
    else renderCurrentQuestion();
};

function finishSession() {
    const s = WG.session;
    const accuracy = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
    WG.endStudy(true);

    document.getElementById('session-arena').classList.add('hidden');
    document.getElementById('session-complete').classList.remove('hidden');

    const ptsEl = document.getElementById('complete-points');
    const accEl = document.getElementById('complete-accuracy');
    if (ptsEl) ptsEl.textContent = '+' + s.pointsEarned;
    if (accEl) accEl.textContent = accuracy + '%';

    WG.saveState();
    WG.updateHeaderStats();

    WG.celebrate?.('⭐ Level complete!');
    WG.session = null;
}
