#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt
from itertools import combinations
A=[F(1),F(51,50),F(26,25),F(21,20)]
N=128;den=2**16
def norm(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def tangent(n):return (-n[1],n[0])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def ceilroot(v):
 d=isqrt((den*den*v.numerator)//v.denominator)+1
 assert (F(d-1,den)**2<=v<F(d,den)**2)
 return d
for a in A:
 b=1/a
 assert 6*(a*a-b*b)/b**5<2 and a**3<F(6,5)
for a,b in combinations(A,2):
 assert (b/a)**3<F(6,5)
normals=[norm(F(-N+2*i+1,N)) for i in range(N)]
ts=[F(-N+2*i+1,N) for i in range(N)]
vs=[tangent(n) for n in normals]
old=[0]*N;gens=[]
for a in A:
 r2=[1/(a*a*n[0]**2+n[1]**2/(a*a))**3 for n in normals]
 fresh=[ceilroot(v) for v in r2]
 cur=[max(i,j) for i,j in zip(old,fresh)]
 assert all(i<=j for i,j in zip(old,cur));old=cur
 G=[tuple(F(2,N)/(1+t*t)*F(c,den)*x for x in v) for t,c,v in zip(ts,cur,vs)]
 gens.append(G)
for i,j in zip(gens,gens[1:]):
 assert all(dot(a,v)<=dot(b,v) for a,b,v in zip(i,j,vs))
P=[(-4,0),(F(-18,5),F(1,5)),(F(-7,2),F(-1,10)),(-1,0),(F(-7,10),F(1,10)),(0,3),(F(1,4),F(13,4)),(3,-2),(F(7,2),F(-21,10)),(4,0)]
centers=[(-4,0),(-1,0),(0,3),(3,-2)]
def score(a,c,p):return ((p[0]-c[0])/a)**2+((p[1]-c[1])*a)**2
def support(G,n):return sum(abs(dot(g,n)) for g in G)
bound=F(14,N)+F(2,den)
print('uniform quadrature support approximation bound',bound)
for a,c,G in zip(A,centers,gens):
 # A rational zonotope membership test by every facet normal to its generators.
 HH=[support(G,n) for n in normals];T=[];U=[]
 for i,p in enumerate(P):
  s=score(a,c,p)
  inside=s<1
  assert s<=F(7,10)**2 if inside else s>=F(13,10)**2
  if inside:T.append(i)
  q=(p[0]-c[0],p[1]-c[1])
  diff=[h-abs(dot(n,q)) for h,n in zip(HH,normals)]
  assert all(x for x in diff)
  if min(diff)>0:U.append(i)
 assert T==U
 print('shape a',a,'exact actual ellipse trace',T,'same rational zonotope trace',U,'generator count',len(G))
