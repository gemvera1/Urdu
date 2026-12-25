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
let doc = null, ready = false, sent = '', timer = null;
async function push() {
  if (!ready) return;
  const data = WG.packProgress();
  if (data === sent) return;
  const at = Date.now();
  try { await doc.set({ data, at }); sent = data; mark('wg-fb-at', at); } catch (e) { /* offline: the next save tries again */ }
}
async function pull() {
  const snap = await doc.get({ source: 'server' });
  if (!snap.exists) return;
  const { data, at } = snap.data();
  if (at > (+mark('wg-fb-at') || 0)) {
    WG.unpackProgress(data); sent = data; mark('wg-fb-at', at);
    WG.saveState(); WG.renderLessonPills(); WG.updateHeaderStats(); WG.renderGardenView();
  }
}
const local = WG.saveState;
WG.saveState = function () { local.apply(this, arguments); clearTimeout(timer); timer = setTimeout(push, 2500); };
(async () => {
  try {
    if (!window.firebase) { await load('app'); await load('auth'); await load('firestore'); }
  } catch (e) { say('No internet. Connect and reload the page.'); return; }
  firebase.initializeApp(cfg);
  const auth = firebase.auth();
  auth.onAuthStateChanged(async user => {
    ready = false;
    if (!user) { gate.hidden = false; say(''); return; }
    doc = firebase.firestore().collection('progress').doc(user.uid);
    say('Loading your garden…');
    try { await pull(); ready = true; push(); }
    catch (e) { say('Could not load your progress. Check the internet and reload.'); return; }
    gate.hidden = true;
  });
  const go = async () => {
    const name = $('lg-name').value.trim().toLowerCase();
    say('Signing in…');
    try { await auth.signInWithEmailAndPassword(name + '@wordgarden.example', $('lg-pass').value); }
    catch (e) { say('That username or password is not right.'); }
  };
  $('lg-go').onclick = go;
  $('lg-pass').onkeydown = e => { if (e.key === 'Enter') go(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) push(); else if (ready) pull().catch(() => {}); });
})();
})();
