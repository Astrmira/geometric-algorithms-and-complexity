from pathlib import Path
from fractions import Fraction as F
from hashlib import sha256
from math import isqrt
import json,sys
DATA=json.load(open('SITES.json'));D=int(DATA['D']);P=[tuple(map(int,p))for p in DATA['P']]
B=json.load(open('BLOCKERS.json'));T=B['traces']
J=Path(sys.argv[1] if len(sys.argv)>1 else '../c7-550-full-both/FAST.jsonl').read_bytes()
assert sha256(J).hexdigest()==B['reference_fast_sha256']
A=json.loads(J.decode().splitlines()[-1])
assert {tuple(r['target'])for r in T}=={tuple(r['targets'])for r in A['negative']}
assert len(P)==135 and len(T)==71
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def support(V,T):
 x=[sub(P[j],P[V[0]])for j in V]
 C=[]
 for j in range(5):
  r=[v for i,v in enumerate(x)if i!=j]
  C.append((-1)**j*det([sub(p,r[0])for p in r[1:]]))
 if C[V.index(next(a for a in V if a in T))]<0:C=[-c for c in C]
 assert all(c and (c>0)==(a in T)for c,a in zip(C,V))
 assert sum(C)==0 and all(sum(c*p[j]for c,p in zip(C,x))==0 for j in range(3))
 return [[sum(c*p[i]*p[j]for c,p in zip(C,x))for j in range(3)]for i in range(3)]
def sqrt_up(h):
 k=1<<32
 u=isqrt(h.numerator*k*k//h.denominator)
 return F(u+(u*u*h.denominator!=h.numerator*k*k),k)
def neg_upper(C):
 bounds=[]
 for i in range(3):
  v=[int(i==k)for k in range(3)]
  for _ in range(3):
   w=[dot(r,v)for r in C];h=dot(v,w);v=w
   if h<=0:continue
   K=[[F(C[a][b])-F(w[a]*w[b],h)for b in range(3)]for a in range(3)]
   t=sum(K[a][a]for a in range(3));f=sum(x*x for r in K for x in r)
   if f<=t*t:bounds.append(max(0,-t))
   else:bounds.append((sqrt_up(2*f-t*t)-t)/2)
 assert bounds
 return min(bounds)
lim=[];l=8261
for x in T:
 cur=[]
 for V in x['supports']:
  H=support(V,x['target']);t=sum(H[i][i]for i in range(3));assert t>0
  u=neg_upper(H);cur.append(F(1)+t/u if u else F(10**200))
 lim.append((max(cur),x['target']))
g,v=min(lim)
assert (v,[q for q,W in lim if q<=l*l])==([37,64,119],[])
assert l*l<g<(l+1)**2
print('All 71 certified for affine singular-value condition number <=',l)
print('limiting certified target',v,'lower squared-condition interval',g.numerator//g.denominator,(g.numerator//g.denominator)+1)
# Genuine constructive affine normal expansion for each missing trace, separately.
sizes=[];near=None;least=None
for x in T:
 T0=x['target']; p=P[T0[0]]
 a,b=(sub(P[q],p)for q in T0[1:]);n=cross(a,b);N=dot(n,n);assert N>0
 aa,ab,bb=dot(a,a),dot(a,b),dot(b,b)
 c=[F(bb*(aa-ab)*x+aa*(bb-ab)*y,2*N)for x,y in zip(a,b)];rr=dot(c,c)
 assert dot(n,c)==0 and rr==dot(sub(a,c),sub(a,c))==dot(sub(b,c),sub(b,c))
 U=[(q,sub(r,p))for q,r in enumerate(P)if q not in T0]
 assert all(dot(n,u) for q,u in U)
 need=max([F(0)]+[(rr-dot(sub(u,c),sub(u,c)))*N/dot(n,u)**2 for q,u in U])
 k=isqrt(need.numerator//need.denominator)+1
 assert k*k+2*k>need
 # Explicit integer nonsingular affine map L=N I + k n n^T, and rational center.
 center=tuple(p[i]+c[i] for i in range(3))
 f=lambda z:tuple(N*x+k*n[i]*dot(n,z)for i,x in enumerate(z))
 C=f(center)
 score=lambda z:dot(sub(f(z),C),sub(f(z),C))
 hi=max(score(P[j])for j in T0);lo=min(score(P[j])for j,u in U)
 assert 0<hi<lo
 sizes.append((1+k,T0))
print('71 separate exact rational affine deformations each realize its own absent trace')
print('least singular-value condition number of these explicit maps',min(sizes))
