# CLAUDE.md: SVR Projekt Gamification (Live-Übungen ZE 3 bis 6)

Angelegt am 04.12.2026. Lies diese Datei ganz, bevor du etwas änderst.

WICHTIG: Der vollständige Sachstand (Auftrag, Spiele, Punkte, Quellen, offene Punkte) steht in:
C:\Users\jpaul\OneDrive\01_Privat\92_KI\1 Projekte\A_Unterricht_FHSV\03_Staats- und Verfassungsrecht\00 Claude Erarbeitungen und Gamification\0-SACHSTAND_SVR_Live-Uebungen_ZE03-06.md
Diese Datei ist die Brücke zum Claude-Chat. Den Stand dort fortschreiben (Abschnitt „Stand“, neueste Einträge oben).

## Wer und wofür
Jürgen, Dozent an der FHSV Saarland (Polizeivollzugsdienst). Fach Staats- und Verfassungsrecht. Die Übungen der ZE 3, 4, 5 und 6 bekommen eine Live-Fassung nach dem Vorbild der Cybercrime-Übung „Einsatzbefehl Ermittlung Rückverfolgung“.
* ZE 3: Funktionen der Grundrechte
* ZE 4: Geltungsbereich, Drittwirkung, Schutz und Sicherung der Grundrechte
* ZE 5: Grundrechtsfähigkeit und Grundrechtsmündigkeit („Der Türsteher“)
* ZE 6: Grundrechtsverzicht und Sonderstatus („Fallgericht“, „Dienst-Check“)
Gruppen 25 bis 29 Personen an Tisch 1 bis 6. Eine ZE dauert 90 Minuten einschließlich 5 Minuten Pause nach 45 Minuten. Arbeitsaufträge heißen Teil 1, 2, 3.

## Regeln für Texte und Arbeit
* Deutsch, Anrede „Jürgen“, kurz und knapp.
* Keine Gedankenstriche in Texten, Oberflächen, Dokumenten und Antworten. Bindestrich in Komposita ist erlaubt.
* Keine Fettschrift mit Sternchen. Kein KI-Look, keine wortreichen Erklärungen.
* Umlaute in HTML als Entities oder sauber als UTF-8 mit meta charset.
* Nichts löschen: alte Stände nach `_to_delete` im jeweiligen Ordner.
* Dokumente erst ändern oder neu anlegen, wenn Jürgen „los“ sagt.
* Versionieren: jede neue Fassung eine Version höher (V1, V2 …), Datum vorn im Namen (JJJJ-MM-TT_…).
* Code nur hier in D:\projektcode-gitrepos, nie in OneDrive. Am Ende jeder Sitzung committen und pushen, nach Jürgens OK.
* Nie Kennwörter, E-Mail-Adressen oder Lösungen committen.
* Alles muss auf dem iPad laufen.
* Fachliche Inhalte (Normen, Urteile, Lösungen, Punkteregeln) kommen aus dem Chat und den Übungsdokumenten. Hier werden sie nur technisch umgesetzt, nicht eigenmächtig geändert. Fehlt etwas oder passt etwas nicht: als offene Frage in den Sachstand und Jürgen fragen.
* Rechtliche Aussagen nur mit belegter Primärquelle (Skill rechtspruefung).

