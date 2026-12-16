from pathlib import Path
import json

P=Path(__file__).parent
abstract=P.joinpath('ABSTRACT17.txt').read_text().splitlines()
assert abstract[0]=='n=17 max=81 states=245716095 canonical_maximizers=2'
_,a,b=abstract
trans=dict(zip(dict.fromkeys(a[::-1]),'ABCDEFGHIJKLMNOPQRSTUVWXYZ'))
assert a!=b and ''.join(trans[x]for x in a[::-1])==b
prior=json.loads(P.parent.joinpath('cubic-extrema-sixteen-seventeen','WITNESSES.json').read_text())['cases'] if P.parent.joinpath('cubic-extrema-sixteen-seventeen','WITNESSES.json').exists() else []
if prior:assert {w['word'] for w in prior if w['n']==17}&{a,b}
by_n={w['n']:len(w['word'])for w in json.loads(P.joinpath('WITNESSES.json').read_text())['cases']}
assert {n:by_n[n] for n in range(18,22)}=={18:86,19:92,20:98,21:104}
u=98
for n,target in ((21,104),(22,110)):
    u=(n*u+2*n-2)//(n-1)
    assert u==target
assert by_n[22]==109
print('17: two reflection-equivalent maxima; 18–21: exact 86/92/98/104; 22: actual 109 and upper 110')
