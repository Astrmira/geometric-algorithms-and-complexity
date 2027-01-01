from pathlib import Path
from core import setup,realize,hull_hist
from cells import enumerate_insert
import json,hashlib
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
R=json.loads((P/'stock.json').read_text());H=list(map(tuple,R['H']));Q=list(map(tuple,R['Q']))
S=setup(H,Q);h=hull_hist(H+Q,7);assert 7 not in h
forced=sorted(set(S[-1][0]['un'])&set(S[-1][1]['un']));assert forced==R['forced']and len(forced)==6
labels=realize(H,Q,S,forced);assert labels is not None
print('true 22-stock hist',h,'forced',forced,'labels',labels,flush=True)
stat,_=enumerate_insert(H,Q,forced);assert stat['safe']==0
print('MATCH: true 16-inner six-bad stock is inclusion-maximal for single GP inner insertions preserving all gates and convexity six.')
