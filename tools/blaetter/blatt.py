# Aufruf: python -I blatt.py <text.txt> <vorlage.docx> <ziel.docx> <kopf links> <ZE-Nummer> <fusszeile>
# Baut aus einer Textdatei ein einseitiges Blatt im Format der Infoblaetter.
# Zeilenarten: "# Titel", "## Ueberschrift", "| a | b |" (Tabelle), "Merke: ...", sonst Absatz.
import zipfile, re, sys, os
from xml.sax.saxutils import escape

TEXT, VORLAGE, ZIEL, KOPF, ZE, FUSS = sys.argv[1:7]
RF = '<w:rFonts w:ascii="Arial" w:cs="Arial" w:eastAsia="Arial" w:hAnsi="Arial"/>'


def lauf(t, sz=21, fett=False):
    return '<w:r><w:rPr>%s%s<w:sz w:val="%d"/><w:szCs w:val="%d"/></w:rPr><w:t xml:space="preserve">%s</w:t></w:r>' % (
        RF, '<w:b/><w:bCs/>' if fett else '', sz, sz, escape(t))


def h(t, stufe):
    return '<w:p><w:pPr><w:pStyle w:val="Heading%d"/><w:keepNext/></w:pPr><w:r><w:t xml:space="preserve">%s</w:t></w:r></w:p>' % (stufe, escape(t))


def p(t):
    return '<w:p><w:pPr><w:keepLines/><w:spacing w:after="100" w:before="0"/></w:pPr>%s</w:p>' % lauf(t)


def merke(t):
    rahmen = ''.join('<w:%s w:val="single" w:sz="4" w:space="4" w:color="BFC7D1"/>' % s for s in ('top', 'left', 'bottom', 'right'))
    return ('<w:p><w:pPr><w:keepLines/><w:pBdr>%s</w:pBdr><w:shd w:val="clear" w:color="auto" w:fill="E8EEF4"/>'
            '<w:spacing w:after="120" w:before="80"/></w:pPr>%s%s</w:p>') % (rahmen, lauf('Merke: ', fett=True), lauf(t))


def zelle(t, w, kopf):
    rahmen = ''.join('<w:%s w:val="single" w:color="BFC7D1" w:sz="4"/>' % s for s in ('top', 'left', 'bottom', 'right'))
    shd = '<w:shd w:fill="12304F" w:color="auto" w:val="clear"/>' if kopf else ''
    rpr = RF + ('<w:b/><w:bCs/><w:color w:val="FFFFFF"/>' if kopf else '') + '<w:sz w:val="19"/><w:szCs w:val="19"/>'
    return ('<w:tc><w:tcPr><w:tcW w:type="dxa" w:w="%d"/><w:tcBorders>%s</w:tcBorders>%s<w:tcMar><w:top w:type="dxa" w:w="50"/>'
            '<w:left w:type="dxa" w:w="90"/><w:bottom w:type="dxa" w:w="50"/><w:right w:type="dxa" w:w="90"/></w:tcMar></w:tcPr>'
            '<w:p><w:pPr><w:spacing w:after="30"/></w:pPr><w:r><w:rPr>%s</w:rPr><w:t xml:space="preserve">%s</w:t></w:r></w:p></w:tc>') % (
        w, rahmen, shd, rpr, escape(t))


def tabelle(zeilen):
    n = len(zeilen[0])
    breiten = {2: [2700, 6938], 3: [1900, 3869, 3869]}.get(n) or [9638 // n] * n
    rand = ''.join('<w:%s w:val="single" w:color="auto" w:sz="4"/>' % s for s in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'))
    x = '<w:tbl><w:tblPr><w:tblW w:type="dxa" w:w="9638"/><w:tblBorders>%s</w:tblBorders></w:tblPr><w:tblGrid>%s</w:tblGrid>' % (
        rand, ''.join('<w:gridCol w:w="%d"/>' % b for b in breiten))
    for i, z in enumerate(zeilen):
        if len(z) != n:
            sys.exit('Tabellenzeile mit falscher Spaltenzahl: ' + ascii(z))
        x += '<w:tr><w:trPr><w:cantSplit/>%s</w:trPr>' % ('<w:tblHeader/>' if i == 0 else '<w:tblHeader w:val="off"/>')
        x += ''.join(zelle(t, b, i == 0) for t, b in zip(z, breiten)) + '</w:tr>'
    # kleiner Abstand nach der Tabelle
    return x + '</w:tbl><w:p><w:pPr><w:spacing w:after="0" w:before="0" w:line="120" w:lineRule="exact"/></w:pPr></w:p>'


roh = open(TEXT, encoding='utf-8-sig').read()
for verboten in (chr(8211), chr(8212), '*', chr(92)):
    if verboten in roh:
        sys.exit('Abbruch: verbotenes Zeichen ' + ascii(verboten) + ' in ' + os.path.basename(TEXT))
teile, tab, titel = [], [], None
for zeile in roh.splitlines() + ['']:
    z = zeile.strip()
    if z.startswith('|'):
        zellen = [c.strip() for c in z.strip('|').split('|')]
        if not all(re.fullmatch(r':?-+:?', c) for c in zellen):
            tab.append(zellen)
        continue
    if tab:
        teile.append(tabelle(tab))
        tab = []
    if not z:
        continue
    if z.startswith('## '):
        teile.append(h(z[3:], 2))
    elif z.startswith('# '):
        titel = z[2:]
        teile.append(h(titel, 1))
    elif z.startswith('Merke: '):
        teile.append(merke(z[7:]))
    else:
        teile.append(p(z))
if not titel:
    sys.exit('Abbruch: kein Titel')
neu = ''.join(teile)


def ersetze(x, alt, neu_t, was):
    if x.count(alt) != 1:
        sys.exit('Abbruch %s: Vorlagentext nicht genau einmal gefunden' % was)
    return x.replace(alt, escape(neu_t))


zin = zipfile.ZipFile(VORLAGE)
tmp = ZIEL + '.tmp'
if os.path.exists(ZIEL):
    sys.exit('Abbruch: Ziel existiert schon')
zout = zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED)
for item in zin.infolist():
    x = zin.read(item.filename)
    if item.filename == 'word/document.xml':
        s = x.decode('utf8')
        a = s.index('<w:body>') + len('<w:body>')
        b = s.index('<w:sectPr>')
        x = (s[:a] + neu + s[b:]).encode('utf8')
    elif item.filename == 'word/header1.xml':
        s = x.decode('utf8')
        s = ersetze(s, 'Sicherungsblatt für Studierende', KOPF, 'Kopf links')
        s = ersetze(s, 'PVD, ZE 4', 'PVD, ZE ' + ZE, 'Kopf rechts')
        x = s.encode('utf8')
    elif item.filename == 'word/footer1.xml':
        s = x.decode('utf8')
        s = ersetze(s, 'Sicherungsblatt Geltungsbereich und Drittwirkung', FUSS, 'Fuss')
        x = s.encode('utf8')
    elif item.filename == 'docProps/core.xml':
        s = x.decode('utf8')
        s = re.sub(r'<dc:title>[^<]*</dc:title>', '<dc:title>%s</dc:title>' % escape(titel), s)
        x = s.encode('utf8')
    zout.writestr(item, x)
zout.close()
zin.close()
os.replace(tmp, ZIEL)
import xml.dom.minidom
xml.dom.minidom.parseString(zipfile.ZipFile(ZIEL).read('word/document.xml'))
print('ok', os.path.basename(ZIEL).encode('ascii', 'replace').decode(), 'Zeichen:', len(roh))
