// Your own pictures. Each one is saved separately: on this device (IndexedDB) and,
// when signed in, online in progress/{account}/pics. There is no 55-picture limit.
(function () {
WG.pics = {};
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
let owner = get('wg-fb-owner'), cloud = null, rows = new Map();

const open = new Promise((ok, no) => {
  const r = indexedDB.open('wg-pics', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('pics', { keyPath: 'id' });
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const run = async (mode, fn) => {
  const db = await open;
  return new Promise((ok, no) => {
    const t = db.transaction('pics', mode), req = fn(t.objectStore('pics'));
    t.oncomplete = () => ok(req.result); t.onerror = t.onabort = () => no(t.error);
  });
};
const put = row => run('readwrite', s => s.put(row));

function redraw() {
  WG.pics = {};
  rows.forEach(r => { if (r.data) WG.pics[r.key] = r.data; });
  if (window.renderWordLibrary) window.renderWordLibrary();
  if (WG.renderGardenView && WG.currentTab === 'garden') WG.renderGardenView();
}
async function load() {
  const all = await run('readonly', s => s.getAll());
  // anything added since the page opened is newer than what was stored
  all.filter(r => r.owner === owner).forEach(r => { if (!rows.has(r.key)) rows.set(r.key, r); });
  redraw();
}
let ready = load().catch(() => WG.showToast('This browser is blocking picture storage.', 'warn'));

const row = (key, data, at) => ({ id: owner + '|' + key, owner, key, data, at, sent: false });
async function upload(r) {
  if (!cloud || r.sent || r.owner !== owner) return;
  try {
    await cloud.doc(encodeURIComponent(r.key)).set({ key: r.key, data: r.data, at: r.at });
    r.sent = true;
    if (rows.get(r.key) === r) await put(r);
  } catch (e) { WG.showToast('Picture kept on this device, but not saved online yet.', 'warn'); }
}

// data = null removes the picture
WG.setPic = async function (key, data) {
  await ready;
  const r = row(key, data, Date.now());
  await put(r);
  rows.set(key, r);
  redraw();
  upload(r);
};

// pictures saved the old way, inside the progress record
WG.adoptPics = async function (old) {
  if (!old) return;
  await ready;
  for (const [key, data] of Object.entries(old)) {
    if (rows.has(key)) continue;
    const r = row(key, data, 1);
    await put(r);
    rows.set(key, r);
    upload(r);
  }
  redraw();
};

WG.connectPics = async function (uid) {
  await ready;
  if (owner !== uid) {
    // pictures added before anyone signed in belong to this account
    const guest = owner ? [] : [...rows.values()];
    owner = uid; rows = new Map();
    for (const g of guest) {
      const r = row(g.key, g.data, g.at);
      await put(r); rows.set(r.key, r);
      await run('readwrite', s => s.delete(g.id));
    }
    await load();
  }
  cloud = firebase.firestore().collection('progress').doc(uid).collection('pics');
  try {
    const snap = await cloud.get();
    for (const d of snap.docs) {
      const c = d.data(), mine = rows.get(c.key);
      if (mine && mine.at > c.at) continue;
      const r = { ...row(c.key, c.data, c.at), sent: true };
      await put(r); rows.set(c.key, r);
    }
    redraw();
    for (const r of rows.values()) await upload(r);
  } catch (e) { WG.showToast('Online pictures could not load. Check the Firebase rules.', 'warn'); }
};

window.addEventListener('load', () => {
  const p = WG.appState.profiles.son;
  if (p.pics) WG.adoptPics(p.pics).then(() => { delete p.pics; WG.saveState(); }).catch(() => {});
});
window.addEventListener('online', () => rows.forEach(upload));
})();
