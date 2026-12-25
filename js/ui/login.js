// Child's own username and password, with progress kept in your Firebase project
(function () {
const cfg = WG.FIREBASE || {};
if (!cfg.apiKey) return;
const gate = document.createElement('div');
gate.className = 'login-gate';
gate.innerHTML = `<div class="sheet-box"><p style="font-size:44px">🌻</p><b>Word Garden</b>
  <input id="lg-name" placeholder="Username" autocomplete="username" autocapitalize="none" aria-label="Username">
  <input id="lg-pass" type="password" placeholder="Password" autocomplete="current-password" aria-label="Password">
  <button id="lg-go">Sign in</button><p id="lg-msg" role="status">Loading…</p></div>`;
document.body.appendChild(gate);
const $ = id => document.getElementById(id), say = t => { $('lg-msg').textContent = t; };
const load = f => new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = `https://www.gstatic.com/firebasejs/10.12.2/firebase-${f}-compat.js`;
  s.onload = ok; s.onerror = no; document.head.appendChild(s);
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
  if (name === 'badges' || name === 'taught' || name === 'old') return [...new Set([...mine, ...theirs])];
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
      before = read(WG.packProgress());
      const start = other ? read(fresh) : before;
      merged = remote ? (other ? remote : merge(base, start, remote)) : start;
      if (!same(merged, remote)) t.set(ref, { data: JSON.stringify(merged), at: Date.now() });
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
    if (!window.firebase) { await load('app'); await load('auth'); await load('firestore'); }
  } catch (e) { say('No internet. Connect and reload the page.'); return; }
  firebase.initializeApp(cfg);
  const auth = firebase.auth();
  auth.onAuthStateChanged(async user => {
    doc = null; uid = null;
    if (!user) { gate.hidden = false; say(''); return; }
    uid = user.uid;
    doc = firebase.firestore().collection('progress').doc(uid);
    // this device already holds his garden, so he can play while it syncs
    if (mark('wg-fb-owner') === uid) { gate.hidden = true; sync(); return; }
    gate.hidden = false; say('Loading your garden…');
    if (await sync()) gate.hidden = true;
    else say('Could not load your progress. Check the internet and reload.');
  });
  WG.signOut = async () => {
    if (!(await sync())) return WG.showSyncStatus('Connect to the internet before signing out.');
    await auth.signOut(); location.reload();
  };
  const go = async () => {
    const name = $('lg-name').value.trim().toLowerCase();
    say('Signing in…');
    try { await auth.signInWithEmailAndPassword(name.includes('@') ? name : name + '@wordgarden.example', $('lg-pass').value); }
    catch (e) { say('That username or password is not right.'); }
  };
  $('lg-go').onclick = go;
  $('lg-pass').onkeydown = e => { if (e.key === 'Enter') go(); };
  document.addEventListener('visibilitychange', () => sync());
  window.addEventListener('online', () => sync());
})();
})();
