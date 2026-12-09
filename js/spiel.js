// Gemeinsame Regeln für Konsole, Beamer und Team-Seite: Spiele, Punkte, Uhr.
import { ZE5 } from './daten/ze5.js';
import { ZE6 } from './daten/ze6.js';

export const ZEN = { ze5: ZE5, ze6: ZE6 };
export const ZE_IDS = ['ze5', 'ze6'];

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
    { id: 'j', text: 'Joker', punkte: -1, max: 1 },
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
// Der Punktestand aus ZE 5 läuft in ZE 6 weiter: in ZE 6 zeigt die Säule die Summe aus beiden.
export const standPunkte = (P, ze, t) => (ze === 'ze6' ? gesamtPunkte(P, t) : zePunkte(P, 'ze5', t));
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
