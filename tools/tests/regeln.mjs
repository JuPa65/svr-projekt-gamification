// Prüft database.rules.json gegen den Firebase-Datenbank-Emulator (läuft nur lokal, keine echten Daten).
// Vorher: java -jar firebase-database-emulator-v4.11.2.jar --host 127.0.0.1 --port 9000
// Aufruf:  node tools/tests/regeln.mjs
import { readFileSync } from 'node:fs';
const H = process.env.EMULATOR || 'http://127.0.0.1:9000', NS = 'regeltest';
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
// Unsignierte Testanmeldung, die nur der Emulator annimmt
const ausweis = uid => `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: uid, user_id: uid, iat: 1, exp: 9999999999, aud: NS, iss: 'https://securetoken.google.com/' + NS, firebase: { sign_in_provider: 'custom' } })}.`;
async function ruf(wer, art, pfad, wert) {
  const kopf = wer === 'owner' ? { Authorization: 'Bearer owner' } : {}, auth = wer && wer !== 'owner' ? '&auth=' + ausweis(wer) : ''; // owner umgeht im Emulator die Regeln
  const r = await fetch(`${H}/${pfad}.json?ns=${NS}${auth}`, { method: art, headers: kopf, body: wert === undefined ? undefined : JSON.stringify(wert) });
  if (![200, 401, 403].includes(r.status)) throw new Error(`${art} ${pfad}: ${r.status} ${await r.text()}`);
  return r.status === 200;
}
let gut = 0, schlecht = 0;
async function pruefe(soll, text, ...a) { const ist = await ruf(...a); ist === soll ? gut++ : schlecht++; console.log(`${ist === soll ? 'ok    ' : 'FEHLER'} ${soll ? 'darf      ' : 'darf nicht'} ${text}`); }

const ADMIN = 'LEHRKRAFT_UID', ANNA = 'anna', BERND = 'bernd', GAST = 'gast';
const regeln = readFileSync(new URL('../../database.rules.json', import.meta.url), 'utf8');
const rr = await fetch(`${H}/.settings/rules.json?ns=${NS}`, { method: 'PUT', headers: { Authorization: 'Bearer owner' }, body: regeln });
if (!rr.ok) throw new Error('Regeln ungültig: ' + await rr.text());
await ruf('owner', 'PUT', '', { k: { ALT: { meta: { name: 'Altbestand' } } }, kurse: { ALT: { name: 'Altbestand' } } });
const kurs = (owner, mehr) => ({ meta: { name: 'K', ...(owner ? { owner } : {}), ...mehr } }), E = { name: 'K', d4: '', d5: '', d6: '', angelegt: 1 };

await pruefe(true, 'Admin schaltet Anna frei', ADMIN, 'PUT', 'lehrkraefte/anna', 'Anna A');
await pruefe(true, 'Admin schaltet Bernd frei', ADMIN, 'PUT', 'lehrkraefte/bernd', 'Bernd B');
await pruefe(false, 'Name als Zahl', ADMIN, 'PUT', 'lehrkraefte/x', 5);
await pruefe(true, 'Admin liest alle Lehrkräfte', ADMIN, 'GET', 'lehrkraefte');
await pruefe(false, 'Anna liest alle Lehrkräfte', ANNA, 'GET', 'lehrkraefte');
await pruefe(true, 'Anna liest ihren Eintrag', ANNA, 'GET', 'lehrkraefte/anna');
await pruefe(false, 'Anna liest Bernds Eintrag', ANNA, 'GET', 'lehrkraefte/bernd');
await pruefe(true, 'Gast liest seinen leeren Eintrag', GAST, 'GET', 'lehrkraefte/gast');
await pruefe(false, 'Gast schaltet sich selbst frei', GAST, 'PUT', 'lehrkraefte/gast', 'Gast');
await pruefe(false, 'Anna schaltet Gast frei', ANNA, 'PUT', 'lehrkraefte/gast', 'Gast');

