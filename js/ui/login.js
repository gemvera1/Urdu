// Child's own username and password, with progress kept in your Firebase project
(function () {
const missionSession = (() => {
  try { return window.parent !== window ? window.parent.missionShell?.googleSession?.() : null; }
  catch { return null; }
})();
const cfg = WG.FIREBASE || {};
const ready = !!cfg.apiKey;
const gate = document.createElement('div');
gate.className = 'login-gate';
gate.innerHTML = `<div class="sheet-box"><img class="hero-buddy" src="img/happy.webp" alt="Plant friend"><b>Word Garden</b>
  <button data-p="google">Continue with Google</button>
  <p>or use email</p>
  <input id="lg-name" placeholder="Email or username" autocomplete="username" autocapitalize="none" aria-label="Email or username">
  <input id="lg-pass" type="password" placeholder="Password" autocomplete="current-password" aria-label="Password">
  <button id="lg-go">Sign in</button><button id="lg-new">Create account</button>
  <button id="lg-reset">Forgot password</button>
  <button id="lg-skip">Play without signing in</button>
  <p id="lg-msg" role="status">Loading…</p></div>`;
document.body.appendChild(gate);
if (missionSession) {
  gate.classList.add('mission-google-gate');
  const style = document.createElement('style');
  style.textContent = '.mission-google-gate .sheet-box > :not(#lg-msg):not(.mission-retry), .account-box {display:none!important}';
  document.head.appendChild(style);
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'mission-retry';
  retry.textContent = 'Retry loading Urdu';
  retry.onclick = () => location.reload();
  gate.querySelector('.sheet-box').append(retry);
}
const $ = id => document.getElementById(id), say = t => { $('lg-msg').textContent = t; };
const load = f => new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = `https://www.gstatic.com/firebasejs/10.12.2/firebase-${f}-compat.js`;
  s.onload = ok; s.onerror = no; document.head.appendChild(s);
});
// always offered; progress then stays on this device until someone signs in
let skipped = false;
$('lg-skip').onclick = () => { skipped = true; gate.hidden = true; };
if (!ready) {
  say('Sign-in is not connected yet. A parent needs to finish the setup in readme.md.');
  gate.querySelectorAll('button, input').forEach(el => { el.disabled = true; });
  $('lg-skip').disabled = false;
  return;
}
const mark = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
let doc = null, uid = null, timer = null, queue = Promise.resolve();
const local = WG.saveState;
const ADMIN = 'gemini16114@gmail.com';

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
    if (!window.firebase) { await load('app'); await load('auth'); await load('firestore'); }
  } catch (e) { say('No internet. Connect and reload the page.'); return; }
  firebase.initializeApp(cfg);
  const auth = firebase.auth();
  auth.onAuthStateChanged(async user => {
    doc = null; uid = null;
    WG.showAccount(user);
    showAdmin(user);
    if (missionSession && user?.uid !== missionSession) {
      gate.hidden = false;
      say('Connecting Urdu to your Mission Control account… If this stays open, return Home and sign in again.');
      return;
    }
    if (!user) { gate.hidden = skipped; say(''); return; }
    uid = user.uid;
    const picsReady = WG.connectPics(uid);
    WG.adoptOnline = async (id, old) => { await picsReady; if (id === uid) await WG.adoptPics(old); };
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
  const why = e => ({
    'auth/popup-closed-by-user': 'The sign-in window was closed. Try again.',
    'auth/popup-blocked': 'Allow pop-ups for this page, then try again.',
    'auth/operation-not-allowed': 'This way of signing in is not turned on yet.',
    'auth/unauthorized-domain': 'This web address is not allowed yet. Add it in Firebase.',
    'auth/account-exists-with-different-credential': 'This email already has an account. Sign in the way you did before.',
    'auth/email-already-in-use': 'This email already has an account. Press Sign in.',
    'auth/weak-password': 'Use a password with 6 or more characters.',
    'auth/admin-restricted-operation': 'New accounts are turned off.',
    'auth/network-request-failed': 'No internet. Connect and try again.'
  }[e.code]);
  const providers = {
    google: () => new firebase.auth.GoogleAuthProvider()
  };
  gate.querySelectorAll('[data-p]').forEach(btn => {
    btn.onclick = () => {
      say('Signing in…');
      auth.signInWithPopup(providers[btn.dataset.p]()).catch(e => say(why(e) || 'Could not sign in. Try again.'));
    };
  });
  const address = () => {
    const name = $('lg-name').value.trim().toLowerCase();
    return name.includes('@') ? name : name + '@wordgarden.example';
  };
  $('lg-new').onclick = async () => {
    say('Creating the account…');
    try { await auth.createUserWithEmailAndPassword(address(), $('lg-pass').value); }
    catch (e) { say(why(e) || 'Check the email and password.'); }
  };
  $('lg-reset').onclick = async () => {
    if (!$('lg-name').value.includes('@')) return say('Type your email address first.');
    try { await auth.sendPasswordResetEmail(address()); say('If that account exists, a reset email is on its way.'); }
    catch (e) { say(why(e) || 'Check the email address.'); }
  };
  // Everyone's progress, for the parent only. firestore.rules enforces this; hiding the button does not.
  function showAdmin(user) {
    document.querySelector('.account-admin')?.remove();
    const box = document.querySelector('.account-box');
    if (!box || !user || !user.emailVerified || String(user.email).toLowerCase() !== ADMIN) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'account-out account-admin'; btn.textContent = '📊 Everyone’s progress';
    btn.onclick = report;
    box.appendChild(btn);
  }
  async function report() {
    const sheet = document.createElement('div');
    sheet.className = 'sheet';
    sheet.innerHTML = '<div class="sheet-box report"><button>✕ Close</button><b>📊 Everyone’s progress</b><div>Loading…</div></div>';
    document.body.appendChild(sheet);
    sheet.querySelector('button').onclick = () => sheet.remove();
    sheet.onclick = e => { if (e.target === sheet) sheet.remove(); };
    const list = sheet.querySelector('.sheet-box > div');
    let docs;
    try { docs = (await firebase.firestore().collection('progress').get({ source: 'server' })).docs; }
    catch (e) { list.textContent = 'Could not load. Check the internet and that the new rules are published.'; return; }
    list.textContent = docs.length ? '' : 'No one has saved any progress yet.';
    docs.map(d => d.data()).sort((a, b) => b.at - a.at).forEach(d => {
      let p;
      try { p = JSON.parse(d.data).son || {}; } catch (e) { return; }
      list.appendChild(WG.progressCard(p, d.name || d.email || 'Account not opened since this update',
        [d.name ? d.email : '', d.at ? 'Last saved ' + new Date(d.at).toLocaleString() : ''].filter(Boolean).join(' · ')));
    });
  }
  const go = async () => {
    say('Signing in…');
    try { await auth.signInWithEmailAndPassword(address(), $('lg-pass').value); }
    catch (e) { say(why(e) || 'That email or password is not right.'); }
  };
  $('lg-go').onclick = go;
  $('lg-pass').onkeydown = e => { if (e.key === 'Enter') go(); };
  document.addEventListener('visibilitychange', () => sync());
  window.addEventListener('online', () => sync());
})();
})();