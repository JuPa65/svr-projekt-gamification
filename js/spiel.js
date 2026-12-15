// Gemeinsame Regeln für Konsole, Beamer und Team-Seite: Spiele, Punkte, Uhr.
import { ZE4 } from './daten/ze4.js';
import { ZE5 } from './daten/ze5.js';
import { ZE6 } from './daten/ze6.js';

export const ZEN = { ze4: ZE4, ze5: ZE5, ze6: ZE6 };
export const ZE_IDS = ['ze4', 'ze5', 'ze6'];
export const ERSTE_ZE = ZE_IDS[0];
// Für Überschriften: „ZE 4 bis 6“
export const ZE_SPANNE = 'ZE ' + ZE_IDS[0].slice(2) + ' bis ' + ZE_IDS[ZE_IDS.length - 1].slice(2);

// Knöpfe, mit denen die Lehrkraft in einem Spiel Punkte vergibt. Jeder Knopf zählt in einem eigenen Feld.
export function knoepfe(sp) {
  if (!sp) return [];
  if (sp.knoepfe) return sp.knoepfe;
  if (sp.art === 'einzeln') return [
    { id: 'r', text: 'Richtige Karte', punkte: sp.punkte.richtig, max: sp.karten.length },
    { id: 'b', text: 'Richtige Begründung', punkte: sp.punkte.begruendung },
  ];
  if (sp.art === 'rennen') return [
    { id: 'platz', text: 'Platzpunkt von Hand', punkte: 1, max: sp.platzpunkte[0] },
    { id: 'b', text: sp.bonus.text, punkte: sp.bonus.punkte },
    { id: 'j', text: 'Joker (Tipp der Lehrkraft)', punkte: -1, max: 1 }, // Entscheidung Jürgen 15.12.2026: Joker gilt, einmal je Runde
  ];
  return [];
}
export const hatPunkte = sp => knoepfe(sp).length > 0;
export const erstesSpiel = ze => ZEN[ze].reihenfolge.find(s => hatPunkte(ZEN[ze].spiele[s]));

