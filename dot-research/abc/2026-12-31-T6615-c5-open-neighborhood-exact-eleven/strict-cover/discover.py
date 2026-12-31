"""Numerical discovery only; all produced strict scores are verified as exact fractions."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
import json
import numpy as np
from scipy.optimize import linprog
from core import catalogue,dot,mask
D=Path(__file__).parent
P=[[F(x)for x in z.split()]for z in (D/'sharp8.txt').read_text().splitlines()[1:]]
scale=max(abs(x)for p in P for x in p);P=[[x/scale for x in p]for p in P]
T,raw,W=catalogue(P);W={x['triple']:x for x in W}
E=6+2*max(sum(abs(x)for x in p)for p in P);M2=max(dot(p,p)for p in P)
Y=[[ *p,F(1),-dot(p,p)]for p in P];Y0=np.array(Y,float);out=[];M={}
for t in sorted(T):
 s=np.array([1 if t>>i&1 else -1 for i in range(16)])
 R=linprog([0,0,0,0,0,-1],A_ub=np.c_[-s[:,None]*Y0,np.ones(16)],b_ub=np.zeros(16),bounds=[(-1,1)]*4+[(0,1)]+[(None,None)],method='highs')
 assert R.success
 w=[F(str(x))for x in R.x[:5]];m=min(int(z)*dot(w,y)for z,y in zip(s,Y))
 if m<=0:
  z=W[t];c=list(map(F,z['center']));r2=F(z['radius2']);w=[*map(lambda a:2*a,c),r2-dot(c,c),F(1)]
  Z=max(map(abs,w));w=[x/Z for x in w];m=min(int(z)*dot(w,y)for z,y in zip(s,Y))
 if w[-1]<=0:
  assert m>0;w[-1]=min(F(1),m/(4*M2))
 Z=max(F(1),max(map(abs,w)));w=[x/Z for x in w]
 m=min(int(z)*dot(w,y)for z,y in zip(s,Y));assert m>0 and w[-1]>0
 M[t]=m/(2*E)
 out.append(dict(triple=t,score=list(map(str,w)),min_signed_score=str(m),epsilon=str(M[t])))
q=min((max(M[mask(J)]for J in C(I,3)if mask(J)in T),I)for I in C(range(16),6))
print('COVER EPS',float(q[0]),'limiting six',q[1],'all-trace min',float(min(M.values())))
W=[w for w in out if F(w['epsilon'])>=q[0]]
(D/'scores.json').write_text(json.dumps(dict(scale=str(scale),Ecoef=str(E),cover_epsilon=str(q[0]),bottleneck_six=list(q[1]),all_trace_count=len(T),score_witnesses=W),indent=2,sort_keys=True))
print('SCORES',len(W))
