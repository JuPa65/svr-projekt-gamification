# Aufruf: python -I luecke.py <quelle> <lueckentext> <loesung>
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
n = len(re.findall(r'{{(.+?)}}', s))
open(sys.argv[2], 'w', encoding='utf-8').write(re.sub(r'{{(.+?)}}', lambda m: '_' * max(14, int(len(m.group(1)) * 1.6)), s))
l = re.sub(r'{{(.+?)}}', lambda m: '[' + m.group(1) + ']', s)
l = l.replace('# Sicherungsblatt', '# Lösung zum Sicherungsblatt', 1)
l = re.sub(r'(?m)^Lückentext für das Selbststudium.*$', 'Lösung zum Lückentext. Die eingesetzten Wörter stehen in eckigen Klammern.', l)
open(sys.argv[3], 'w', encoding='utf-8').write(l)
print('Luecken:', n)
