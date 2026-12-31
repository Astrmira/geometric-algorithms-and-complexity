from fractions import Fraction as F
from pathlib import Path
import itertools,json
from core import catalogue,dot,row,mask,det
from circuits import verify
D=Path(__file__).resolve().parent;C=itertools.combinations;P=[[F(x)for x in p]for p in json.loads((D/'points.json').read_text())];n=len(P);assert n==14 and len(set(map(tuple,P)))==n
T,checks,W=catalogue(P);Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]];U,N=verify(Y,lastplus=False);assert T==set(U)and len(T)==144
F5=[];dist=0
for I in C(range(n),5):F5.append({'five':I,'strict_triple':next(J for J in C(I,3)if mask(J)in T)})
for W0 in W:
 c=[F(x)for x in W0['center']];r2=F(W0['radius2']);t=W0['triple'];assert r2>0
 for i,p in enumerate(P):assert (r2-sum((x-y)**2 for x,y in zip(p,c)))*(1 if t>>i&1 else -1)>0;dist+=1
O={'P':json.loads((D/'points.json').read_text()),'strict_triples':len(T),'safe_fives':0,'actual_score_checks':checks,'signed_circuits':N,'literal_distance_checks':dist,'all_affine4_independent':all(det([row([*P[i],F(1)])for i in I])for I in C(range(n),4)),'all_lifted5_independent':all(det([Y[i]for i in I])for I in C(range(n),5)),'triple_masks':sorted(T),'physical_witnesses':W,'five_cover':F5};print(json.dumps(O,indent=2,sort_keys=True))
