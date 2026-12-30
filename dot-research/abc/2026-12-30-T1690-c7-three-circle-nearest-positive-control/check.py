#!/usr/bin/env python3
from pathlib import Path
from fractions import Fraction as F
import itertools,math,json
D=json.loads((Path(__file__).resolve().parent/"cert.json").read_text())
P=[{int(k):tuple(F(x)for x in v)for k,v in g.items()}for g in D["physical"]]
C=[tuple(F(x)for x in v)for v in D["circle_centers"]]
R=[F(x)for x in D["circle_radii_squared"]]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def dist(a,b):v=sub(a,b);return dot(v,v)
assert len(set(p for g in P for p in g.values()))==21
normal=[]
for g,o,r in zip(P,C,R):
 assert r>0 and all(dist(p,o)==r for p in g.values())
 a=[sub(p,o)for p in g.values()];v=next((cross(x,y)for x,y in itertools.combinations(a,2)if any(cross(x,y))),None)
 assert v and all(dot(x,v)==0 for x in a);normal.append(v)
# strict physical affine span, for the full cone replay
allp=[p for g in P for p in g.values()]
assert any(dot(sub(y,x),cross(sub(z,x),sub(w,x)))!=0 for x,y,z,w in itertools.combinations(allp,4))
seen=set();comparisons=0;direct=0
for i,j,z,vec in D["witness_centers"]:
 assert (i,j)not in seen and (z+i+j)%7==0
 seen.add((i,j));o=tuple(F(x)for x in vec)
 wanted=[];out=[]
 for g,l in zip(P,(i,j,z)):
  q=dist(o,g[l]);d=[dist(o,p)for k,p in g.items()if k!=l]
  assert all(q<x for x in d);comparisons+=len(d);wanted.append(q);out.extend(d)
 if max(wanted)<min(out):direct+=1
assert len(seen)==49 and comparisons==882 and direct==0
print(json.dumps(dict(circles=3,sites=21,distinct_sites=True,nearest_rows=len(seen),exact_distance_comparisons=comparisons,ordinary_ball_at_these_centers=direct),indent=2,sort_keys=True))
