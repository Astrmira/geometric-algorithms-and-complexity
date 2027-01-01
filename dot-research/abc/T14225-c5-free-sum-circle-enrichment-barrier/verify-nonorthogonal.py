#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from collections import Counter
from math import prod
import random,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def polygon(n,j):
 T=[F(-2),F(-1,2),F(0),F(1,2),F(2)] if n==6 else [F(-2),F(-1),F(-1,2),F(0),F(1,2),F(1),F(2)]
 P=[circle(t) for t in T]+[(F(-1),F(0))]
 c,s=circle(F(j+1,2*j+5))
 return [(c*x-s*y,s*x+c*y) for x,y in P]
def polar(P):
 out=[]
 for i,p in enumerate(P):
  j=(i+1)%len(P);q=P[j];D=1+dot(p,q);assert D>0
  u=tuple((a+b)/D for a,b in zip(p,q))
  assert dot(u,p)==dot(u,q)==1
  assert all(dot(u,v)<1 for k,v in enumerate(P) if k not in (i,j))
  assert p[0]*q[1]-p[1]*q[0]!=0
  out.append(u)
 return out
def cat(P):return tuple(x for v in P for x in v)
def embed(p,j,m):return cat([p if i==j else (F(0),F(0)) for i in range(m)])
def gen(w,p,rng,near):
 W=norm(w);assert W>1 and norm(p)==1 and dot(w,p)==1
 z=tuple(F(rng.randrange(-5,6)) for _ in w)
 if near:
  a=(dot(z,w)-dot(z,p))/(W-1);b=(W*dot(z,p)-dot(z,w))/(W-1)
  v=tuple(zi-a*wi-b*pi for zi,wi,pi in zip(z,w,p))
  if not norm(v):return None
  eps=F(1,1000);v=tuple(vi+eps*(pi-wi/W) for vi,pi,wi in zip(v,p,w))
 else:v=tuple(zi-dot(z,w)*wi/W for zi,wi in zip(z,w))
 if not norm(v):return None
 assert dot(v,w)==0
 f=2*dot(v,p)/norm(v);q=tuple(pi-f*vi for pi,vi in zip(p,v));assert norm(q)==1 and dot(q,w)==1
 return q

def transform(v,ct,st):
 m=len(v)//2
 return (v[0]+ct*sum(v[2*j] for j in range(1,m)),v[1]+ct*sum(v[2*j+1] for j in range(1,m)))+tuple(st*v[k] for k in range(2,len(v)))
def decomp(p,ct,st):
 m=len(p)//2;v=[p[k]/st for k in range(2,len(p))]
 return (p[0]-ct*sum(v[2*j] for j in range(m-1)),p[1]-ct*sum(v[2*j+1] for j in range(m-1)))+tuple(v)
def dual(u,ct,st):
 return (u[0],u[1])+tuple((u[k]-ct*u[k%2])/st for k in range(2,len(u)))
def audit(m,n,rng):
 P=[polygon(n,j) for j in range(m)];H=[polar(q) for q in P]
 ct,st=F(3,5),F(4,5)
 old={transform(embed(p,j,m),ct,st) for j,Q in enumerate(P) for p in Q}
 assert all(norm(p)==1 for p in old)
 cells=list(product(*[range(len(q)) for q in P]));extras=[];generators=[]
 for i in range(2*n):
  J=rng.choice(cells);u=cat([H[k][J[k]] for k in range(m)]);w=dual(u,ct,st)
  j=rng.randrange(m);p=transform(embed(P[j][J[j]],j,m),ct,st)
  q=gen(w,p,rng,i%2==0)
  if q is None or q in old or q in extras:continue
  extras.append(q);generators.append(J)
 blocks=[decomp(q,ct,st) for q in extras]
 assert all(transform(u,ct,st)==q for u,q in zip(blocks,extras))
 Z=[[] for q in extras];discard=0;target=[]
 for J in cells:
  u=cat([H[k][J[k]] for k in range(m)]);w=dual(u,ct,st)
  Q=[1-dot(w,p) for p in extras]
  assert Q==[1-dot(u,v) for v in blocks]
  for i,x in enumerate(Q):
   if x==0:Z[i].append(J)
  if any(x<0 for x in Q):discard+=1
  elif any(x==0 for x in Q):target.append(J)
 checks=0
 for p,v,zero in zip(extras,blocks,Z):
  sup=[j for j in range(m) if v[2*j] or v[2*j+1]]
  if len(sup)==1:assert not zero
  for k in sup:
   C=Counter(J[:k]+J[k+1:] for J in zero);assert all(x<=2 for x in C.values());checks+=len(C)
 return dict(m=m,n=n,cos=str(ct),sin=str(st),old_stock=[[[str(x) for x in q] for q in Q] for Q in P],old=len(old),facets=len(cells),discard=discard,added=len(extras),retained_enriched=len(target),enriched=target,zero_incidences=sum(map(len,Z)),power_checks=len(cells)*len(extras),polar_fiber_checks=checks,rows=[dict(p=list(map(str,p)),decomp=list(map(str,v)),zeros=z,generator=J) for p,v,z,J in zip(extras,blocks,Z,generators)])
def run():
 rng=random.Random(17877);out=[audit(m,n,rng) for m,n in [(2,6),(2,8),(3,6),(4,6)]]
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('old','facets','added','discard','retained_enriched','zero_incidences','power_checks','polar_fiber_checks')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

