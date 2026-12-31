from fractions import Fraction as F
from pathlib import Path
import itertools as it,json
from core import catalogue,dot,mask,row
from circuits import verify
D=Path(__file__).parent
b=(D/'sharp8.txt').read_text().splitlines();P=[[F(x)for x in l.split()]for l in b[1:]];n=len(P);assert n==16
z=[list(map(int,l.split()))for l in (D/'sharp8-parameters.txt').read_text().splitlines()];V=z[:8];G=z[8:];assert len(G)==16
assert all(P[i]==[G[i][1]*x for x in V[G[i][0]]] and G[i][1]>0 and G[i][0]==i//2 for i in range(n))
assert len(set(map(tuple,P)))==16
Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]]
G0,N=verify(Y,lastplus=False);T,raw,W=catalogue(P);assert T==set(G0)
H5=[I for I in it.combinations(range(n),5)if all(mask(J)not in T for J in it.combinations(I,3))]
C6=[]
for I in it.combinations(range(n),6):
 Q=next((J for J in it.combinations(I,3)if mask(J)in T),None);assert Q is not None;C6.append((I,Q))
assert H5
R=dict(points=[[str(x)for x in p]for p in P],ray_vectors=V,groups_and_coefficients=G,strict_triples=len(T),safe_fives=len(H5),safe_five_masks=[mask(I)for I in H5],safe_sixes=0,all_six_coverage=C6,circuits=N,raw_score_checks=raw,actual_distance_checks=n*len(T),physical_witnesses=W)
(D/'sharp.replay.json').write_text(json.dumps(R,indent=2,sort_keys=True))
print('SHARP',len(T),len(H5),len(C6),N,raw,n*len(T))
