#!/usr/bin/env python3
"""Exact rational quadratic lower bank for minimal complete-trace coaxial palette."""
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
def det(M):
 a=[list(map(F,row)) for row in M];d=F(1);n=len(a)
 for i in range(n):
  p=next((j for j in range(i,n) if a[j][i]),None)
  if p is None:return F(0)
  if p!=i:a[i],a[p]=a[p],a[i];d=-d
  v=a[i][i];d*=v
  for j in range(i+1,n):
   u=a[j][i]/v
   for k in range(i+1,n):a[j][k]-=u*a[i][k]
   a[j][i]=0
 return d
def inverse(M):
 n=len(M);a=[list(map(F,row))+[F(i==j) for j in range(n)] for i,row in enumerate(M)]
 for i in range(n):
  p=next(j for j in range(i,n) if a[j][i]);a[i],a[p]=a[p],a[i]
  v=a[i][i];a[i]=[x/v for x in a[i]]
  for j in range(n):
   if j==i:continue
   v=a[j][i]
   if v:a[j]=[x-v*y for x,y in zip(a[j],a[i])]
 return [row[n:] for row in a]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def act(M,x):return [dot(row,x) for row in M]
def sg(x):return (x>0)-(x<0)
def qv(p,rho):return p[0]**2+rho*p[1]**2
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def stock(m,E,eta):
 d=E**6;D={};W={}
 for x in range(-m,m+1):
  a=F(x**5)+eta*x**4;lam=1+d*a
  assert lam>0
  L=(lam*2*E*x/(1+E**2*x*x),lam*(1-E**2*x*x)/(1+E**2*x*x))
  w=(L[0]-L[1],L[0]+L[1]);u=L[0]/(2*E);v=(1-L[1])/(2*E**2)
  A=(qv(L,F(1))-1)/(2*d);b=(1+4*E*u-w[1]**2)/(8*E**3)
  assert A==a+d*a*a/2 and b==u*v-E**3*A/4
  D[x]=(A,(b,v,u,F(1)));W[x]=w
 # Exact strict convexity check via all successive chords; x-coordinate in scaled (u,v) strictly increasing.
 uv=[(D[x][1][2],D[x][1][1]) for x in sorted(D)]
 assert all(a[0]<b[0] for a,b in zip(uv,uv[1:]))
 assert all(cross(sub(b,a),sub(c,b))>0 for a,b,c in zip(uv,uv[1:],uv[2:]))
 # Increasing adjacent chord slopes imply all triples positive.
 return D,W
def model(m,eta):
 return {x:(F(x**5)+eta*x**4,(F(x**3),F(x*x),F(x),F(1))) for x in range(-m,m+1)}
def five_cell(D,R):
 A=[D[x][0] for x in R];M=[D[x][1] for x in R]
 lam=[(-1)**k*det(M[:k]+M[k+1:]) for k in range(5)]
 z=sum(l*x**4 for l,x in zip(lam,R));assert z
 lam=[l/z for l in lam];assert all(lam)
 assert all(sum(l*row[j] for l,row in zip(lam,M))==0 for j in range(4))
 c=dot(lam,A);assert c>0
 inv=inverse(M[:4])
 def param(w):
  f=[v/l for v,l in zip(w,lam)]
  y=act(inv,[a-b for a,b in zip(f[:4],A[:4])])
  assert all(a+dot(row,y)==v for a,row,v in zip(A,M,f))
  return y
 V=[param([c if i==j else F(0) for i in range(5)])[0] for j in range(5)]
 y=param([c/5]*5)
 assert all(sg(A[i]+dot(M[i],y))==sg(lam[i]) for i in range(5))
 return min(V),max(V),y,lam
def prove(K):
 m=7*K;eta=F(1,10**6*(m+1)**12);E=F(1,10**6*(m+1)**20)
 reps={}
 for p in range(3*K+1,4*K+1):
  for q in range(K+1,2*K+1):
   for r in range(1,K+1):
    S=p*p+q*q+r*r
    R=tuple(sorted((0,p+q+r,p-q-r,-p+q-r,-p-q+r)))
    assert len(set(R))==5 and R[0]>=-m and R[-1]<=m and sum(R)==0 and sum(x*x for x in R)==4*S
    reps.setdefault(S,R)
 MD=model(m,eta);intervals=[];patterns=set()
 D,W=stock(m,E,eta);delta=E**6
 for S,R in reps.items():
  t0=F(-2*S)
  l0,h0,y0,lam0=five_cell(MD,R)
  assert t0-F(1,8)<l0<h0<t0+F(1,8)
  want={x for x,(a,row) in MD.items() if a+dot(row,y0)<0}
  assert all(a+dot(row,y0) for a,row in MD.values())
  for x in MD:
   if x in R:assert (x in want)==(lam0[R.index(x)]<0)
   else:
    v=F(1)
    for r in R:v*=x-r
    assert (x in want)==(v<0)
  l,h,y,lam=five_cell(D,R)
  assert [sg(x) for x in lam]==[sg(x) for x in lam0]
  assert t0-F(1,8)<l<h<t0+F(1,8)
  vals={x:a+dot(row,y) for x,(a,row) in D.items()}
  assert all(vals.values()) and want=={x for x,v in vals.items() if v<0}
  mask=frozenset(want);assert mask not in patterns;patterns.add(mask)
  t,beta,alpha,gamma=y;rho=1-delta*t/(2*E**3);assert 1<rho<1+E**3*(m*m+1)
  KU=2*delta*t/E**2+4*delta*alpha;KV=4*delta*beta
  linx=KU/(4*E)+KV/(4*E**2);liny=KU/(4*E)-KV/(4*E**2)
  ctr=(-linx/2,-liny/(2*rho))
  dd={x:qv(sub(w,ctr),rho) for x,w in W.items()}
  i=next(iter(want));R2=dd[i]-4*delta*vals[i];assert R2>0
  assert all(dd[x]-R2==4*delta*vals[x] for x in dd)
  assert want=={x for x,v in dd.items() if v<R2}
  intervals.append((l,h))
 intervals.sort()
 assert all(h<l for (_,h),(l,_) in zip(intervals,intervals[1:]))
 print('K',K,'sites',2*m+1,'triples',K**3,'distinct centers / disjoint exact five-wall trace intervals',len(reps),'all actual ellipse witnesses verified',flush=True)
for K in (1,2,3,4,5):prove(K)
