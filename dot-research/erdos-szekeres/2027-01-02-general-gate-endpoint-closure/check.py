from pathlib import Path
from geometry import stock
from core import setup,realize
import json,hashlib,math,sys
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
for K,D in [(6,3),(7,3),(7,4),(8,3),(8,4),(8,5)]:
 S,*_=stock(K,D,0);H=S[:K];Q=S[K:]
 assert len(Q)==math.comb(K,D-1)+math.comb(K,D+1)-4
 R=setup(H,Q,D);L=realize(H,Q,R,[]);assert L is not None and len(set(L))==len(Q)
 print(K,D,'inner',len(Q),'central',len(L),'units',[len(x['un'])for x in R[-3]],'pair',[len(x['pairs'])for x in R[-3]],flush=True)
print('MATCH: generalized exact endpoint closure on six actual lower stocks.')
