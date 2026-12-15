// ZE 5 „Der Türsteher“: Grundrechtsfähigkeit und Grundrechtsmündigkeit.
// Öffentliche Daten: Phasenplan, Spiele, Karten. Die Lösungen stehen NICHT hier, sondern verschlüsselt in js/loesung.enc.js.
// Quelle: 2026-11-24_SVR_ZE05_Grundrechtsfaehigkeit_Lehrskript.docx und _Uebungen.docx. Inhalte nicht eigenmächtig ändern.

// Knopftexte ohne Doppelpunkt: Die Seiten zeigen den Text bis zum ersten Doppelpunkt. Entscheidung Jürgen 09.12.2026.
const AMPEL = [
  { id: 'gruen', text: 'Rein' },
  { id: 'gelb', text: 'Andere Tür' },
  { id: 'rot', text: 'Bleibt draußen' },
];
const AMPEL_TURNIER = AMPEL;

export const ZE5 = {
  id: 'ze5',
  kurz: 'ZE 5',
  titel: 'Der Türsteher',
  thema: 'Grundrechtsfähigkeit und Grundrechtsmündigkeit',
  farbe: '#22d3ee',

  // Phasenplan Block 1, zweite Hälfte: [von Minute, bis Minute, Name, Spiel (falls eines dazugehört)]
  // Neu am 15.12.2026 (Auftrag Jürgen: ZE 4 bis 6 in 2 mal 90 Minuten, Infoblätter vorab gelesen):
  // Lesephasen A bis E nur noch als Auffrischen, Türsteher-Check und Exit-Ticket (Papier) gestrichen,
  // Einstieg ohne Punkte aus dem Plan genommen (bleibt als Spiel abrufbar), Bonuskarten im Puffer.
  // Fassung V2: Block 1, Minute 48 bis 90 (in der Konsole 0 bis 42).
  phasen: [
    [0, 2, 'Spielregeln: Turnier Karte für Karte'],
    [2, 4, 'Auffrischen: Infoblätter Grundrechtsfähigkeit und Grundrechtsmündigkeit'],
    [4, 16, 'Türsteher-Turnier: Personenkarten 1 bis 5', 'turnier'],
    [16, 23, 'Fälle 1 bis 4 zu zweit', 'faelle'],
    [23, 29, 'Auswertung der Fälle', 'faelle'],
    [29, 31, 'Scharnierfrage', 'scharnier'],
    [31, 34, 'Sicherung ZE 5'],
    [34, 38, 'Puffer oder Bonuskarten 8 und 9', 'bonus'],
    [38, 42, 'Fragen, Zwischenstand, Ende Block 1'],
  ],

  // Reihenfolge der Spiele in Konsole und Punktetabelle
  reihenfolge: ['turnier', 'faelle', 'scharnier', 'bonus', 'einstieg', 'extra'],

  spiele: {
    // Tipps ohne Punkte. Die Tische tippen vor der Erarbeitung, nach der Pause stehen Tipp und Auflösung nebeneinander.
    einstieg: {
      art: 'tipp',
      titel: 'Einstieg: Wer darf rein?',
      kurzthema: 'Grundrechtsfähigkeit', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      // Thema: Überschriften der Infoblätter (Wunsch Jürgen 15.12.2026)
      thema: 'Grundrechtsfähigkeit: Jedermannrechte und Deutschengrundrechte',
      tuer: 'Art. 8 GG: Versammlung',
      auftrag: 'Vor dieser Tür steht Art. 8 GG. Wer darf hinein? Je Person 20 Sekunden beraten, dann eine Karte wählen.',
      wahl: AMPEL,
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
      kurzthema: 'Grundrechtsfähigkeit', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      // Thema: Überschriften der Infoblätter (Wunsch Jürgen 15.12.2026)
      thema: 'Grundrechtsfähigkeit: Jedermannrechte und Deutschengrundrechte · Juristische Personen des Privatrechts · Juristische Personen des öffentlichen Rechts',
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
      kurzthema: 'Grundrechtsfähigkeit', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      // Thema: Überschriften der Infoblätter (Wunsch Jürgen 15.12.2026)
      thema: 'Grundrechtsfähigkeit: Beginn und Ende des Grundrechtsschutzes',
      auftrag: 'Wer darf durch die Tür? 20 Sekunden beraten, dann die Farbe antippen und melden.',
      sekunden: 100,
      punkte: { richtig: 1, begruendung: 1 },
      wahl: AMPEL_TURNIER,
      karten: [
        { id: 'p8', nr: '8', tuer: 'Art. 2 Abs. 1 GG (Persönlichkeitsrecht)', text: 'Ein Schauspieler ist vor zehn Jahren gestorben. Ein Roman stellt ihn verächtlich dar.' },
        { id: 'p9', nr: '9', tuer: 'Art. 2 Abs. 2 Satz 1 GG (Leben)', text: 'Ein Kind im fünften Monat der Schwangerschaft.' },
      ],
    },

    // Punkte von Hand. Die Sachverhalte stehen seit 15.12.2026 auf den Geräten der Tische (kein Fallblatt mehr nötig).
    // Texte unverändert aus 2026-11-24_SVR_ZE05_Grundrechtsfaehigkeit_Uebungen.docx, Arbeitsblatt 8.
    faelle: {
      art: 'hand',
      titel: 'Fälle 1 bis 4',
      kurzthema: 'Grundrechtsfähigkeit und -mündigkeit', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      // Thema: Überschriften der Infoblätter (Wunsch Jürgen 15.12.2026)
      thema: 'Grundrechtsfähigkeit: Jedermannrechte und Deutschengrundrechte · Grundrechtsmündigkeit: Die flexible Altersgrenze',
      auftrag: 'Zu zweit: Grundrecht benennen, prüfen, wer Träger ist und ob die Person das Grundrecht selbst ausüben kann, Ergebnis mit Begründung festhalten. Am Tisch übernimmt ein Paar den ersten, ein anderes Paar den zweiten Fall.',
      verteilung: 'Tisch 1 bis 3: Fall 1 und 3. Tisch 4 bis 6: Fall 2 und 4.',
      faelle: [
        { id: 'f1', nr: '1', text: 'Darts-Club', tische: [1, 2, 3], sv: 'Der 45-jährige Hermann D. möchte mit Freunden einen Darts-Club gründen. Vereinslokal soll die Gaststätte „Zur Bierquelle“ in seiner Geburtsstadt Neustadt in Hessen werden.' },
        { id: 'f2', nr: '2', text: 'Der spanische Kegelclub', tische: [4, 5, 6], sv: 'Der 45-jährige Miguel X. ist spanischer Staatsbürger und lebt seit fünf Jahren in Saarbrücken. Er will einen Verein gründen, um die Sportart Bolo Palma bekannter zu machen.' },
        { id: 'f3', nr: '3', text: 'Die Schülerzeitung', tische: [1, 2, 3], sv: 'Die 14-jährige afghanische Staatsbürgerin Ava ist vor zwei Jahren nach Deutschland geflüchtet und besucht eine Schule in Saarlouis. Sie will eine Schülerzeitung über Geschichten geflüchteter Kinder herausgeben. Den Aufbau hat sie mit einem Lehrer besprochen, den Druck über den Hausmeister organisiert, die Kosten übernimmt der Schulverein.' },
        { id: 'f4', nr: '4', text: 'Der Erlebnisdemonstrant', tische: [4, 5, 6], sv: 'Daniel ist 13 Jahre alt, in Saarbrücken geboren und aufgewachsen. Seit Wochen verfolgt er im Netz Videos von brennenden Barrikaden und Zusammenstößen mit der Polizei. Als in Saarbrücken eine Demonstration und eine Gegenkundgebung angekündigt werden, will er unbedingt teilnehmen, egal bei welcher.' },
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
      kurzthema: 'Grundrechtsfähigkeit', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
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
