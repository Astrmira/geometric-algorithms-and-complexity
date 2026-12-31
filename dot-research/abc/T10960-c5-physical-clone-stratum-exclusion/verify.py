
from fractions import Fraction as F
from itertools import combinations as C
from math import gcd,lcm
import json,sys
D=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'input.json'))
P=[tuple(map(F,v)) for v in D['P']];n=len(P);ALL=(1<<n)-1
def mask(J):return sum(1<<i for i in J)
def labels(m):return [i for i in range(n) if m>>i&1]
def det(M):
 M=[list(map(F,r)) for r in M];d=F(1);n=len(M)
 for i in range(n):
  j=next((j for j in range(i,n) if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];d=-d
  a=M[i][i];d*=a
  for j in range(i+1,n):
   v=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=v*M[i][k]
 return d
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def cross(x,y):return (x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0])
def prim(v):
 g=gcd(*v)
 return tuple(x//g for x in v) if g else tuple(v)
def intv(v):
 q=lcm(*(x.denominator for x in v))
 return prim(tuple(int(x*q) for x in v))
def sgn(x):return (x>0)-(x<0)
def neg(v):return tuple(-x for x in v)
J4=list(C(range(n),4));J5=list(C(range(n),5))
d4={J:det([(1,*P[i]) for i in J]) for J in J4}
H=[dot(x,x) for x in P]
d5={J:sum((-1)**k*d4[J[:k]+J[k+1:]]*H[i] for k,i in enumerate(J)) for J in J5}
assert all(d4.values()) and all(d5.values())
# Entire actual ball trace family by strict affine circuit feasibility.
good=bytearray(b'\x01')*(1<<n)
for J in J5:
 pos=mask(i for k,i in enumerate(J) if (-1)**k*d4[J[:k]+J[k+1:]]>0)
 q=mask(J);v=pos if d5[J]>0 else q^pos;s=ALL^q
 while True:
  good[s|v]=0
  if not s:break
  s=(s-1)&(ALL^q)
traces={i for i,x in enumerate(good) if x}
# Independent arrangement vertices: all perturbation patterns on the four
# sites of a sphere plus fixed strict signs on all other sites.
V=set()
for J in J4:
 base=0
 for i in range(n):
  if i in J:continue
  Q=tuple(sorted(J+(i,)))
  d=sgn(d5[Q])*(-1 if sum(j>i for j in J)%2 else 1)
  if d*sgn(d4[J])<0:base|=1<<i
 for k in range(5):
  for S in C(J,k):V.add(base|mask(S))
assert traces==V
pairs={m for m in traces if m.bit_count()==2};triples={m for m in traces if m.bit_count()==3}
assert pairs==set(D['pairs']) and triples==set(D['triples'])
assert all(any(T&mask(J)==T for T in triples) for J in J5)
print('PHYSICAL',len(d4),len(d5),len(traces),len(pairs),len(triples))
stats=[]
for p in range(n):
 b=1<<p
 hard=[mask(J) for J in J5 if p in J and not any(not T&b and T&mask(J)==T for T in triples)]
 hard.sort()
 repair={T^b for T in triples if T&b and T^b in pairs}
 missing=[S for S in hard if not any(U&S==U for U in repair)]
 both=[]
 for J in C([i for i in range(n) if i!=p],3):
  S=mask(J)
  if S in triples or any((b|1<<i) in pairs for i in J) or any(U&S==U for U in repair):continue
  both.append(S)
 stats.append(dict(p=p,hard=len(hard),missing_single=len(missing),missing_both=len(both),first_single=labels(missing[0]) if missing else None,first_both=labels(both[0]) if both else None))
 if not missing and not both:
  assert p==11
  assert hard==D['hard']
  HARD=hard;REPAIR=repair
print('ALL_P',json.dumps(stats,separators=(',',':')))
assert len([s for s in stats if s['missing_single']==s['missing_both']==0])==1
p=11;b=1<<p
# Exact inverted points, scaled z by 100000. The invertible diagonal map simply
# changes the dual coordinates for center a and the primal coordinates for d.
r=[]
for i,x in enumerate(P):
 if i==p:r.append((F(0),F(0),F(0)));continue
 v=tuple(a-b for a,b in zip(x,P[p]));q=dot(v,v)
 r.append(tuple(s*x/q for s,x in zip((1,1,100000),v)))
BANK={}
for S in HARD:
 for U in sorted(REPAIR):
  if U&S!=U or U in BANK:continue
  N={intv(tuple(a-b for a,b in zip(r[i],r[j]))) for i in labels(U) for j in range(n) if not U>>j&1}
  assert any(dot(a,cross(b,c)) for a,b,c in C(N,3))
  R=set()
  for a,b in C(N,2):
   v=prim(cross(a,b))
   if not any(v):continue
   for w in (v,neg(v)):
    if all(dot(w,n)>=0 for n in N):R.add(w)
  e=tuple(sum(v[k] for v in R) for k in range(3))
  assert all(dot(e,n)>0 for n in N)
  BANK[U]=sorted(R)
R=sorted(set().union(*(set(v) for v in BANK.values())))
id={r:i for i,r in enumerate(R)}
G=[set(id[r] for U in BANK if U&S==U for r in BANK[U]) for S in HARD]
assert len(BANK)==24 and len(R)==49 and len(G)==70
core_sets=[{3,4,6,9,11},{1,5,8,10,11},{2,5,9,10,11}]
CI=[HARD.index(mask(S)) for S in core_sets]
assert [sorted(labels(U) for U in BANK if U&HARD[i]==U) for i in CI]==[[[3,4],[4,6],[6,9]],[[1,10]],[[9,10]]]
assert any(dot(a,cross(b,c)) for a,b,c in C(R,3))
# Essential great-circle arrangement, antipodal representatives.
V=set()
for a,b in C(R,2):
 v=prim(cross(a,b))
 if not any(v):continue
 if next(x for x in v if x)<0:v=neg(v)
 V.add(v)
M=set();sample_count=0;boundary_count=0;best_boundary=0
def weak(S):
 global boundary_count,best_boundary
 boundary_count+=1
 successes=[any(S[j]>=0 for j in g) and any(S[j]<=0 for j in g) for g in G]
 best_boundary=max(best_boundary,sum(successes))
 assert not all(successes[i] for i in CI)
for v in V:
 a=tuple(dot(r,v) for r in R)
 weak(a)
 for k,r in enumerate(R):
  if a[k]:continue
  w=prim(cross(v,r));b=tuple(dot(q,w) for q in R);c=tuple(dot(q,r) for q in R)
  for s in (-1,1):
   weak(tuple(x or s*y for x,y in zip(a,b)))
   for t in (-1,1):
    z=tuple(x or s*y or t*w for x,y,w in zip(a,b,c))
    assert all(z)
    m=sum(1<<j for j,x in enumerate(z) if x>0)
    M.add(min(m,((1<<len(R))-1)^m));sample_count+=1
best=0;stats={}
for m in M:
 S=[1 if m>>j&1 else -1 for j in range(len(R))]
 success=[any(S[j]>0 for j in g) and any(S[j]<0 for j in g) for g in G]
 assert not all(success[i] for i in CI)
 k=sum(success);best=max(best,k);stats[k]=stats.get(k,0)+1
assert (len(V),len(M),sample_count,boundary_count,best,best_boundary)==(1035,1093,8508,5289,63,64)
print('CONE',len(BANK),len(R),len(G),'CORE',CI)
print('ARRANGEMENT',len(V),len(M),sample_count,boundary_count,best,best_boundary)
print('HISTOGRAM',json.dumps(stats,sort_keys=True))
print('ALL_SPLIT_NEIGHBORHOODS_EXCLUDED')
