"""Solver-free finite physical verification of the two champion clone direction stocks."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import mask,catalogue
from circuits import verify
from leading import chiro,trace_from_chiro,actual_at
import json
D=Path(__file__).parent
P0=json.load(open(D/'points.json'));L=max(abs(x)for p in P0 for x in p);P=[[F(x,L)for x in p]for p in P0]
A=json.load(open(D/'champion.json'));S0=json.load(open(D/'weak.json'));O=[]
for z in A:
 p=z['clone'];cl={p:list(map(F,z['direction']))};eps=F(z['epsilon']);S,L=chiro(P,cl);assert S is not None
 Q,Y,Z=actual_at(P,cl,L,eps);assert Z==S and [[str(x)for x in p]for p in Q]==z['P']
 T=trace_from_chiro(len(Q),S);T0,raw,W=catalogue(Q);G,N=verify(Y,lastplus=False);assert T==T0==set(G)and sorted(T)==z['triple_masks']
 H=[mask(I)for I in C(range(len(Q)),5)if all(mask(J)not in T for J in C(I,3))]
 assert H==z['safe_masks']and len(H)==S0[p]['min_safe_fives']==z['actual_safe_fives']
 assert len(S)==z['leading_minors'] and len(T)==z['actual_triples'] and N==z['circuits']
 O.append(dict(clone=p,epsilon=str(eps),leading_actual_minors=len(S),actual_triples=len(T),actual_safe_fives=len(H),circuits=N,raw_scores=raw,physical_distance_checks=len(T)*len(Q)))
 print(O[-1],flush=True)
(D/'champion-check.json').write_text(json.dumps(O,indent=2,sort_keys=True))
