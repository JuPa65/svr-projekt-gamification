// Sechs Tische im Arena-Stil: Vereinsname (je Kurs änderbar), Kürzel, Farbe, Schriftfarbe auf der Farbe, Wappen.
export const IDS = [1, 2, 3, 4, 5, 6];
export const TISCHE = {
  1: { name: 'FC Waage', kurz: 'FCW', farbe: '#22d3ee', auf: '#04121a' },
  2: { name: 'SV Paragraf', kurz: 'SVP', farbe: '#f0379b', auf: '#ffffff' },
  3: { name: 'TuS Schild', kurz: 'TUS', farbe: '#a3e635', auf: '#0b1400' },
  4: { name: 'Eintracht Säule', kurz: 'EIS', farbe: '#fb923c', auf: '#1a0a00' },
  5: { name: 'SC Stern', kurz: 'SCS', farbe: '#a78bfa', auf: '#0e0620' },
  6: { name: 'VfB Hammer', kurz: 'VFB', farbe: '#facc15', auf: '#1a1300' },
};

// Symbole: Waage, Paragraf, Schild, Säule, Stern, Richterhammer
const SYM = [
  '<path d="M20 5v29M9 34h22M7 11h26" stroke="currentColor" stroke-width="3" fill="none"/><path d="M7 11l-5 11h10zM33 11l-5 11h10z" fill="currentColor"/><circle cx="20" cy="6" r="3" fill="currentColor"/>',
  '<text x="20" y="32" text-anchor="middle" font-size="34" font-family="Georgia,serif" font-weight="700" fill="currentColor">§</text>',
  '<path d="M20 3l14 5v11c0 9-6 14-14 18C12 33 6 28 6 19V8z" fill="currentColor"/><path d="M20 9v22" stroke="#06080d" stroke-width="3"/>',
  '<path d="M5 6h30l-3 5H8zM8 31h24v3H8zM5 35h30v3H5z" fill="currentColor"/><path d="M11 13h4v17h-4zM18 13h4v17h-4zM25 13h4v17h-4z" fill="currentColor"/>',
  '<path d="M20 3l4.9 10.3 11.1 1.4-8.2 7.7 2.1 11.1L20 28l-9.9 5.5 2.1-11.1L4 14.7l11.1-1.4z" fill="currentColor"/>',
  '<path d="M8 13l9-9 8 8-9 9z" fill="currentColor"/><path d="M17 17l15 15" stroke="currentColor" stroke-width="4"/><path d="M4 36h18" stroke="currentColor" stroke-width="3"/>',
];

export const tischName = (meta, t) => meta?.teams?.[t] || TISCHE[t].name;

export function wappen(t) {
  const { farbe, kurz } = TISCHE[t];
  return `<svg viewBox="0 0 64 76" aria-hidden="true"><path d="M32 2 62 10v26c0 20-13 32-30 38C15 68 2 56 2 36V10z" fill="${farbe}"/><path d="M32 8 56 14v22c0 16-10 26-24 31C18 62 8 52 8 36V14z" fill="#06080d" opacity=".88"/><text x="32" y="24" text-anchor="middle" font-family="Saira Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="12" letter-spacing="1" fill="${farbe}">${kurz}</text><g transform="translate(18 28) scale(.7)" style="color:${farbe}">${SYM[t - 1]}</g></svg>`;
}
