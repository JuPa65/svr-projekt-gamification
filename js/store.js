// Datenzugriff: Firebase Realtime Database oder Demo-Modus (nur dieser Browser, mehrere Tabs).
// Übernommen aus cybercrime-uebung-rueckverfolgung/js/store.js, nur mit eigenem Speicherschlüssel.
import { FIREBASE } from './config.js';

const DEMO = new URLSearchParams(location.search).has('demo') || !FIREBASE.apiKey;

function demoStore() {
  const KEY = 'svr-demo', ch = 'BroadcastChannel' in window ? new BroadcastChannel('svr-demo') : null;
  const subs = new Set();
  // Demo mit mehreren Lehrkräften: ?demo ist der Admin, ?demo&als=anna eine Kollegin. Bildet die Datenbankregeln für die Konsole nach.
  const ICH = new URLSearchParams(location.search).get('als') || 'demo', ADMIN = ICH === 'demo';
  const frei = t => !!t.lehrkraefte?.[ICH];
  const darfLesen = (t, p) => { const [a, b] = p.split('/'); return ADMIN || a === 'k' || (b === ICH && (a === 'lehrkraefte' || (a === 'verz' && frei(t)))); };
  const darfSchreiben = (alt, neu, p) => {
    const [a, b, c] = p.split('/'), o = t => t.k?.[a === 'k' ? b : c]?.meta?.owner;
    if (ADMIN) return true;
    if (!frei(alt)) return false;
    if (a === 'k') return alt.k?.[b] ? o(alt) === ICH && (!neu.k?.[b] || o(neu) === ICH) : o(neu) === ICH;
    return a === 'verz' && b === ICH && !!c && (!neu.verz?.[b]?.[c] || o(alt) === ICH);
  };
  const verboten = () => Object.assign(new Error('PERMISSION_DENIED'), { code: 'PERMISSION_DENIED' });
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
  const get = (tree, p) => p.split('/').filter(Boolean).reduce((o, k) => (o == null ? undefined : o[k]), tree);
  const put = (tree, p, v) => {
    const ks = p.split('/').filter(Boolean); let o = tree;
    ks.slice(0, -1).forEach(k => { if (typeof o[k] !== 'object' || o[k] === null) o[k] = {}; o = o[k]; });
    if (v === null || v === undefined) delete o[ks.at(-1)]; else o[ks.at(-1)] = v;
  };
  const clone = v => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
  const fire = () => subs.forEach(s => { const t = load(); if (darfLesen(t, s.p)) s.cb(clone(get(t, s.p))); else { subs.delete(s); s.err && s.err(verboten()); } });
  const resolve = v => (v && v['.sv'] === 'timestamp' ? Date.now() : Array.isArray(v) ? v.map(resolve) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x)])) : v);
  const commit = (p, fn) => { const t = load(); fn(t); if (!darfSchreiben(load(), t, p)) throw verboten(); localStorage.setItem(KEY, JSON.stringify(t)); fire(); ch && ch.postMessage(1); };
  ch && (ch.onmessage = fire); window.addEventListener('storage', e => e.key === KEY && fire());
  return {
    demo: true, uid: ICH, now: () => Date.now(), ts: { '.sv': 'timestamp' },
    async anon() {}, async login() { return true; }, async logout() {},
    on(p, cb, err) { const s = { p, cb, err }; if (!darfLesen(load(), p)) { err && err(verboten()); return () => {}; } subs.add(s); cb(clone(get(load(), p))); return () => subs.delete(s); },
    async set(p, v) { commit(p, t => put(t, p, resolve(v))); },
    async update(p, obj) { commit(p, t => Object.entries(obj).forEach(([k, v]) => put(t, p + '/' + k, resolve(v)))); },
    async remove(p) { commit(p, t => put(t, p, null)); },
  };
}

async function firebaseStore() {
  const V = '10.12.2', B = `https://www.gstatic.com/firebasejs/${V}/`;
  const { initializeApp } = await import(B + 'firebase-app.js');
  const A = await import(B + 'firebase-auth.js');
  const D = await import(B + 'firebase-database.js');
  const app = initializeApp(FIREBASE), auth = A.getAuth(app), db = D.getDatabase(app);
  let offset = 0; D.onValue(D.ref(db, '.info/serverTimeOffset'), s => { offset = s.val() || 0; });
  return {
    demo: false, get uid() { return auth.currentUser?.uid; }, now: () => Date.now() + offset, ts: D.serverTimestamp(),
    // Erst den gespeicherten Anmeldestand abwarten, sonst würde eine angemeldete Lehrkraft im selben Browser abgemeldet.
    async anon() { await auth.authStateReady(); if (!auth.currentUser) await A.signInAnonymously(auth); },
    async login(email, pw) { await A.signInWithEmailAndPassword(auth, email, pw); return true; },
    async logout() { await A.signOut(auth); },
    waitAuth: () => new Promise(r => { const u = A.onAuthStateChanged(auth, x => { u(); r(x); }); }),
    on(p, cb, err) { return D.onValue(D.ref(db, p), s => cb(s.val()), e => (err ? err(e) : console.warn(p, e.message))); },
    set: (p, v) => D.set(D.ref(db, p), v),
    update: (p, o) => D.update(D.ref(db, p), o),
    remove: p => D.remove(D.ref(db, p)),
  };
}

export async function openStore() { return DEMO ? demoStore() : firebaseStore(); }
export const IS_DEMO = DEMO;
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
