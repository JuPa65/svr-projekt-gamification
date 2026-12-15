// ZE 4 „Grundrechte im Einsatz“: Geltungsbereich, Drittwirkung, Schutz und Sicherung der Grundrechte.
// Öffentliche Daten: Phasenplan, Spiele, Karten. Die Lösungen stehen NICHT hier, sondern im Klartext nur im Projektordner
// (…_Loesungen_ZE04-06_nicht_auf_GitHub_V2.json) und verschlüsselt in js/loesung.enc.js.
// Quelle: 2026-12-07_SVR_ZE04_Rankingspiel_Inhalte.json (rechtlich geprüft), dazu neu am 15.12.2026:
// Lüth-Karte (BVerfGE 7, 198) und Bestimmtheits-Karte (BVerfG 1 BvR 668/04). Diese beiden Karten von Jürgen bestätigen lassen.
// Kürzel der Karten sind absichtlich neutral, die Reihenfolge ist gemischt: die Datei ist öffentlich und darf die Lösung nicht verraten.

// Gemeinsame Regeln der drei Runden (Vorschlag 15.12.2026, von Jürgen zu bestätigen)
const RUNDE = { platzpunkte: [6, 5, 4, 3, 2, 1], strafeSek: 60, toleranz: 1, bonus: { text: 'Richtige Begründung in der Auflösung', punkte: 1 } };

