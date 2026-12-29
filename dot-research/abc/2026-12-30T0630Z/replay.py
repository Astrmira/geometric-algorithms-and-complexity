#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
P=[[-113282224,2000000000],[-604399195,518132519],[-147215600,421865435],[1955653045,606165410],[-272433342,-193925224],[-845566823,158284493],[-80646699,-2000000000],[-1715762869,552216277]]
G=F(19901,500)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def qv(p,r):return p[0]**2+r*p[1]**2
def witness(i,j,rho):
 a,b=P[i],P[j];d=sub(b,a);v=(-d[1],d[0])
 z0=(F(a[0]+b[0],2),rho*F(a[1]+b[1],2))
 lower=[];upper=[]
 for k,p in enumerate(P):
  if k in (i,j):continue
  x=sub(p,a);A=qv(p,rho)-qv(a,rho)-2*dot(z0,x);B=2*dot(v,x)
  assert B
  if B>0:upper.append(A/B)
  else:lower.append(A/B)
 lo=max(lower) if lower else None;hi=min(upper) if upper else None
 if lo is not None and hi is not None:
  if lo>=hi:return None
  t=(lo+hi)/2
 elif lo is not None:t=lo+1
 elif hi is not None:t=hi-1
 else:t=F(0)
 z=tuple(x+t*y for x,y in zip(z0,v));c=(z[0],z[1]/rho)
 R=qv(sub(a,c),rho);assert R>0 and qv(sub(b,c),rho)==R
 marg=min(qv(sub(p,c),rho)-R for k,p in enumerate(P) if k not in (i,j))
 assert marg>0
 return c,R,marg
assert all(det(sub(P[j],P[i]),sub(P[k],P[i])) for i,j,k in combinations(range(8),3))
E=list(combinations(range(8),2));sets=[]
for r in (1/G,G):
 D={e:w for e in E if (w:=witness(*e,r)) is not None}
 sets.append(D)
 print('rho',r,'strict empty edges',len(D),'edges',sorted(D),'min exact squared-power clearance > 0',flush=True)
 print('min clearance numerator/denominator bit sizes',min(w[2] for w in D.values()).numerator.bit_length(),min(w[2] for w in D.values()).denominator.bit_length())
assert set(sets[0])|set(sets[1])==set(E)
print('All 28 pair traces on 8 distinct strict-GP integer points; axis-ratio quotient',G)

