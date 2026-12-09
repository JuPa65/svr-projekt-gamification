// ZE 6 „Fallgericht“ und „Dienst-Check“: Grundrechtsverzicht und Sonderstatusverhältnisse.
// Öffentliche Daten: Phasenplan, Spiele, Karten. Die Lösungen stehen NICHT hier, sondern verschlüsselt in js/loesung.enc.js.
// Quelle: 2026-11-24_SVR_ZE06_Verzicht-Sonderstatus_Lehrskript.docx und _Uebungen.docx. Inhalte nicht eigenmächtig ändern.
// Der Punktestand aus ZE 5 läuft in ZE 6 weiter.

export const ZE6 = {
  id: 'ze6',
  kurz: 'ZE 6',
  titel: 'Fallgericht',
  thema: 'Grundrechtsverzicht und Sonderstatusverhältnisse',
  farbe: '#f0379b',

  // Phasenplan: [von Minute, bis Minute, Name, Spiel (falls eines dazugehört)]
  phasen: [
    [0, 2, 'Ankommen'],
    [2, 7, 'Blitzfragen: Wiederholung ZE 5', 'blitz'],
    [7, 9, 'Übergang'],
    [9, 17, 'Teil 1: Infotext F'],
    [17, 25, 'Verzichts-Check'],
    [25, 27, 'Übergang'],
    [27, 35, 'Fall vorbereiten'],
    [35, 43, 'Fallgericht', 'gericht'],
    [43, 45, 'Fragefenster'],
    [45, 50, 'Pause'],
    [50, 52, 'Übergang'],
    [52, 60, 'Teil 2: Infotext G'],
    [60, 68, 'Dienst-Check', 'dienst'],
    [68, 78, 'Teil 3: Positionslinie'],
    [78, 80, 'Fragefenster'],
    [80, 82, 'Scharnierfrage', 'scharnier'],
    [82, 87, 'Exit-Ticket'],
    [87, 90, 'Abschluss: Gesamtsieger'],
  ],

  // Reihenfolge der Spiele in Konsole und Punktetabelle
  reihenfolge: ['blitz', 'gericht', 'dienst', 'scharnier', 'extra'],

  spiele: {
    // Punkte von Hand. Die Tische antworten mit Antwortkarten, ein Tisch begründet.
    blitz: {
      art: 'hand',
      titel: 'Blitzfragen ZE 5',
      fragen: [
        { id: 'b1', nr: '1', text: 'Die Stadt Saarlouis beruft sich auf Art. 14 GG. Grün oder rot?' },
        { id: 'b2', nr: '2', text: 'Die Flughafen AG gehört mehrheitlich dem Land. Kann sie sich auf Art. 12 GG berufen?' },
        { id: 'b3', nr: '3', text: 'Was prüfen Sie bei einem 13-Jährigen zusätzlich?' },
      ],
      knoepfe: [
        { id: 'antwort', text: 'Richtige Antwort', punkte: 1, max: 3 },
        { id: 'begruendung', text: 'Begründung', punkte: 1 },
      ],
    },

    // Punkte von Hand. Die Fälle selbst stehen auf dem Fallblatt (Papier).
    gericht: {
      art: 'hand',
      titel: 'Fallgericht',
      auftrag: 'Anklage: Der Verzicht ist wirksam. Verteidigung: Der Verzicht ist unwirksam. Gericht: prüft beide Seiten mit dem Verzichts-Check und urteilt.',
      faelle: [
        { id: 'a', nr: 'a', text: 'Die Blutentnahme nach einer Trunkenheitsfahrt', anklage: 1, verteidigung: 2, gericht: 3 },
        { id: 'b', nr: 'b', text: 'Die „freiwillige“ Wohnungsdurchsuchung', anklage: 4, verteidigung: 5, gericht: 6 },
      ],
      knoepfe: [
        { id: 'urteil', text: 'Gericht: zutreffendes Urteil mit Begründung', punkte: 2, rolle: 'gericht' },
        { id: 'partei', text: 'Überzeugendere Partei', punkte: 1, rolle: 'partei' },
      ],
    },

    // Rennen mit Fertigmeldung wie in der Cybercrime-Übung: Schlange, Richtig oder Fehler, Rückgabe, Sperre, Platzpunkte.
    dienst: {
      art: 'rennen',
      titel: 'Dienst-Check',
      auftrag: 'Ordnet jede Situationskarte zu: A, B oder C. Dann alles eintippen und „Fertig melden“. Die Norm nennt ihr in der Auflösung.',
      platzpunkte: [6, 5, 4, 3, 2, 1],
      strafeSek: 60,
      toleranz: 0, // noch offen, stellt Jürgen ein
      bonus: { text: 'Richtige Norm in der Auflösung', punkte: 1 },
      gruppen: {
        einordnung: {
          titel: 'Einordnung',
          kat: [
            { id: 'A', text: 'A: Eingriff mit gesetzlicher Grundlage' },
            { id: 'B', text: 'B: Eingriff ohne ausreichende Grundlage' },
            { id: 'C', text: 'C: Maßnahme im Betriebsverhältnis, grundsätzlich kein Eingriff' },
          ],
        },
      },
      // Kürzel sind absichtlich neutral: diese Datei ist öffentlich und darf die Lösung nicht verraten.
      karten: [
        { id: 'k4', nr: '1', gruppe: 'einordnung', text: 'Die Anstaltsleitung hält die Briefe eines Strafgefangenen nach einer internen Hausverfügung an. Ein Gesetz gibt es dafür nicht.' },
        { id: 'r7', nr: '2', gruppe: 'einordnung', text: 'Polizeikommissarin P wird innerhalb ihrer Inspektion vom Wechselschichtdienst in die Sachbearbeitung umgesetzt.' },
        { id: 'm2', nr: '3', gruppe: 'einordnung', text: 'Der Dienstherr untersagt Polizeibeamten im Dienst eine großflächige Tätowierung am Hals, also im sichtbaren Bereich, weil sie die amtliche Funktion in den Hintergrund drängt.' },
        { id: 'd9', nr: '4', gruppe: 'einordnung', text: 'Ein Beamter wird angewiesen, seine Wohnung innerhalb einer bestimmten Entfernung von der Dienststelle zu nehmen, weil der Dienst es erfordert.' },
        { id: 't5', nr: '5', gruppe: 'einordnung', text: 'Eltern wollen ihr Kind zu Hause unterrichten. Die Schulbehörde besteht auf dem Schulbesuch nach dem Schulpflichtgesetz.' },
        { id: 'h3', nr: '6', gruppe: 'einordnung', text: 'Ein Gesetz über den Wehrdienst schränkt die Meinungsäußerung von Soldaten während des Dienstes ein.' },
      ],
    },

    // Nur Anzeige am Beamer, keine Punkte. Die Studierenden antworten mit den Fingern 1 bis 4.
    scharnier: {
      art: 'anzeige',
      titel: 'Scharnierfrage',
      frage: 'Eine Strafgefangene darf nach einer bloßen Hausverfügung der Anstaltsleitung keine Tageszeitung beziehen. Was gilt?',
      antworten: [
        'Im Strafvollzug gelten keine Grundrechte.',
        'Der Sonderstatus erlaubt Einschränkungen durch Anstaltsregeln.',
        'Die Grundrechte gelten; einschränken darf sie nur ein Gesetz oder eine Maßnahme aufgrund eines Gesetzes.',
        'Zeitungen sind grundrechtlich nicht geschützt.',
      ],
    },

    extra: { art: 'hand', titel: 'Sonderpunkte', knoepfe: [{ id: 'plus', text: 'Sonderpunkt', punkte: 1 }] },
  },
};