## Wo liegt was
* Code (dieses Repo, öffentlich seit 15.12.2026, Pages: https://jupa65.github.io/svr-projekt-gamification/): https://github.com/JuPa65/svr-projekt-gamification
* Projektordner: C:\Users\jpaul\OneDrive\01_Privat\92_KI\1 Projekte\SVR_Projekt_Gamification (später Lösungen im Klartext, nie ins Repo)
* Obsidian: C:\Users\jpaul\OneDrive\01_Privat\92_KI\5_Obsidian-Vault\60_Projekte\SVR_Projekt_Gamification.md
* Unterlagen aus dem Chat: C:\Users\jpaul\OneDrive\01_Privat\92_KI\1 Projekte\A_Unterricht_FHSV\03_Staats- und Verfassungsrecht\00 Claude Erarbeitungen und Gamification
  * `Lehrskripte und Uebungen\ZE_2` bis `ZE_6`: Lehrskripte, Übungen, Spielkarten ZE 3, Lösungsblätter ZE 3
  * `Lehrskripte und Uebungen\Pruefbelege_ZE05-06`: Belege und Gegenprüfung
  * `Applaus_Fuehrungswechsel.mp3`: Ton für Führungswechsel und Siegerehrung
  * Verknüpfungen zu den beiden Punktetafel-Entwürfen (FHSV-Stil, Arena-Stil)
* Vorbild: D:\projektcode-gitrepos\cybercrime-uebung-rueckverfolgung (dort CLAUDE.md lesen, maßgeblich ist der Ordner v2)

## Geplante Architektur (nach Cybercrime-Vorbild, noch nicht umgesetzt)
* Reines HTML und JavaScript (ES-Module), kein Build.
* Team-Seite (iPad oder Laptop, Aufruf per QR-Code), Lehrkraft-Konsole, Beamer-Seite.
* Je ZE ein Datensatz: Phasenplan, Spiele, Karten (öffentlich, ohne Lösung, nicht in Lösungsreihenfolge).
* Speicher: Firebase Realtime Database oder Demo-Modus im Browser.
* Lösungen AES-GCM verschlüsselt im Repo, Klartext nur im Projektordner, Kennwort nur im Sachstand.
* Kurse speichern, Punktestand von ZE 5 in ZE 6 weiterführen, Gesamtwertung mit Siegerehrung, PDF mit Punktestand.
* Töne erst nach Klick einschalten (Browser-Regel). Nicht im Browser-Fenster der Claude-App testen.

## Offen
1. Runden, Karten und Phasenpläne für ZE 3 und 4 aus den Übungsdokumenten ableiten und von Jürgen bestätigen lassen.
2. Firebase-Projekt für SVR gemeinsam mit Jürgen anlegen (er legt Konto, Kennwort und Lehrkraft-Nutzer selbst an).
3. Erledigt 15.12.2026: Repo öffentlich, GitHub Pages. Das alte Repo mit der Proton-Adresse in der Geschichte liegt privat als svr-projekt-gamification-alt-privat. Commits nur mit jupa65@users.noreply.github.com (lokal eingestellt).

## Entschieden von Jürgen am 04.12.2026
* Firebase: eigenes Projekt für SVR, getrennt von cybercrime-uebung-it.
* Beamer-Design: Entwurf 2 Arena-Stil (Jumbotron, Vereinswappen je Tisch, Lauftext), damit sich SVR von der Cybercrime-Fassung unterscheidet. Vorlage: https://claude.ai/artifact/E9eELEy4ZB6P1wvLrEvmmi
* Repo wird öffentlich für GitHub Pages wie bei Cybercrime, Lösungen nur verschlüsselt. Vor der Umstellung prüfen, dass kein Commit Lösungen, Kennwörter oder E-Mail-Adressen enthält.
* Maßgeblich sind in ZE_3 und ZE_4 die Dateien mit Datum im Namen (2026-11-02_SVR_ZE03_…, 2026-11-02_SVR_ZE04_…). Die Doppel ohne Datum liegen in _to_delete.
* Übergabe aus der Sitzung in der Claude-Zentrale: 2026-12-04_Uebergabe_aus_Claude-Zentrale.md in diesem Repo.

## Stand
* 01.01.2027: Eigene Kurse für Kollegen (Weg B, beauftragt am 16.12.2026). Neue Seite konsole.html. Die bisherige Konsole lehrkraft.html bleibt auf Wunsch von Jürgen unverändert, damit er mit den Studierenden weiterspielen kann. Team-Seite, Beamer und Schilder nutzen beide gemeinsam.
  * Daten: k/{kid}/meta/owner = UID der Kursleitung, lehrkraefte/{uid} = Name, verz/{uid}/{kid} = Kursverzeichnis. Das alte Verzeichnis kurse bleibt für die bisherige Konsole.
  * Wer Admin ist, steht nur in den Datenbankregeln. Im Repo bleibt der Platzhalter LEHRKRAFT_UID.
  * Demo: konsole.html?demo ist der Admin, konsole.html?demo&als=anna eine Kollegin. Tests: tools/tests/demo.mjs und tools/tests/regeln.mjs.
* 04.12.2026: Repo, Projektordner und Obsidian-Notiz mit dem Werkzeug „Neues Projekt anlegen“ angelegt. CLAUDE.md angelegt. Noch kein Programmcode.
