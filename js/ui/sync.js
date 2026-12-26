// Keeps progress in the signed-in claude.ai account, so PC and phone match
(function () {
WG.packProgress = () => pack();
WG.unpackProgress = d => unpack(d);
const own = !!(WG.FIREBASE && WG.FIREBASE.apiKey);
const online = !own && !!(window.claude && window.claude.use);
// account name in the top right corner; tapping it shows Sign out
const box = document.createElement('div');
box.className = 'account-box';
box.innerHTML = '<button type="button" class="account-btn" aria-expanded="false"></button><button type="button" class="account-out" hidden>🚪 Sign out</button>';
document.querySelector('header').appendChild(box);
const [badge, out] = box.querySelectorAll('button');
let signedIn = false;
const open = yes => { out.hidden = !yes; badge.setAttribute('aria-expanded', String(yes)); };
WG.showAccount = user => {
  signedIn = !!user;
  const name = user && (user.displayName || String(user.email || '').replace('@wordgarden.example', ''));
  badge.textContent = user ? '👤 ' + (name || 'My account') : '👤 Sign in';
  open(false);
};
WG.showAccount(null);
// not signed in (played without it): reload to get the sign-in window back
badge.onclick = () => signedIn ? open(out.hidden) : location.reload();
out.onclick = () => { open(false); WG.signOut(); };
document.addEventListener('click', e => { if (!box.contains(e.target)) open(false); });
// only the "cannot sign out yet" message needs to interrupt him
const show = t => { if (t.startsWith('Connect to the internet')) alert(t); };
WG.showSyncStatus = show;
const KEEP = ['points', 'streak', 'badges', 'day', 'daily', 'history', 'studySessions', 'lessonDone', 'dailyMin', 'selectedLesson', 'readingChapterId', 'lastActive'];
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