// Punkte liegen unter p/{ze}/{spiel}/{tisch}/{knopf} als Zahl. Die Summe aller Felder ist der Stand.
const summe = o => Object.values(o || {}).reduce((a, b) => a + (Number(b) || 0), 0);
export const spielPunkte = (P, ze, s, t) => summe(P?.[ze]?.[s]?.[t]);
export const zePunkte = (P, ze, t) => ZEN[ze].reihenfolge.reduce((a, s) => a + spielPunkte(P, ze, s, t), 0);
export const gesamtPunkte = (P, t) => ZE_IDS.reduce((a, ze) => a + zePunkte(P, ze, t), 0);
// Der Punktestand läuft von ZE 4 über ZE 5 in ZE 6 weiter: die Säule zeigt die Summe bis zur aktuellen ZE.
export const standPunkte = (P, ze, t) => ZE_IDS.slice(0, ZE_IDS.indexOf(ze) + 1).reduce((a, z) => a + zePunkte(P, z, t), 0);
// ---------- Kacheln für Auflösungen: Buchstabe mit Bedeutung, farbig ----------
// Bewertung einer Wahl g gegen die Lösungsliste ok: erste Lösung grün, weitere vertretbare gelb, sonst rot
export const bewerte = (ok, g) => (!g ? 'leer' : ok?.[0] === g ? 'ok' : ok?.includes(g) ? 'alt' : 'f');
const KF = { ok: ['#16a34a', '#fff'], alt: ['#eab308', '#111'], f: ['#dc2626', '#fff'], leer: ['#374151', '#fff'], neutral: ['#1e3a5f', '#fff'] };
const ent = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Kachel: id = Buchstabe, text = Bedeutung („A: …“ wird ohne den Buchstaben gezeigt), art = ok | alt | f | leer | neutral
export function kachel(id, text, art = 'neutral', klein = false) {
  const [bg, fg] = KF[art] || KF.neutral, t = String(text || '').replace(/^[A-Z]:\s*/, '');
  return `<span style="display:inline-flex;align-items:center;gap:8px;background:${bg};color:${fg};border-radius:8px;padding:${klein ? '3px 8px' : '6px 12px'};margin:2px 4px 2px 0;font-size:${klein ? '14px' : '17px'};line-height:1.25;vertical-align:middle"><b style="font-size:${klein ? '16px' : '22px'}">${ent(id || '–')}</b>${t ? `<span>${ent(t)}</span>` : ''}</span>`;
}
export const rang = (werte, w) => 1 + werte.filter(x => x > w).length;
// Alle Spiele mit Punkten als [ze, spiel], für Punktetabelle und Druck
export const spalten = () => ZE_IDS.flatMap(ze => ZEN[ze].reihenfolge.filter(s => hatPunkte(ZEN[ze].spiele[s])).map(s => [ze, s]));
// Führung: Tischnummer, 'gleich' bei mehreren an der Spitze, null ohne Punkte
export function fuehrt(ids, werte) {
  const best = Math.max(...werte); if (best <= 0) return null;
  const w = ids.filter((t, i) => werte[i] === best); return w.length === 1 ? w[0] : 'gleich';
}
// ---------- Eingaben der Tische ----------
// Ablage: in/{ze}/{spiel}/{slot}/{tisch} schreiben die Tische, v/{ze}/{spiel}/{slot}/{tisch} schreibt nur die Lehrkraft.
// slot: bei „einzeln“ die Karte, bei „rennen“ 'r', bei „tipp“ 't'.
// meta.offen: Eingabe frei. meta.karte: aktuelle Karte (einzeln). meta.aufl: Auflösung, die die Lehrkraft freigegeben hat.
export const slotVon = (sp, meta) => (sp?.art === 'einzeln' ? meta?.karte || null : sp?.art === 'rennen' ? 'r' : sp?.art === 'tipp' ? 't' : null);
export const WAHLFARBE = { gruen: '#22c55e', gelb: '#facc15', rot: '#ef4444' };
// Rennen: offene Fertigmeldungen in Reihenfolge (ohne schon richtig gewertete und ohne Meldungen vor dem letzten Urteil)
export function schlange(inSlot, vSlot) {
  return Object.entries(inSlot || {}).filter(([t, i]) => i?.at && vSlot?.[t]?.st !== 'ok' && i.at > (vSlot?.[t]?.t || 0))
    .sort((a, b) => a[1].at - b[1].at).map(([t, i]) => ({ ...i, t: Number(t) }));
}
// Einzeln: alle Meldungen zu einer Karte in Reihenfolge
export const meldungen = inSlot => Object.entries(inSlot || {}).filter(([, i]) => i?.at).sort((a, b) => a[1].at - b[1].at).map(([t, i]) => ({ ...i, t: Number(t) }));
export const okAnzahl = vSlot => Object.values(vSlot || {}).filter(v => v?.st === 'ok').length;

// Datum aus dem Eingabefeld (JJJJ-MM-TT) deutsch anzeigen
export const datum = d => (d ? d.split('-').reverse().join('.') : '');

// Uhr je ZE unter meta/uhr/{ze}: { i: Phase, lauf, rest (s), ende (ms), q: Kurzwecker (s), pr: Rest der Phase }
export const dauer = p => (p[1] - p[0]) * 60;
export const uhrVon = (meta, ze) => meta?.uhr?.[ze] || { i: 0, lauf: false, rest: dauer(ZEN[ze].phasen[0]) };
export const uhrRest = (u, jetzt) => (u.lauf ? (u.ende - jetzt) / 1000 : u.rest);
export const fmt = s => { const n = Math.abs(Math.ceil(s)); return (s < 0 ? '+' : '') + String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); };
