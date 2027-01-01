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

  // Phasenplan Block 2: [von Minute, bis Minute, Name, Spiel (falls eines dazugehört)]
  // Neu am 15.12.2026 (Auftrag Jürgen: ZE 4 bis 6 in 2 mal 90 Minuten, Infoblätter vorab gelesen):
  // Infotexte F und G nur noch als Auffrischen, Blitzfragen, Verzichts-Check und Exit-Ticket (Papier) gestrichen,
  // Fallgericht mit Sachverhalt auf den Geräten, Positionslinie als Fingerabfrage am Beamer, Finale mit Siegerehrung.
  // Fassung V2: ganzer Block 2 (90 Minuten) mit Zusammenfassung ZE 4 bis 6 und Übersicht der Sicherungsblätter.
  phasen: [
    [0, 3, 'Aufbau und Einwahl per QR-Code'],
    [3, 5, 'Spielregeln: Fallgericht'],
    [5, 8, 'Auffrischen: Infoblatt Grundrechtsverzicht'],
    [8, 16, 'Fallgericht: Rollen vorbereiten', 'gericht'],
    [16, 26, 'Fallgericht: Verhandlung Fall a und b', 'gericht'],
    [26, 29, 'Puffer und Fragen'],
    [29, 31, 'Auffrischen: Infoblatt Sonderstatus'],
    [31, 37, 'Dienst-Check', 'dienst'],
    [37, 41, 'Auflösung Dienst-Check mit Normen', 'dienst'],
    [41, 46, 'Pause'],
    [46, 52, 'Wie weit muss ich gehen? Lage 1 und 2', 'gefahr'],
    [52, 54, 'Scharnierfrage', 'scharnier'],
    [54, 57, 'Sicherung ZE 6'],
    [57, 67, 'Zusammenfassung ZE 4 bis 6: Sicherungsblätter als Übersicht'],
    [67, 72, 'Fragen'],
    [72, 80, 'Puffer'],
    [80, 87, 'Finale: Champion ZE 4 bis 6 und Siegerehrung'],
    [87, 90, 'Abschluss'],
  ],

  // Reihenfolge der Spiele in Konsole und Punktetabelle
  reihenfolge: ['gericht', 'dienst', 'gefahr', 'scharnier', 'extra'],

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

    // Punkte von Hand. Sachverhalte und Normen stehen seit 15.12.2026 auf den Geräten der Tische (kein Fallblatt mehr nötig).
    // Texte unverändert aus 2026-11-24_SVR_ZE06_Verzicht-Sonderstatus_Uebungen.docx, Arbeitsblatt 3. Ausnahme Fall b: Anlass und KCanG-Normen am 01.01.2027 angepasst.
    gericht: {
      art: 'hand',
      titel: 'Fallgericht',
      auftrag: 'Anklage: Der Verzicht ist wirksam. Verteidigung: Der Verzicht ist unwirksam. Gericht: prüft beide Seiten mit den Voraussetzungen aus dem Infoblatt Grundrechtsverzicht und urteilt. Nur Tatsachen aus dem Sachverhalt und die abgedruckten Normen nutzen.',
      faelle: [
        { id: 'a', nr: 'a', text: 'Die Blutentnahme nach einer Trunkenheitsfahrt', anklage: 1, verteidigung: 2, gericht: 3,
          sv: 'Bei einer Verkehrskontrolle nach § 36 Abs. 5 StVO hält Polizeikommissarin K einen Autofahrer an. Er lallt und schwankt beim Aussteigen. Der Atemalkoholtest ergibt einen Wert weit über 0,25 mg/l. K will auf der Dienststelle durch einen Arzt eine Blutprobe entnehmen lassen. Sie fragt: „Sind Sie mit einer Blutentnahme einverstanden?“ Der Fahrer murmelt: „Ja, macht doch, was ihr wollt.“ Ist das ein wirksamer Verzicht auf den Schutz der körperlichen Unversehrtheit (Art. 2 Abs. 2 Satz 1 GG)? Was gilt, wenn nicht?',
          normen: [
            ['§ 81a Abs. 1 StPO', 'Eine körperliche Untersuchung des Beschuldigten darf zur Feststellung von Tatsachen angeordnet werden, die für das Verfahren von Bedeutung sind. Zu diesem Zweck sind Entnahmen von Blutproben … ohne Einwilligung des Beschuldigten zulässig, wenn kein Nachteil für seine Gesundheit zu befürchten ist.'],
            ['§ 81a Abs. 2 StPO', 'Die Anordnung steht dem Richter, bei Gefährdung des Untersuchungserfolges durch Verzögerung auch der Staatsanwaltschaft und ihren Ermittlungspersonen (§ 152 des Gerichtsverfassungsgesetzes) zu. Die Entnahme einer Blutprobe bedarf abweichend von Satz 1 keiner richterlichen Anordnung, wenn bestimmte Tatsachen den Verdacht begründen, dass eine Straftat nach … § 316 des Strafgesetzbuchs begangen worden ist.'],
          ] },
        { id: 'b', nr: 'b', text: 'Die „freiwillige“ Wohnungsdurchsuchung', anklage: 4, verteidigung: 5, gericht: 6,
          sv: 'Bei einem anderen Einsatz zeigt ein Nachbar an, dass in einer Wohnung seines Mehrparteienhauses seit Wochen Jugendliche ein und aus gehen und dort Cannabis kaufen. Sie klopfen an dieser Wohnung: „Polizei A-Stadt, Polizeikommissar XY.“ Ein Mann öffnet. Er wirkt sehr schläfrig und desorientiert. Auf die Anzeige angesprochen, bestreitet er, Cannabis zu verkaufen, und sagt: „Dann sehen Sie doch selbst nach.“ Ist das ein wirksamer Verzicht auf den Schutz der Wohnung (Art. 13 Abs. 1 GG)?',
          normen: [
            ['Art. 13 Abs. 2 GG', 'Durchsuchungen dürfen nur durch den Richter, bei Gefahr im Verzuge auch durch die in den Gesetzen vorgesehenen anderen Organe angeordnet und nur in der dort vorgeschriebenen Form durchgeführt werden.'],
            ['§ 2 Abs. 1 Nr. 4 und 7 KCanG', 'Es ist verboten, … mit Cannabis Handel zu treiben, … Cannabis abzugeben oder weiterzugeben …'],
            ['§ 3 Abs. 2 KCanG (sinngemäß)', 'Erwachsenen ist an ihrem Wohnsitz oder gewöhnlichen Aufenthalt der Besitz von bis zu 50 Gramm Cannabis und bis zu drei lebenden Cannabispflanzen erlaubt.'],
            ['§ 34 Abs. 1 Nr. 4 und 7 KCanG', 'Mit Freiheitsstrafe bis zu drei Jahren oder Geldstrafe wird bestraft, wer … entgegen § 2 Absatz 1 Nummer 4 mit Cannabis Handel treibt, … entgegen § 2 Absatz 1 Nummer 7 Cannabis ab- oder weitergibt …'],
            ['§ 105 Abs. 1 Satz 1 StPO', 'Durchsuchungen dürfen nur durch den Richter, bei Gefahr im Verzug auch durch die Staatsanwaltschaft und ihre Ermittlungspersonen (§ 152 des Gerichtsverfassungsgesetzes) angeordnet werden.'],
          ] },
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

    // Positionslinie „Wie weit muss ich gehen?“ ohne Kreppband: Lagen am Beamer und auf den Geräten, Antwort mit den Fingern 1 bis 5.
    // Lagen und Pole 1 und 5 unverändert aus den Übungen ZE 6, Übung 4. Auflösung mündlich mit Lösung L4.
    gefahr: {
      art: 'anzeige',
      titel: 'Wie weit muss ich gehen?',
      frage: 'Lage 1: Sie sollen als Einsatzbeamter eine Schlägerei zwischen rivalisierenden Fußballfans in unmittelbarer Nähe beenden. Lage 2: Sie sind mit Ihrem Streifenpartner das erste Einsatzkommando an einem Tatort, an dem gerade eine Amoktat geschieht. Welche Gefahr müssen Sie hinnehmen?',
      antworten: ['Keine eigene Gefahr hinnehmen', 'Position 2', 'Position 3', 'Position 4', 'Jede Gefahr hinnehmen'],
      hinweis: 'Erst Lage 1, dann Lage 2: alle zeigen gleichzeitig mit den Fingern 1 bis 5. Je Position eine Person befragen.',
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
