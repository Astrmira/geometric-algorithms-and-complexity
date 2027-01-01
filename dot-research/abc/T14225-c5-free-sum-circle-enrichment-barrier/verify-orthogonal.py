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
def audit(m,n,rng):
 P=[polygon(n,j) for j in range(m)];H=[polar(Q) for Q in P]
 old={embed(p,j,m) for j,Q in enumerate(P) for p in Q}
 cells=list(product(*[range(len(p)) for p in P])); extras=[];tags=[];generators=[]
 for i in range(2*n):
  J=rng.choice(cells);w=cat([H[k][J[k]] for k in range(m)]);j=rng.randrange(m);p=embed(P[j][J[j]],j,m)
  q=gen(w,p,rng,i%2==0)
  if q is None or q in old or q in extras:continue
  extras.append(q);tags.append("near" if i%2==0 else "far");generators.append(J)
 zero=[[] for p in extras];discard=0;target=[]
 for J in cells:
  w=cat([H[k][J[k]] for k in range(m)]);Q=[1-dot(w,p) for p in extras]
  for i,q in enumerate(Q):
   if q==0:zero[i].append(J)
  if any(q<0 for q in Q):discard+=1
  elif any(q==0 for q in Q):target.append(J)
 rows=[];polarchecks=0
 assert max(norm(u) for U in H for u in U)<=4
 for i,p in enumerate(extras):
  blocks=[p[2*j:2*j+2] for j in range(m)];supports=[j for j,b in enumerate(blocks) if any(b)]
  if len(supports)==1:assert not zero[i]
  for k in supports:
   counts=Counter(J[:k]+J[k+1:] for J in zero[i]);assert all(v<=2 for v in counts.values());polarchecks+=len(counts)
  windows=[]
  for j in range(m):
   oth=sum(abs(x) for k,b in enumerate(blocks) if k!=j for x in b);allowed=[]
   for k,u in enumerate(H[j]):
    a=P[j][k];gap=2*(sum(abs(x-y) for x,y in zip(u,a))+2*oth)
    dist=norm(tuple(x-y for x,y in zip(p,embed(a,j,m))))
    if dist<=gap:allowed.append(k)
   for J in zero[i]:assert J[j] in allowed
   if len(supports)>1:
    k=next(k for k in supports if k!=j)
    assert len(zero[i])<=2*len(allowed)*prod(len(P[z]) for z in range(m) if z not in (j,k))
   windows.append(len(allowed))
  rows.append(dict(p=list(map(str,p)),tag=tags[i],generator=list(generators[i]),zeros=[list(J) for J in zero[i]],windows=windows))
 return dict(m=m,n=n,old=len(old),old_stock=[[[str(x) for x in p] for p in Q] for Q in P],facets=len(cells),added=len(extras),discard=discard,retained_enriched=len(target),enriched=[list(J) for J in target],zero_incidences=sum(map(len,zero)),facet_old_checks=sum(len(Q)**2 for Q in P),power_checks=len(cells)*len(extras),polar_fiber_checks=polarchecks,rows=rows)
def run():
 rng=random.Random(811244);out=[audit(m,n,rng) for m,n in [(2,6),(2,8),(3,6),(3,8),(4,6),(5,6)]]
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('old','facets','added','discard','retained_enriched','zero_incidences','facet_old_checks','power_checks','polar_fiber_checks')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

