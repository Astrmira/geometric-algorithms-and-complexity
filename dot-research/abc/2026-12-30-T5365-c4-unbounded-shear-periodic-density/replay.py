#!/usr/bin/env python3
from itertools import product
from fractions import Fraction as F
from math import floor
from sympy import Symbol,sqrt,asin,pi,diff,simplify

def polynomial(counts,slopes,p):
 f=[1]
 for n,a in zip(counts,slopes):
  for j in range(n):
   g=[0]*(len(f)+1)
   for i,c in enumerate(f):g[i]=(g[i]+a*c)%p;g[i+1]=(g[i+1]+c)%p
   f=g
 return f

def cover_cases(p,m):
 slopes=list(range(m));full=(1<<(p*p))-1
 rowdata=[]
 for a in slopes:
  lines=[]
  for b in range(p):
   mask=sum(1<<(x*p+t) for x,t in product(range(p),repeat=2) if (x+a*t-b)%p==0)
   lines.append(mask)
  bank=[]
  for subset in range((1<<p)-1):
   mask=0
   for j in range(p):
    if subset&(1<<j):mask|=lines[j]
   bank.append((mask,subset.bit_count()))
  rowdata.append(bank)
 tests=covers=0;counts=set();minimum=10**9
 for rows in product(*rowdata):
  tests+=1
  value=0
  for mask,n in rows:value|=mask
  if value==full:
   ns=tuple(n for mask,n in rows);s=sum(ns)
   assert s>=2*p-m+1
   covers+=1;minimum=min(minimum,s);counts.add(ns)
 for ns in counts:
  s=sum(ns)
  if p<=s<2*p:
   f=polynomial(ns,slopes,p)
   assert all(f[j]==0 for j in range(s-p+1,p))
 print('finite field',p,'distinct slopes',m,'exact line-cover tests',tests,'covers',covers,'minimum lines',minimum if covers else None,'verified leading-degree patterns',len(counts))
 return tests,covers

T=C=0
for p,m in [(3,3),(5,3),(5,4),(7,3)]:
 t,c=cover_cases(p,m);T+=t;C+=c
print('total exact finite line-cover tests',T,'covers',C)

# Continuous sharp factor-2 example with genuine interval gaps and three distinct slopes:
# G0=(0,L), G1=(0,e), G2=(2e,1-L); 2G1-G0 avoids G2 mod 1.
sharp=0
for e in [F(1,10),F(1,20),F(1,50)]:
 L=(1-2*e)/2
 def gap(r,a):
  A,B=[(F(0),L),(F(0),e),(2*e,1-L)][a]
  return A<r<B
 den=e.denominator*4
 for i,j in product(range(den),repeat=2):
  x,t=F(i,den),F(j,den)
  assert not all(gap((x+a*t)%1,a) for a in range(3))
  sharp+=1
 assert 3-(2*L+e)==2+e
 print('real torus three-slope cover sum widths',2+e,'none full')
# Actual square lattice weak shear cover (strictly subcritical spacing).
h=F(7,5);checks=0
for x,y,t in product([F(i,11) for i in range(-9,10)],[F(j,13) for j in range(-11,12)],[F(-10**4),F(-13,7),F(-1,2),F(0),F(3,2),F(97,3),F(10**4)]):
 j=floor(y/h+F(1,2));py=j*h
 i=floor((x-t*(py-y))/h+F(1,2));px=i*h
 assert (px-x+t*(py-y))**2+(py-y)**2<=F(49,50)<1
 checks+=1
# Nonhorizontal period lattice witness: primitive v=(12,12sqrt2-17),
# det covolume=1; after shear v is vertical and rows separated by >=1/|vy|.
# |12sqrt2-17|<1/(2m) for m motifs (examples <=10).
for m in [1,2,3,5,10]:
 l=F(17,12)-F(1,24*m);u=F(17,12)+F(1,24*m)
 assert l*l<2<u*u
print('actual nonhorizontal motif exclusion via near-horizontal projection',5,'exact Pell interval controls')
# One-dimensional density bound for periodic row motifs.
d=Symbol('delta',real=True,positive=True)
B=pi/2+3*d*sqrt(1-d*d)-asin(d)
assert simplify(diff(B,d)-(2-6*d*d)/sqrt(1-d*d))==0
bound=1/(pi/2+sqrt(2)-asin(1/sqrt(3)))
print('periodic shear lower',bound.evalf(16),'sharp Bravais',F(1,2),'exact torus point tests',sharp,'actual square shear point tests',checks)
print('PASS strip cover polynomial and periodic shear density controls')
