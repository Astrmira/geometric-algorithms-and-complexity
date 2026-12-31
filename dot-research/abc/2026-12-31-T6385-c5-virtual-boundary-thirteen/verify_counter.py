from fractions import Fraction as F
from pathlib import Path
import itertools,json
from core import row,dot,mask,det,catalogue
from circuits import verify
D=Path(__file__).resolve().parent;C=itertools.combinations
I=json.loads((D/'counterexample11.json').read_text());V=[[F(x)for x in p]for p in I['virtual_vertices']];T=[[F(x)for x in a]for a in I['edge_interior_parameters']];assert [len(a)for a in T]==[1,4,2,4] and all(0<a<b<1 for t in T for a,b in zip([F(0)]+t,t+[F(1)])if a>0 and b<1) # stronger separate order check below
assert all(all(a<b for a,b in zip([F(0)]+t,t+[F(1)]))for t in T)
assert det([row([*p,F(1)])for p in V])
P=[[(1-t)*x+t*y for x,y in zip(V[i],V[(i+1)%4])]for i,A in enumerate(T)for t in A];assert P==[[F(x)for x in p]for p in I['P']]and len(set(map(tuple,P)))==11 and not(set(map(tuple,P))&set(map(tuple,V)))
S,checks,W=catalogue(P);Q=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]];U,N=verify(Q,lastplus=False);assert S==set(U)and len(S)==66
F5=[];dist=0
for J in C(range(11),5):
 F5.append({'five':list(J),'strict_triple':list(next(K for K in C(J,3)if mask(K)in S))})
for z in W:
 c=[F(x)for x in z['center']];r2=F(z['radius2']);t=z['triple'];assert r2>0
 for i,p in enumerate(P):assert (r2-sum((a-b)**2 for a,b in zip(c,p)))*(1 if t>>i&1 else -1)>0;dist+=1
O={'virtual_vertices':I['virtual_vertices'],'edge_interior_parameters':I['edge_interior_parameters'],'P':I['P'],'actual_triples':len(S),'actual_safe_fives':0,'actual_true_score_checks':checks,'signed_circuits':N,'literal_distance_checks':dist,'actual_ball_witnesses':W,'triple_masks':sorted(S),'five_cover':F5};print(json.dumps(O,indent=2,sort_keys=True))