await pruefe(true, 'Anna legt eigenen Kurs an', ANNA, 'PUT', 'k/A1/meta', kurs(ANNA).meta);
await pruefe(false, 'Anna legt Kurs ohne owner an', ANNA, 'PUT', 'k/A2/meta', kurs().meta);
await pruefe(false, 'Anna legt Kurs für Bernd an', ANNA, 'PUT', 'k/A2/meta', kurs(BERND).meta);
await pruefe(false, 'Gast legt Kurs an', GAST, 'PUT', 'k/G1/meta', kurs(GAST).meta);
await pruefe(false, 'Unangemeldet legt Kurs an', null, 'PUT', 'k/G1/meta', kurs(GAST).meta);
await pruefe(true, 'Anna ändert ihren Kurs', ANNA, 'PATCH', 'k/A1/meta', { name: 'neu', offen: true });
await pruefe(true, 'Anna vergibt Punkte', ANNA, 'PUT', 'k/A1/p/ze4/x/1/r', 2);
await pruefe(false, 'Anna gibt ihren Kurs an Bernd ab', ANNA, 'PUT', 'k/A1/meta/owner', BERND);
await pruefe(false, 'Anna entfernt den owner', ANNA, 'DELETE', 'k/A1/meta/owner');
await pruefe(false, 'Bernd ändert Annas Kurs', BERND, 'PUT', 'k/A1/meta/name', 'x');
await pruefe(false, 'Bernd macht sich zum owner', BERND, 'PUT', 'k/A1/meta/owner', BERND);
await pruefe(false, 'Bernd überschreibt Annas Kurs', BERND, 'PUT', 'k/A1', kurs(BERND));
await pruefe(false, 'Bernd löscht Annas Kurs', BERND, 'DELETE', 'k/A1');
await pruefe(false, 'Anna übernimmt Altbestand ohne owner', ANNA, 'PUT', 'k/ALT/meta/owner', ANNA);
await pruefe(true, 'Admin trägt sich beim Altbestand ein', ADMIN, 'PUT', 'k/ALT/meta/owner', ADMIN);
await pruefe(true, 'Admin ändert Annas Kurs', ADMIN, 'PUT', 'k/A1/meta/name', 'Admin');

await pruefe(true, 'Anna trägt ihren Kurs ins Verzeichnis ein', ANNA, 'PUT', 'verz/anna/A1', E);
await pruefe(false, 'Anna trägt fremden Kurs bei sich ein', ANNA, 'PUT', 'verz/anna/ALT', E);
await pruefe(false, 'Bernd schreibt in Annas Verzeichnis', BERND, 'PUT', 'verz/anna/A1', E);
await pruefe(false, 'Bernd trägt Annas Kurs bei sich ein', BERND, 'PUT', 'verz/bernd/A1', E);
await pruefe(true, 'Admin schreibt in Annas Verzeichnis', ADMIN, 'PUT', 'verz/anna/A1', E);
await pruefe(true, 'Anna liest ihr Verzeichnis', ANNA, 'GET', 'verz/anna');
await pruefe(false, 'Bernd liest Annas Verzeichnis', BERND, 'GET', 'verz/anna');
await pruefe(false, 'Anna liest alle Verzeichnisse', ANNA, 'GET', 'verz');
await pruefe(true, 'Admin liest alle Verzeichnisse', ADMIN, 'GET', 'verz');
await pruefe(false, 'Anna liest das alte Verzeichnis', ANNA, 'GET', 'kurse');
await pruefe(true, 'Admin liest das alte Verzeichnis', ADMIN, 'GET', 'kurse');

// Spielbetrieb der Studierenden bleibt wie bisher
await pruefe(true, 'Gast liest einen Kurs über den Code', GAST, 'GET', 'k/A1');
await pruefe(false, 'Gast ändert den Kurs', GAST, 'PUT', 'k/A1/meta/name', 'x');
await pruefe(false, 'Gast lost, solange das Losen zu ist', GAST, 'PUT', 'k/A1/los/abc', 3);
await ruf('owner', 'PATCH', 'k/A1/meta', { los: true, offen: true, ze: 'ze4', karte: 'k1', spiel: { ze4: 's1' } });
await pruefe(true, 'Gast lost, wenn das Losen offen ist', GAST, 'PUT', 'k/A1/los/abc', 3);
await pruefe(true, 'Gast meldet für Tisch 2', GAST, 'PUT', 'k/A1/in/ze4/s1/k1/2', { sel: 'rot', at: { '.sv': 'timestamp' } });
await pruefe(false, 'Gast meldet doppelt', GAST, 'PUT', 'k/A1/in/ze4/s1/k1/2', { sel: 'gelb', at: { '.sv': 'timestamp' } });

await pruefe(true, 'Anna löscht ihren Verzeichniseintrag', ANNA, 'DELETE', 'verz/anna/A1');
await pruefe(true, 'Anna löscht ihren Kurs', ANNA, 'DELETE', 'k/A1');
await pruefe(true, 'Bernd legt seinen Kurs an', BERND, 'PUT', 'k/B1/meta', kurs(BERND).meta);
await pruefe(true, 'Admin sperrt Bernd', ADMIN, 'DELETE', 'lehrkraefte/bernd');
await pruefe(false, 'Bernd ändert nach der Sperre seinen Kurs', BERND, 'PUT', 'k/B1/meta/name', 'x');
await pruefe(false, 'Bernd liest nach der Sperre sein Verzeichnis', BERND, 'GET', 'verz/bernd');
await pruefe(true, 'Admin löscht Bernds Kurs', ADMIN, 'DELETE', 'k/B1');
console.log(`${gut} ok, ${schlecht} Fehler`); process.exit(schlecht ? 1 : 0);
