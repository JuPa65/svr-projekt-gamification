// Prüft Konsole und Team-Seite im Demo-Modus (Playwright mit Chromium nötig).
// Aufruf: node tools/tests/demo.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const WURZEL = new URL('../../', import.meta.url), TYP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer(async (q, a) => { try { const p = new URL(q.url, 'http://x').pathname.slice(1); const d = await readFile(new URL(p, WURZEL)); a.writeHead(200, { 'content-type': TYP[extname(p)] || 'application/octet-stream' }); a.end(d); } catch { a.writeHead(404); a.end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const URLB = `http://127.0.0.1:${srv.address().port}/`;
const browser = await chromium.launch(), ctx = await browser.newContext(), seite = await ctx.newPage();
seite.setDefaultTimeout(5000);
const fehler = []; seite.on('pageerror', e => fehler.push(e.message)); seite.on('dialog', d => d.accept());
let gut = 0, schlecht = 0;
const pruefe = (ok, text) => { ok ? gut++ : schlecht++; console.log((ok ? 'ok     ' : 'FEHLER ') + text); };
const db = () => seite.evaluate(() => JSON.parse(localStorage.getItem('svr-demo') || '{}'));
const als = (wer = '') => seite.goto(URLB + 'konsole.html?demo' + (wer ? '&als=' + wer : ''));
const text = () => seite.locator('#app').innerText();
const anlegen = async name => { await seite.fill('#kn', name); await seite.click('#mk'); await seite.waitForSelector('#bKurse'); return seite.evaluate(() => localStorage.getItem('svr-kid')); };
const schritt = async (name, fn) => { try { await fn(); } catch (e) { pruefe(false, `${name}: ${e.message.split('\n')[0]}`); } };

