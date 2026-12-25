// Keeps progress in the signed-in claude.ai account, so PC and phone match
(function () {
WG.packProgress = () => pack();
WG.unpackProgress = d => unpack(d);
const own = !!(WG.FIREBASE && WG.FIREBASE.apiKey);
const online = !own && !!(window.claude && window.claude.use);
let status = own ? '☁️ Connecting…' : online ? '☁️ Connecting…' : '📱 This copy saves on this device only. It has no sign-in.';
WG.showSyncStatus = t => show(t);
const badge = document.createElement('button');
badge.type = 'button'; badge.className = 'account-btn';
document.querySelector('header').appendChild(badge);
const panel = document.createElement('div');
panel.className = 'sheet hidden';
document.body.appendChild(panel);
const show = t => {
  status = t;
  badge.textContent = '👤 Account ' + (t.startsWith('☁️ Saved') ? '✅' : '');
  const line = panel.querySelector('[data-status]');
  if (line) line.textContent = t;
};
show(status);
badge.onclick = () => {
  panel.innerHTML = `<div class="sheet-box"><b>👤 Account</b><p data-status></p>
    <p>${own ? 'Sign in with the same username on every device.' : online ? 'Your claude.ai sign-in is the login. Use the same account on the PC and the phone.' : 'Sign-in is not set up yet.'}</p>
    ${own ? '<button data-a="out">🚪 Sign out</button>' : ''}
    <p><b>Move progress by hand</b></p><textarea rows="4" placeholder="Progress code" aria-label="Progress code"></textarea>
    <button data-a="copy">📤 Copy this device’s progress</button><button data-a="load">📥 Load the pasted code</button><button data-a="close">Close</button></div>`;
  panel.classList.remove('hidden');
  show(status);
  const box = panel.querySelector('textarea');
  panel.querySelector('[data-a=copy]').onclick = () => {
    box.value = pack(); box.select();
    const done = () => show('Copied. Paste it on the other device.');
    if (navigator.clipboard) navigator.clipboard.writeText(box.value).then(done, () => show('Select all the text and copy it.'));
    else show('Select all the text and copy it.');
  };
  panel.querySelector('[data-a=load]').onclick = () => {
    try {
      unpack(box.value.trim()); WG.saveState();
      WG.renderLessonPills(); WG.updateHeaderStats(); WG.renderGardenView();
      show('Progress loaded ✔');
    } catch (e) { show('That code is not complete. Copy it again.'); }
  };
  const out = panel.querySelector('[data-a=out]');
  if (out) out.onclick = () => WG.signOut && WG.signOut();
  panel.querySelector('[data-a=close]').onclick = () => panel.classList.add('hidden');
};
const KEEP = ['points', 'streak', 'badges', 'day', 'daily', 'history', 'lessonDone', 'dailyMin', 'selectedLesson', 'readingChapterId', 'lastActive'];
const WORD = ['stage', 'streak', 'missedCount', 'difficult', 'nextReview', 'wrongHistory'];
const key = w => WG.normalizeTargetKey(w.target);
// only what the child changed, so the saved record stays small
function pack() {
  const out = {};
  for (const [name, p] of Object.entries(WG.appState.profiles)) {
    const o = { words: [], readings: {} };
    KEEP.forEach(k => { if (p[k] !== undefined) o[k] = p[k]; });
    p.words.forEach(w => {
      const own = String(w.id).startsWith('custom-');
      if (own) o.words.push({ full: w });
      else if (w.stage > 0 || w.missedCount > 0 || w.difficult) { const d = { k: key(w) }; WORD.forEach(f => { d[f] = w[f]; }); o.words.push(d); }
    });
    for (const [id, lines] of Object.entries(p.chapterReadings || {})) {
      if (JSON.stringify(lines) !== JSON.stringify(WG.DEFAULT_CHAPTER_READINGS[id])) o.readings[id] = lines;
    }
    out[name] = o;
  }
  return JSON.stringify(out);
}
function unpack(json) {
  for (const [name, o] of Object.entries(JSON.parse(json))) {
    const p = WG.appState.profiles[name];
    if (!p) continue;
    KEEP.forEach(k => { if (o[k] !== undefined) p[k] = o[k]; else delete p[k]; });
    const mine = new Set(o.words.filter(d => d.full).map(d => d.full.id));
    p.words = p.words.filter(w => !String(w.id).startsWith('custom-') || mine.has(w.id));
    p.points = p.points || 0; p.streak = p.streak || 0;
    const saved = new Map(o.words.filter(d => !d.full).map(d => [d.k, d]));
    p.words.forEach(w => {
      const d = saved.get(key(w));
      WORD.forEach(f => { w[f] = d && d[f] !== undefined ? d[f] : f === 'difficult' ? false : f === 'wrongHistory' ? [] : f === 'nextReview' ? w[f] : 0; });
    });
    o.words.filter(d => d.full).forEach(({ full }) => { const i = p.words.findIndex(w => w.id === full.id); i < 0 ? p.words.push(full) : (p.words[i] = full); });
    p.chapterReadings = Object.assign(WG.cloneDefaultReadings(), o.readings);
  }
}
const local = WG.saveState;
const mark = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
let doc = null, timer = null, sent = '', ready = false;
async function push() {
  const data = pack();
  if (!ready || data === sent) return;
  try { const at = Date.now(); await doc.set({ data, at }); sent = data; mark('wg-sync-at', at); show('☁️ Saved'); }
  catch (e) { show('⚠️ Not saved online'); }
}
WG.saveState = function () {
  local.apply(this, arguments);
  if (!ready) return;
  clearTimeout(timer); timer = setTimeout(push, 2500);
};
async function pull() {
  const snap = await doc.get();
  if (snap.exists) {
    const { data, at } = snap.data();
    // another device saved something newer than this one has seen
    if (at > (+mark('wg-sync-at') || 0)) {
      unpack(data); local(); mark('wg-sync-at', at); sent = data;
      WG.renderLessonPills(); WG.updateHeaderStats(); WG.renderGardenView();
    }
  } else if (snap.metadata && snap.metadata.fromCache) return false;
  return true;
}
if (online) (async () => {
  show('☁️ Connecting…');
  const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
  if (!db || !user) return show('📱 Saved on this device only');
  try {
    doc = db.collection('data/users/' + await user.id()).doc('wordgarden');
    ready = await pull();
    if (!ready) return show('⚠️ Offline: saved on this device');
    show('☁️ Saved'); await push();
    document.addEventListener('visibilitychange', () => { if (document.hidden) push(); else pull().catch(() => {}); });
  } catch (e) { show('⚠️ Not saved online'); }
})();
})();
