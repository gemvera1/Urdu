// Session detail for the parent report, stored with the learner's existing progress.
(function () {
const HISTORY_LIMIT = 60;
let active;

function current() {
  if (!active || active.profile !== WG.appState.activeProfile) return;
  return WG.getActiveProfile().studySessions?.[active.id];
}

WG.endStudy = function (completed = false) {
  const session = current();
  active = undefined;
  if (!session) return;
  session.endedAt = Date.now();
  if (completed) session.completed = true;
  WG.saveState();
};

WG.beginStudy = function (kind) {
  WG.endStudy();
  const profile = WG.getActiveProfile();
  const sessions = profile.studySessions ||= {};
  const startedAt = Date.now();
  const id = globalThis.crypto.randomUUID?.() || `${startedAt}-${Math.random().toString(36).slice(2)}`;
  sessions[id] = { kind, startedAt, lastAt: startedAt, readingSec: 0, practiceSec: 0, words: {}, chapters: {} };
  active = { id, profile: WG.appState.activeProfile };
  Object.keys(sessions).sort((a, b) => sessions[b].startedAt - sessions[a].startedAt)
    .slice(HISTORY_LIMIT).forEach(key => delete sessions[key]);
};

WG.studySecond = function (activity) {
  const session = current();
  if (!session) return;
  session[activity === 'reading' ? 'readingSec' : 'practiceSec']++;
  session.lastAt = Date.now();
};

WG.studyChapter = function (id, outcome) {
  const session = current();
  if (!session || !WG.LESSONS.some(lesson => lesson.id !== 'all' && lesson.id === String(id))) return;
  const chapter = session.chapters[id] ||= {};
  chapter[outcome || 'opened'] = true;
  session.lastAt = Date.now();
};

WG.studyWord = function (word, outcome, recalled) {
  const session = current();
  if (!session || !word?.target) return;
  const key = WG.normalizeTargetKey(word.target);
  if (!key) return;
  if (outcome === 'right' || outcome === 'wrong') session[outcome] = (session[outcome] || 0) + 1;
  // Bound the word list for unusually long sessions and keep cloud records compact.
  const recordKey = 'w:' + key;
  let record = session.words[recordKey];
  if (!record && Object.keys(session.words).length < 60) {
    record = session.words[recordKey] = { target: word.target.slice(0, 96) };
    if (word.meaning) record.meaning = String(word.meaning).slice(0, 100);
  }
  if (!record) session.wordListLimited = true;
  if (record && outcome) {
    if (outcome === 'right' || outcome === 'wrong') record[outcome] = (record[outcome] || 0) + 1;
    else record[outcome] = true;
    if (recalled) record.recalled = true;
  }
  if (word.lessonId && outcome !== 'assisted') WG.studyChapter(word.lessonId, 'practised');
  session.lastAt = Date.now();
};

document.addEventListener('visibilitychange', () => {
  if (document.hidden && current()) WG.saveState();
});
window.addEventListener('pagehide', event => {
  if (event.persisted) {
    if (current()) WG.saveState();
  } else WG.endStudy();
});
})();
