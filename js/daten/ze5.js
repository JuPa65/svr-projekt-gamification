// ZE 5 „Der Türsteher“: Grundrechtsfähigkeit und Grundrechtsmündigkeit.
// Öffentliche Daten: Phasenplan, Spiele, Karten. Die Lösungen stehen NICHT hier, sondern verschlüsselt in js/loesung.enc.js.
// Quelle: 2026-11-24_SVR_ZE05_Grundrechtsfaehigkeit_Lehrskript.docx und _Uebungen.docx. Inhalte nicht eigenmächtig ändern.

const AMPEL_TURNIER = [
  { id: 'gruen', text: 'Grün: darf rein' },
  { id: 'gelb', text: 'Gelb: darf nur über eine andere Tür' },
  { id: 'rot', text: 'Rot: darf nicht rein' },
];

export const ZE5 = {
  id: 'ze5',
  kurz: 'ZE 5',
  titel: 'Der Türsteher',
  thema: 'Grundrechtsfähigkeit und Grundrechtsmündigkeit',
  farbe: '#22d3ee',

  // Phasenplan: [von Minute, bis Minute, Name, Spiel (falls eines dazugehört)]
  phasen: [
    [0, 2, 'Ankommen'],
    [2, 8, 'Einstieg: Die Tür zu Art. 8', 'einstieg'],
    [8, 10, 'Übergang'],
    // Entscheidung Jürgen 09.12.2026: Teil 1 von 8 auf 12 Minuten, dafür Turnier nur mit Karten 1 bis 5 (Kürzungsreserve des Lehrskripts)
    [10, 22, 'Teil 1: Infotexte A bis D'],
    [22, 34, 'Teil 2: Türsteher-Check'],
    [34, 37, 'Übergang'],
    [37, 45, 'Turnier: Personenkarten 1 bis 5', 'turnier'],
    [45, 50, 'Pause'],
    [50, 53, 'Fragefenster', 'einstieg'],
    [53, 55, 'Übergang'],
    [55, 61, 'Infotext E: Mündigkeit'],
    [61, 71, 'Teil 3: Fälle 1 bis 4 in Paaren', 'faelle'],
    [71, 78, 'Auswertung der Fälle', 'faelle'],
    [78, 80, 'Fragefenster'],
    [80, 82, 'Scharnierfrage', 'scharnier'],
    [82, 87, 'Exit-Ticket'],
    [87, 90, 'Abschluss: Siegertisch'],
  ],

  // Reihenfolge der Spiele in Konsole und Punktetabelle
  reihenfolge: ['einstieg', 'turnier', 'bonus', 'faelle', 'scharnier', 'extra'],

  spiele: {
    // Tipps ohne Punkte. Die Tische tippen vor der Erarbeitung, nach der Pause stehen Tipp und Auflösung nebeneinander.
    einstieg: {
      art: 'tipp',
      titel: 'Einstieg: Wer darf rein?',
      tuer: 'Art. 8 GG: Versammlung',
      auftrag: 'Vor dieser Tür steht Art. 8 GG. Wer darf hinein? Je Person 20 Sekunden beraten, dann eine Karte wählen.',
      wahl: [
        { id: 'gruen', text: 'Grün: rein' },
        { id: 'gelb', text: 'Gelb: unsicher' },
        { id: 'rot', text: 'Rot: raus' },
      ],
      karten: [
        { id: 'e1', nr: '1', text: 'Hermann D., 45, in Neustadt in Hessen geboren' },
        { id: 'e2', nr: '2', text: 'A., syrischer Staatsangehöriger' },
        { id: 'e3', nr: '3', text: 'F., französische Staatsangehörige' },
        { id: 'e4', nr: '4', text: 'Daniel, 13, in Saarbrücken geboren' },
        { id: 'e5', nr: '5', text: 'Ava, 14, afghanische Staatsangehörige' },
        { id: 'e6', nr: '6', text: 'Stadt Saarlouis' },
      ],
    },

    // Karte für Karte: Lehrkraft schaltet frei, Tische tippen, Lehrkraft bestätigt, Auflösung am Beamer.
    turnier: {
      art: 'einzeln',
      titel: 'Türsteher-Turnier',
      auftrag: 'Wer darf durch die Tür? 20 Sekunden beraten, dann die Farbe antippen und melden.',
      sekunden: 100,
      punkte: { richtig: 1, begruendung: 1 },
      wahl: AMPEL_TURNIER,
      karten: [
        { id: 'p1', nr: '1', tuer: 'Art. 8 Abs. 1 GG (Versammlung)', text: 'A., syrischer Staatsangehöriger, will eine Versammlung gegen Abschiebungen veranstalten.' },
        { id: 'p2', nr: '2', tuer: 'Art. 8 Abs. 1 GG (Versammlung)', text: 'F., französische Staatsangehörige, will eine Gedenkversammlung für die Opfer der Pariser Anschläge von 2015 veranstalten.' },
        { id: 'p3', nr: '3', tuer: 'Art. 13 Abs. 1 GG (Wohnung)', text: 'Die SicherGuard GmbH mit Sitz in München wehrt sich gegen die Durchsuchung ihrer Geschäftsräume.' },
        { id: 'p4', nr: '4', tuer: 'Art. 12 Abs. 1 GG (Beruf)', text: 'Die Flughafen AG, deren Aktien mehrheitlich Land und Stadt halten, wehrt sich gegen eine Auflage.' },
        { id: 'p5', nr: '5', tuer: 'Art. 14 Abs. 1 GG (Eigentum)', text: 'Die Stadt Saarlouis wehrt sich gegen ein Landesgesetz, das ihr Grundstück betrifft.' },
        // Karten 6 (Rundfunk) und 7 (Universität) stehen nur noch auf dem Lösungsblatt, Entscheidung Jürgen 09.12.2026
      ],
    },

    // Bonuskarten nur bei Restzeit. Punkte wie im Turnier (Vorschlag, von Jürgen zu bestätigen).
    bonus: {
      art: 'einzeln',
      titel: 'Bonuskarten 8 und 9',
      auftrag: 'Wer darf durch die Tür? 20 Sekunden beraten, dann die Farbe antippen und melden.',
      sekunden: 100,
      punkte: { richtig: 1, begruendung: 1 },
      wahl: AMPEL_TURNIER,
      karten: [
        { id: 'p8', nr: '8', tuer: 'Art. 2 Abs. 1 GG (Persönlichkeitsrecht)', text: 'Ein Schauspieler ist vor zehn Jahren gestorben. Ein Roman stellt ihn verächtlich dar.' },
        { id: 'p9', nr: '9', tuer: 'Art. 2 Abs. 2 Satz 1 GG (Leben)', text: 'Ein Kind im fünften Monat der Schwangerschaft.' },
      ],
    },

    // Punkte von Hand. Die Fälle selbst stehen auf dem Fallblatt (Papier).
    faelle: {
      art: 'hand',
      titel: 'Fälle 1 bis 4',
      auftrag: 'Zu zweit: Grundrecht benennen, Türsteher-Check durchgehen, Ergebnis mit Begründung aufschreiben.',
      verteilung: 'Tisch 1 bis 3: Fall 1 und 3. Tisch 4 bis 6: Fall 2 und 4.',
      faelle: [
        { id: 'f1', nr: '1', text: 'Darts-Club' },
        { id: 'f2', nr: '2', text: 'Der spanische Kegelclub' },
        { id: 'f3', nr: '3', text: 'Die Schülerzeitung' },
        { id: 'f4', nr: '4', text: 'Der Erlebnisdemonstrant' },
      ],
      knoepfe: [
        { id: 'blatt', text: 'Fall mit begründetem Ergebnis', punkte: 1, max: 2 },
        { id: 'vortrag', text: 'Vortrag beim Cold Call', punkte: 1 },
      ],
    },

    // Nur Anzeige am Beamer, keine Punkte. Die Studierenden antworten mit den Fingern 1 bis 4.
    scharnier: {
      art: 'anzeige',
      titel: 'Scharnierfrage',
      frage: 'Die Stadt Saarlouis klagt gegen ein Landesgesetz und beruft sich auf ihr Eigentum (Art. 14 GG). Warum ist der persönliche Schutzbereich nicht eröffnet?',
      antworten: [
        'Art. 14 GG schützt nur Menschen.',
        'Als juristische Person des öffentlichen Rechts ist die Stadt grundsätzlich nicht Grundrechtsträgerin, sondern an die Grundrechte gebunden.',
        'Art. 19 Abs. 3 GG gilt nur für Vereine.',
        'Eine Stadt kann kein Eigentum haben.',
      ],
    },

    extra: { art: 'hand', titel: 'Sonderpunkte', knoepfe: [{ id: 'plus', text: 'Sonderpunkt', punkte: 1 }] },
  },
};