export const ZE4 = {
  id: 'ze4',
  kurz: 'ZE 4',
  titel: 'Grundrechte im Einsatz',
  thema: 'Geltungsbereich, Drittwirkung, Schutz und Sicherung der Grundrechte',
  farbe: '#a3e635',

  // Phasenplan Block 1, Minute 0 bis 48: [von Minute, bis Minute, Name, Spiel (falls eines dazugehört)]
  // Fassung 15.12.2026 V2: 2 mal 90 Minuten für ZE 4 bis 6, mit Aufbau, Regeln, Fragen, Pause und Puffer.
  phasen: [
    [0, 4, 'Aufbau und Einwahl per QR-Code'],
    [4, 7, 'Spielregeln: Kartenrennen'],
    [7, 9, 'Auffrischen: Infoblätter ZE 4'],
    [9, 17, 'Runde 1: Wer ist gebunden? (mit Auflösung)', 'r1'],
    [17, 26, 'Runde 2: Das Einfallstor (mit Auflösung)', 'r2'],
    [26, 28, 'Scharnierfrage: Lüth', 'scharnier'],
    [28, 37, 'Runde 3: Mauersteine im Einsatz (mit Auflösung)', 'r3'],
    [37, 40, 'Sicherung ZE 4'],
    [40, 43, 'Puffer und Fragen'],
    [43, 48, 'Pause'],
  ],

  reihenfolge: ['r1', 'r2', 'scharnier', 'r3', 'extra'],

  spiele: {
    r1: {
      art: 'rennen', ...RUNDE,
      titel: 'Runde 1: Wer ist gebunden?',
      kurzthema: 'Drittwirkung', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      auftrag: 'Wie wirken die Grundrechte in der Situation? Ordnet jede Karte zu: A, B oder C. Dann „Fertig melden“.',
      gruppen: { g: { titel: 'Wirkung', kat: [
        { id: 'A', text: 'A: Unmittelbare Bindung (Staat oder staatlich beherrschtes Unternehmen handelt)' },
        { id: 'B', text: 'B: Unmittelbare Drittwirkung (das GG ordnet die Wirkung zwischen Privaten selbst an)' },
        { id: 'C', text: 'C: Mittelbare Drittwirkung (Private streiten, die Grundrechte wirken über das Zivilrecht)' },
      ] } },
      karten: [
        { id: 'q7', nr: '1', gruppe: 'g', text: 'Die Drohne des Nachbarn: Ein Nachbar lässt seine Drohne über den Garten von Frau K. fliegen und filmt sie beim Sonnenbaden. Frau K. will das vor Gericht verbieten lassen. Wie wirken die Grundrechte in diesem Streit?' },
        { id: 'w2', nr: '2', gruppe: 'g', text: 'Der Platzverweis: Ein Mann verteilt in der Fußgängerzone Flugblätter. Eine Polizeistreife erteilt ihm einen Platzverweis. Wie wirken seine Grundrechte gegenüber der Streife?' },
        { id: 'k9', nr: '3', gruppe: 'g', text: 'Der Bewerbungsbogen: Ein privater Paketdienst fragt im Bewerbungsbogen nach der Gewerkschaftsmitgliedschaft. Wer „ja“ ankreuzt, wird aussortiert. Wie wirkt die Koalitionsfreiheit gegenüber dem Paketdienst?' },
        { id: 'z4', nr: '4', gruppe: 'g', text: 'Die Festhalle: Ein privater Hallenbetreiber storniert den Mietvertrag mit einem Verein, weil ihm dessen politische Meinung nicht gefällt. Der Verein klagt auf Überlassung der Halle. Wie wirken die Grundrechte in diesem Streit?' },
        { id: 'h6', nr: '5', gruppe: 'g', text: 'Das städtische Freibad: Das Freibad wird von einer GmbH betrieben, deren Anteile alle der Stadt gehören. Die GmbH verbietet einer Besucherin, im Burkini zu schwimmen. Wie wirken die Grundrechte der Besucherin gegenüber der GmbH?' },
      ],
    },

    r2: {
      art: 'rennen', ...RUNDE, toleranz: 2, // Jürgen 15.12.2026: in Runde 2 höchstens 2 falsch
      titel: 'Runde 2: Das Einfallstor',
      kurzthema: 'Drittwirkung', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      auftrag: 'Streiten Private, wirken die Grundrechte über die Normen des BGB, vor allem über offene Begriffe (Generalklauseln). Das Gericht muss die Grundrechte dabei als wertsetzende Richtlinien beachten. Welche Norm ist das Einfallstor? Ordnet jede Karte zu, dann „Fertig melden“.',
      gruppen: { g: { titel: 'Norm', kat: [
        { id: 'A', text: 'A: § 138 BGB, „gute Sitten“ (sittenwidriges Rechtsgeschäft ist nichtig)' },
        { id: 'B', text: 'B: § 242 BGB, „Treu und Glauben“' },
        { id: 'C', text: 'C: § 573 BGB, „berechtigtes Interesse“ des Vermieters' },
        { id: 'D', text: 'D: § 626 BGB, „wichtiger Grund“ für die fristlose Kündigung' },
        { id: 'E', text: 'E: §§ 903, 1004 BGB, Eigentum und Unterlassung (darauf stützen die Gerichte das Hausrecht)' },
        { id: 'F', text: 'F: § 823 Abs. 1 BGB, Schadensersatz, „sonstiges Recht“ (zum Beispiel allgemeines Persönlichkeitsrecht)' },
        { id: 'G', text: 'G: § 826 BGB, „gute Sitten“ (vorsätzliche Schädigung)' },
      ] } },
      karten: [
        { id: 'm3', nr: '1', gruppe: 'g', text: 'Die Mahnwache: Eine Gruppe hält auf dem Vorplatz eines privaten Einkaufszentrums eine friedliche Mahnwache. Die Eigentümerin klagt darauf, dass die Gruppe das künftig unterlässt. Worauf stützt die Eigentümerin ihre Klage?' },
        { id: 'x8', nr: '2', gruppe: 'g', text: 'Der Fall Lüth: 1950 ruft Erich Lüth öffentlich dazu auf, einen neuen Film des Regisseurs Veit Harlan zu boykottieren. Produktionsfirma und Verleih des Films ziehen vor Gericht. Das Landgericht Hamburg untersagt Lüth den Boykottaufruf. Auf welche Norm stützt es das Verbot?' },
        { id: 'b5', nr: '3', gruppe: 'g', text: 'Die Bürgschaft: Eine 21-jährige Studentin ohne Einkommen bürgt auf Drängen der Bank für einen Kredit ihres Vaters über 500.000 Euro. Die Bank verlangt später von ihr das Geld. Über welche Norm prüft das Gericht, ob der Vertrag wirksam ist?' },
        { id: 'f2', nr: '4', gruppe: 'g', text: 'Die Fotos: Eine Zeitschrift veröffentlicht heimlich aufgenommene Fotos aus dem Privatleben einer Schauspielerin. Sie verlangt Geld als Entschädigung. Auf welche Norm stützt sie ihren Anspruch?' },
        { id: 'p1', nr: '5', gruppe: 'g', text: 'Die Pflegerin: Eine Altenpflegerin weist in einem Zeitungsinterview sachlich auf den Personalmangel in ihrem privaten Pflegeheim hin. Der Träger kündigt ihr fristlos. Welche Norm ist das Einfallstor?' },
        { id: 'v6', nr: '6', gruppe: 'g', text: 'Die Parteiarbeit: Ein Vermieter kündigt einer Mieterin die Wohnung, weil sie sich in einer Partei engagiert, die ihm nicht gefällt. Sonst gibt es keine Gründe. Welche Norm ist das Einfallstor?' },
      ],
    },

    // Nur Anzeige am Beamer und auf den Geräten, keine Punkte. Antwort mit den Fingern.
    scharnier: {
      art: 'anzeige',
      titel: 'Scharnierfrage: Lüth',
      kurzthema: 'Drittwirkung', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      frage: 'Das Bundesverfassungsgericht im Lüth-Urteil (1958): Wie wirken die Grundrechte, wenn zwei Private vor einem Zivilgericht streiten?',
      antworten: [
        'Unmittelbar: Jeder Private ist wie der Staat an die Grundrechte gebunden.',
        'Gar nicht: Die Grundrechte gelten nur zwischen Bürger und Staat.',
        'Mittelbar: Die Grundrechte enthalten auch eine objektive Wertordnung und wirken vor allem über die Generalklauseln des Zivilrechts.',
        'Nur über eine Verfassungsbeschwerde gegen den privaten Gegner.',
      ],
    },

    r3: {
      art: 'rennen', ...RUNDE,
      titel: 'Runde 3: Mauersteine im Einsatz',
      kurzthema: 'Schutz und Sicherung', // Kurzthema über dem Spielnamen (Wunsch Jürgen 15.12.2026)
      auftrag: 'Das GG schützt die Grundrechte mit festen Mauersteinen. Welcher Stein greift? Gesucht ist jeweils der Mauerstein, der am genauesten passt. Ordnet jede Karte zu, dann „Fertig melden“.',
      gruppen: { g: { titel: 'Mauerstein', kat: [
        { id: 'A', text: 'A: Art. 1 Abs. 3 GG, Bindung aller drei Gewalten' },
        { id: 'B', text: 'B: Art. 19 Abs. 1 Satz 1 GG, kein Einzelfallgesetz' },
        { id: 'C', text: 'C: Art. 19 Abs. 1 Satz 2 GG, Zitiergebot' },
        { id: 'D', text: 'D: Art. 19 Abs. 2 GG, Wesensgehaltsgarantie' },
        { id: 'E', text: 'E: Art. 19 Abs. 4 GG, Rechtsweggarantie' },
        { id: 'F', text: 'F: Art. 79 Abs. 3 GG, Ewigkeitsklausel' },
        { id: 'G', text: 'G: Art. 94 Abs. 1 Nr. 4a GG, Verfassungsbeschwerde' },
        { id: 'H', text: 'H: Bestimmtheitsgrundsatz (rechtsstaatliches Gebot)' },
      ] } },
      karten: [
        { id: 'n4', nr: '1', gruppe: 'g', text: 'Kein Weg zum Gericht: Die Polizei durchsucht die Wohnung von Herrn P. Als er dagegen klagen will, erklärt ihm die Behörde, gegen polizeiliche Maßnahmen gebe es keinen Rechtsbehelf. Welcher Mauerstein widerlegt die Behörde?' },
        { id: 't9', nr: '2', gruppe: 'g', text: 'Das unklare Abhörgesetz: Ein neues Landesgesetz erlaubt der Polizei, Telefongespräche abzuhören, „wenn es der Verhütung künftiger Straftaten dient“. Welche Straftaten, gegen wen und unter welchen Voraussetzungen, sagt das Gesetz nicht. Art. 10 GG ist im Gesetz genannt. Welcher Mauerstein ist verletzt?' },
        { id: 'c2', nr: '3', gruppe: 'g', text: 'Die Lex Verein: Der Landtag beschließt ein Gesetz, das allein dem Verein „Freunde der Freiheit e. V.“ jede Versammlung unter freiem Himmel verbietet. Welcher Mauerstein ist verletzt?' },
        { id: 'y5', nr: '4', gruppe: 'g', text: 'Der Weg nach Karlsruhe: Eine Demonstrantin hat gegen das Verbot ihrer Versammlung alle Instanzen durchlaufen und überall verloren. Sie meint, ihr Grundrecht aus Art. 8 GG sei verletzt. Welcher Mauerstein öffnet ihr den Weg zum Bundesverfassungsgericht?' },
        { id: 'g8', nr: '5', gruppe: 'g', text: 'Das vergessene Grundrecht: Ein neues Landesgesetz erlaubt, Versammlungen unter freiem Himmel an bestimmten Orten zu verbieten. Art. 8 GG wird im Gesetz an keiner Stelle genannt. Welcher Mauerstein ist verletzt?' },
        { id: 'd3', nr: '6', gruppe: 'g', text: 'Die Verfassungsänderung: Bundestag und Bundesrat beschließen mit Zweidrittelmehrheit eine Änderung des GG: Die Würde des Menschen soll in Ausnahmefällen antastbar sein. Welcher Mauerstein stoppt die Änderung?' },
      ],
    },

    extra: { art: 'hand', titel: 'Sonderpunkte', knoepfe: [{ id: 'plus', text: 'Sonderpunkt', punkte: 1 }] },
  },
};