await schritt('Altbestand', async () => {
  await seite.goto(URLB + 'schilder.html?demo');
  await seite.evaluate(() => { localStorage.clear(); localStorage.setItem('svr-demo', JSON.stringify({ kurse: { ALT11: { name: 'Altkurs' } }, k: { ALT11: { meta: { name: 'Altkurs', ze: 'ze4', ansicht: 'spiel', angelegt: 5 } } } })); });
  await als(); await seite.waitForSelector('#lkKarte');
  await seite.waitForFunction(() => JSON.parse(localStorage.getItem('svr-demo')).verz?.demo?.ALT11);
  const d = await db();
  pruefe(d.k.ALT11.meta.owner === 'demo', 'Alter Kurs ohne owner geht an den Admin');
  pruefe(d.verz.demo.ALT11.name === 'Altkurs', 'Alter Kurs steht im neuen Verzeichnis');
});
await schritt('Nicht freigeschaltet', async () => {
  await als('anna'); await seite.waitForSelector('#meineUid');
  pruefe(await seite.locator('#meineUid').inputValue() === 'anna', 'Nicht freigeschaltet: eigene UID wird gezeigt');
  pruefe(await seite.locator('#mk').count() === 0, 'Nicht freigeschaltet: kein Kurs anlegen');
});
await schritt('Freischalten', async () => {
  await als(); await seite.fill('#lkName', 'Anna A'); await seite.fill('#lkUid', ' anna '); await seite.click('#lkOk');
  await seite.waitForSelector('[data-sperren="anna"]');
  await seite.fill('#lkName', 'Falsch'); await seite.fill('#lkUid', 'a/b'); await seite.click('#lkOk');
  const d = await db();
  pruefe(JSON.stringify(d.lehrkraefte) === '{"anna":"Anna A"}', 'Freischalten speichert Name unter der UID, ungültige UID wird abgelehnt');
});
let ka = '', kb = '';
await schritt('Kurs Anna', async () => {
  await als('anna'); await seite.waitForSelector('#mk');
  pruefe(await seite.locator('#lkKarte').count() === 0, 'Kollegin sieht die Karte zum Freischalten nicht');
  pruefe(!(await seite.locator('#kw').innerText()).includes('Altkurs'), 'Kollegin sieht fremde Kurse nicht in der Liste');
  ka = await anlegen('Annas Kurs'); const d = await db();
  pruefe(d.k[ka].meta.owner === 'anna' && d.verz.anna[ka].name === 'Annas Kurs', 'Neuer Kurs gehört der Kollegin und steht in ihrem Verzeichnis');
  await seite.click('#bLos'); await seite.waitForFunction(k => JSON.parse(localStorage.getItem('svr-demo')).k[k].meta.los === true, ka);
  pruefe(true, 'Kollegin bedient ihren Kurs');
});
await schritt('Abmelden', async () => {
  await Promise.all([seite.waitForNavigation(), seite.click('#lo')]); await seite.waitForSelector('#mk');
  pruefe(await seite.evaluate(() => localStorage.getItem('svr-kid')) === null, 'Abmelden löscht den gemerkten Kurs');
});
await schritt('Fremder Kurs', async () => {
  await als('anna'); await seite.fill('#alt', 'alt11'); await seite.click('#op'); await seite.waitForSelector('#fremdZ');
  pruefe(await seite.locator('#bDel').count() === 0, 'Fremder Kurs: Hinweis statt Konsole');
  pruefe(await seite.evaluate(() => localStorage.getItem('svr-kid')) === null, 'Fremder Kurs wird nicht gemerkt');
  await seite.click('#fremdZ'); await seite.waitForSelector('#mk');
});
await schritt('Admin sieht alles', async () => {
  await als(); await seite.waitForSelector(`#kw option[value="${ka}"]`, { state: 'attached' });
  const o = await seite.locator('#kw').innerText();
  pruefe(/Annas Kurs.*Anna A/.test(o) && o.includes('Altkurs'), 'Admin sieht alle Kurse mit Kursleitung');
  await seite.selectOption('#kw', ka); await seite.waitForSelector('#bKurse');
  pruefe((await text()).includes('Kursleitung: Anna A'), 'Admin öffnet den Kurs der Kollegin, Kursleitung wird gezeigt');
  await seite.fill('#kn', 'Umbenannt'); await seite.press('#kn', 'Tab');
  await seite.waitForFunction(k => JSON.parse(localStorage.getItem('svr-demo')).verz.anna[k]?.name === 'Umbenannt', ka);
  const d = await db();
  pruefe(d.k[ka].meta.owner === 'anna' && !d.verz.demo[ka], 'Nach Änderung durch den Admin bleibt der Kurs bei der Kollegin');
  await seite.click('#bKurse'); kb = await anlegen('Admin-Kurs');
  pruefe((await db()).k[kb].meta.owner === 'demo', 'Kurs des Admins gehört dem Admin');
});
await schritt('Team-Seite', async () => {
  await seite.goto(URLB + 'index.html?demo&k=' + ka); await seite.waitForSelector('[data-los]');
  await seite.locator('[data-los]').first().click(); await seite.waitForFunction(k => JSON.parse(localStorage.getItem('svr-demo')).k[k].los, ka);
  pruefe(true, 'Team-Seite lost im Kurs der Kollegin');
});
await schritt('Löschen', async () => {
  await seite.evaluate(() => localStorage.removeItem('svr-kid'));
  await als('anna'); await seite.waitForSelector(`#kw option[value="${ka}"]`, { state: 'attached' }); await seite.selectOption('#kw', ka);
  await seite.click('#bDel'); await seite.waitForSelector('#mk'); const d = await db();
  pruefe(!d.k[ka] && !d.verz.anna?.[ka] && !!d.k[kb], 'Löschen entfernt nur den eigenen Kurs samt Verzeichniseintrag');
});
await schritt('Sperren', async () => {
  const zwei = await ctx.newPage(); await zwei.goto(URLB + 'konsole.html?demo&als=anna'); await zwei.waitForSelector('#mk');
  await seite.evaluate(() => localStorage.removeItem('svr-kid')); await als(); await seite.click('[data-sperren="anna"]');
  await zwei.waitForSelector('#meineUid', { timeout: 5000 });
  pruefe(!(await db()).lehrkraefte?.anna, 'Sperren wirkt sofort auch in der offenen Konsole der Kollegin');
});
await schritt('Bisherige Konsole', async () => {
  await seite.evaluate(() => localStorage.removeItem('svr-kid'));
  await seite.goto(URLB + 'lehrkraft.html?demo'); await seite.waitForSelector('#kw option[value="ALT11"]', { state: 'attached' });
  const neu = await anlegen('Weiterspielen'); await seite.click('#bLos');
  await seite.waitForFunction(k => JSON.parse(localStorage.getItem('svr-demo')).k[k].meta.los === true, neu);
  pruefe(!!(await db()).kurse[neu], 'Bisherige Konsole: Kurse anlegen und bedienen geht wie vorher');
  await als(); await seite.waitForSelector('#bKurse'); const d = await db();
  pruefe(d.k[neu].meta.owner === 'demo' && d.verz.demo[neu].name === 'Weiterspielen', 'Kurs aus der bisherigen Konsole erscheint auch in der neuen');
  await seite.goto(URLB + 'lehrkraft.html?demo'); await seite.click('#bDel'); await seite.waitForSelector('#mk');
  await als(); await seite.selectOption('#kw', neu); await seite.waitForFunction(k => !JSON.parse(localStorage.getItem('svr-demo')).verz.demo[k], neu);
  await seite.waitForSelector('#mk'); pruefe(true, 'In der bisherigen Konsole gelöschter Kurs verschwindet beim Öffnen aus der neuen Liste');
});
pruefe(fehler.length === 0, 'Keine Skriptfehler' + (fehler.length ? ': ' + fehler.join(' | ') : ''));
await browser.close(); srv.close();
console.log(`${gut} ok, ${schlecht} Fehler`); process.exit(schlecht ? 1 : 0);
