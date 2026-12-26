window.WG = window.WG || {};

WG.refreshVoices = function () {
    try {
        return window.speechSynthesis?.getVoices() || [];
    } catch {
        return [];
    }
};

WG.cleanUrduForSpeech = function (text) {
    return String(text || '').normalize('NFC')
        .replace(/ﷺ/g, ' صلی اللہ علیہ وسلم ')
        .replace(/ؓ/g, ' رضی اللہ عنہ ')
        .replace(/ؑ/g, ' علیہ السلام ')
        .replace(/ﷲ/g, 'اللہ')
        .replace(/[/]/g, '، ')
        .replace(/\s+/g, ' ').trim();
};

// Reuse the media element across chapter lines after the initial tap.
let urduPlayer;

WG.urduAudioKey = function (text) {
    return WG.cleanUrduForSpeech(text).replace(/^[\p{P}]+|[\p{P}]+$/gu, '').trim();
};

WG.stopPlayback = function () {
    WG.playback = null;
    if (urduPlayer) {
        urduPlayer.onended = null;
        urduPlayer.onerror = null;
        urduPlayer.pause();
    }
    window.speechSynthesis?.cancel();
};

WG.startQueuedPlayback = function (lines, options = {}) {
    WG.stopPlayback();
    if (!lines?.length) return false;

    const fail = message => {
        options.onError?.(message);
        WG.showToast(message, 'warn');
        return false;
    };
    if (WG.appState.muted) return fail('Sound is muted. Tap the speaker to unmute.');

    const synth = window.speechSynthesis;
    const voices = WG.refreshVoices().filter(v => /^ur(?:[-_]|$)/i.test(v.lang));
    const voice = voices.find(v => /^ur[-_]PK$/i.test(v.lang)) || voices[0];
    const playback = { index: 0, paused: false };
    WG.playback = playback;

    function next() {
        if (WG.playback !== playback || playback.paused) return;

        const line = lines[playback.index];
        if (!line) {
            WG.playback = null;
            options.onEnd?.();
            return;
        }

        const text = line.lang ? line.urdu : WG.cleanUrduForSpeech(line.urdu);
        const key = WG.urduAudioKey(text);
        const poemKey = key.replace(/[،,]/g, '').replace(/\s+/g, ' ').replace(/مِیت/g, 'میت');
        const exact = WG.urduRecordings?.[key];
        const poemClip = WG.urduRecordings?.[poemKey];
        const clip = line.lang ? null : exact || (poemClip?.startsWith('audio/poem-') ? poemClip : null);
        if (clip && typeof Audio === 'function') {
            const player = urduPlayer ||= new Audio();
            playback.media = player;
            const index = playback.index;
            const isCurrentClip = () => WG.playback === playback && playback.index === index;
            const failed = () => {
                if (!isCurrentClip()) return;
                WG.stopPlayback();
                fail('The Urdu recording could not play. Tap to try again.');
            };
            player.onended = () => {
                if (!isCurrentClip()) return;
                playback.index++;
                next();
            };
            player.onerror = failed;
            player.src = clip;
            options.onLine?.(playback.index, line);
            playback.playMedia = () => player.play()?.catch(failed);
            playback.playMedia();
            return;
        }

        playback.media = null;
        const selectedVoice = line.lang ? line.voice : voice;
        if (!synth || !selectedVoice) {
            WG.stopPlayback();
            fail('Urdu audio is unavailable for this text.');
            return;
        }
        try {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = selectedVoice.lang;
            utterance.voice = selectedVoice;
            utterance.rate = line.rate || 0.82;
            utterance.onend = () => {
                if (WG.playback !== playback || playback.utterance !== utterance) return;
                playback.index++;
                next();
            };
            utterance.onerror = () => {
                if (WG.playback !== playback || playback.utterance !== utterance) return;
                WG.stopPlayback();
                fail('Audio could not play. Tap to try again.');
            };

            options.onLine?.(playback.index, line);
            // Start directly within the tap handler so Safari can accept it.
            if (synth.paused) synth.resume();
            playback.utterance = utterance;
            synth.speak(utterance);
        } catch {
            WG.stopPlayback();
            fail('Audio could not play. Tap to try again.');
        }
    }

    playback.next = next;
    next();
    return WG.playback === playback;
};

WG.speakUrdu = function (text, _roman, options) {
    const urdu = WG.cleanUrduForSpeech(text);
    if (!/[\p{Script=Arabic}]/u.test(urdu)) return false;
    return WG.startQueuedPlayback([{ urdu, rate: 0.75 }], options);
};

WG.speakWordWithMeaning = function (text, _roman, meaning) {
    const gloss = String(meaning || '').trim();
    const lines = [{ urdu: text, rate: 0.75 }];
    const voices = WG.refreshVoices();
    const english = voices.find(v => /^en[-_]US$/i.test(v.lang))
        || voices.find(v => /^en(?:[-_]|$)/i.test(v.lang));
    if (gloss && english) {
        lines.push({ urdu: gloss, lang: english.lang, voice: english, rate: 0.95 });
    }
    return WG.startQueuedPlayback(lines);
};

WG.pausePlayback = function () {
    if (!WG.playback || WG.playback.paused) return;
    WG.playback.paused = true;
    if (WG.playback.media) WG.playback.media.pause();
    else window.speechSynthesis.pause();
};

WG.resumePlayback = function () {
    const playback = WG.playback;
    if (!playback?.paused) return;
    playback.paused = false;
    if (playback.media && !playback.media.ended) playback.playMedia();
    else if (window.speechSynthesis?.speaking) window.speechSynthesis.resume();
    else playback.next();
};

WG.isPlaybackActive = function () {
    return Boolean(WG.playback && !WG.playback.paused);
};
