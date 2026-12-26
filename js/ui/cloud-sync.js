/* Keep an existing Word Garden cloud session in sync without opening a login screen. */
(function () {
const cfg = WG.FIREBASE;
document.querySelector('.account-box')?.remove();
if (!cfg?.apiKey) return;
const load = name => new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.src = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-' + name + '-compat.js';
  script.onload = resolve;
  script.onerror = reject;
  document.head.append(script);
});
const mark = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
let doc = null, uid = null, timer = null, queue = Promise.resolve();
const local = WG.saveState;

// Combine this device's copy with the online copy. "base" is what both had last time,
// so a change made on only one side wins. If both changed, keep the most progress.
const stable = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x)
  ? Object.fromEntries(Object.keys(x).sort().map(n => [n, x[n]])) : x);
const same = (a, b) => stable(a) === stable(b);
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const byId = list => Object.fromEntries((list || []).map(d => [d.full ? d.full.id : d.k, d]));
function merge(base, mine, theirs, name) {
  if (same(mine, theirs) || same(theirs, base)) return mine;
  if (same(mine, base)) return theirs;
  if (mine === undefined) return theirs;
  if (theirs === undefined) return mine;
  if (name === 'words') return Object.values(merge(base && byId(base), byId(mine), byId(theirs)));
  if (name === 'badges' || name === 'taught' || name === 'old' || name === 'seen') return [...new Set([...mine, ...theirs])];
  if (name === 'lessonDone') return Date.parse(mine) > Date.parse(theirs) ? mine : theirs;
  if (name === 'daily' && mine.date !== theirs.date) return Date.parse(mine.date) > Date.parse(theirs.date) ? mine : theirs;
  if (name === 'dailyMin') return theirs;
  if (typeof mine === 'number') return Math.max(mine, theirs);
  if (isObj(mine) && isObj(theirs)) {
    const out = {};
    for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) {
      const v = merge(base && base[k], mine[k], theirs[k], k);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  return theirs;
}
const read = s => s ? JSON.parse(s) : undefined;
function apply(data) {
  WG.unpackProgress(JSON.stringify(data));
  local(); WG.renderLessonPills(); WG.updateHeaderStats(); WG.renderGardenView();
}
async function syncNow() {
  if (!doc) return false;
  const id = uid, ref = doc, baseKey = 'wg-fb-base-' + id;
  const base = read(mark(baseKey));
  // a different account used this device last: do not mix the two children's progress
  const owner = mark('wg-fb-owner'), other = !!owner && owner !== id;
  let before, merged;
  try {
    await firebase.firestore().runTransaction(async t => {
      const snap = await t.get(ref);
      const remote = snap.exists ? read(snap.data().data) : undefined;
      if (remote && remote.son && remote.son.pics) await WG.adoptOnline(id, remote.son.pics);
      before = read(WG.packProgress());
      const start = other ? read(fresh) : before;
      merged = remote ? (other ? remote : merge(base, start, remote)) : start;
      // the name and email let the parent tell accounts apart on the progress screen
      const me = firebase.auth().currentUser || {};
      if (!same(merged, remote) || !snap.data().email) t.set(ref, { data: JSON.stringify(merged), at: Date.now(), email: me.email || '', name: me.displayName || '' });
    });
  } catch (e) { WG.showSyncStatus('📱 Saved on this device. Waiting for internet.'); return false; }
  if (id !== uid) return false;
  // he may have answered something while this was running
  const now = read(WG.packProgress());
  const result = other ? merged : merge(before, now, merged);
  if (!same(result, now)) apply(result);
  mark(baseKey, JSON.stringify(merged)); mark('wg-fb-owner', id);
  WG.showSyncStatus('☁️ Saved');
  if (!same(result, merged)) later();
  return true;
}
const sync = () => (queue = queue.then(syncNow, syncNow));
const later = () => { clearTimeout(timer); timer = setTimeout(sync, 2500); };
WG.saveState = function () { local.apply(this, arguments); later(); };
// an untouched garden, for when a new account starts on a used device
const fresh = (() => {
  const keep = WG.appState;
  WG.appState = WG.getDefaultState();
  const s = WG.packProgress();
  WG.appState = keep;
  return s;
})();

(async () => {
  try {
    if (!window.firebase) {
      await load('app');
      await load('auth');
      await load('firestore');
    }
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    firebase.auth().onAuthStateChanged(user => {
      clearTimeout(timer);
      doc = null;
      uid = null;
      if (!user) return;
      let missionUser;
      try { missionUser = window.parent.missionShell?.googleSession?.(); } catch {}
      if (missionUser && missionUser !== user.uid) return;
      uid = user.uid;
      const picsReady = WG.connectPics(uid);
      WG.adoptOnline = async (id, old) => { await picsReady; if (id === uid) await WG.adoptPics(old); };
      doc = firebase.firestore().collection('progress').doc(uid);
      sync();
    });
  } catch {
    // The existing local save path continues to work while offline.
  }
})();
})();