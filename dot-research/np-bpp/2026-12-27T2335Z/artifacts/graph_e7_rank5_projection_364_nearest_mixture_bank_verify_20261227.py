#!/usr/bin/env python3
"""Exact checker for the fixed 364 E7 line projections; no scipy/sympy."""
import json,sys
from itertools import product
from fractions import Fraction as F
from collections import Counter
from pathlib import Path
path=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name("graph_e7_rank5_mixture_compact.json")
a=json.loads(path.read_text())
G=[3,1,1,1,1,1]
assert a["metric_diag"]==G
P=[]
for i in range(1,6):
 for s in (-1,1):
  x=[2]+[0]*5; x[i]=6*s; P.append(x)
P.append([-4,0,0,0,0,0])
for signs in product((-1,1),repeat=5):
 if signs.count(-1)%2==0:P.append([-1]+[3*z for z in signs])
assert len(P)==27 and a["nearest_points_scaled6"]==P
def dot(a,b):return sum(g*x*y for g,x,y in zip(G,a,b))
for p in P:
 # θ=(u+1/3,z) in homogeneous P1-orthogonal coordinates
 u=F(p[0],6)-F(1,3)
 z=[F(x,6) for x in p[1:]]
 vals=[u]+z
 assert all(2*x==int(2*x) for x in vals)
 assert all((x-u).denominator==1 for x in z)
 parity=-u+sum(z)
 assert parity.denominator==1 and parity.numerator%2==1
 assert dot(p,p)==48 # actual θ squared norm=48/36=4/3
expected={h for h in product((-1,0,1),repeat=6) if any(h) and next(x for x in h if x)==1}
seen=set(); hist=Counter()
for record in a["tests"]:
 h=tuple(record["h"])
 assert h in expected and h not in seen
 seen.add(h)
 H=dot(h,h)
 W=[(int(j),F(w)) for j,w in record["mixture"]]
 assert len(set(j for j,w in W))==len(W)
 assert all(0<=j<len(P) and w>=0 for j,w in W)
 assert sum(w for j,w in W)==1
 mean=[sum(w*P[j][i] for j,w in W) for i in range(6)]
 pivot=next(i for i,x in enumerate(h) if x)
 assert all(mean[i]*h[pivot]==mean[pivot]*h[i] for i in range(6))
 val=sum(w*F(dot(P[j],P[j])*H-dot(P[j],h)**2,36*H) for j,w in W)
 assert val==F(record["nearest_primal"]) and val<=F(5,6)
 hist[val]+=1
assert seen==expected and len(seen)==364 and not a["positive_nearest_gap"]
print("PASS",len(seen),"exact rational projected-mean/weight checks")
print("energy histogram",[(str(i),hist[i]) for i in sorted(hist)])
