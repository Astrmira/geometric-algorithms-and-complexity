#!/usr/bin/env python3
from fractions import Fraction as F
from sympy import Symbol,Poly,oo
from mpmath import mp
X=Symbol('x')
mp.dps=65

def actual_origin_roots(l,t):
 c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 q=Poly((c+s*X)**l+(-s+c*X)**l-1-X**l,X)
 assert q.degree()==l
 assert q.gcd(q.diff()).degree()==0
 # Each real projective direction gives two opposite genuine physical intersections.
 assert q.count_roots(-oo,oo)==4
 return 8

def physical_integral(l,t):
 c0=(1-t*t)/(1+t*t);s0=2*t/(1+t*t)
 c=mp.mpf(c0.numerator)/c0.denominator
 s=mp.mpf(s0.numerator)/s0.denominator
 q=mp.mpf(l)/(l-1)
 def H(a,b):return (abs(a)**q+abs(b)**q)**(1/q)
 # Actual superellipse boundary first octant: x=(1-y^l)^(1/l),
 # outward normal (1,(y/x)^(l-1)) unnormalized, norm*dy=arc length.
 # D4 symmetry replaces the 8 arcs by four reflected pairs.
 def integrand(y):
  x=(1-y**l)**(mp.mpf(1)/l)
  v=(y/x)**(l-1)
  return H(c+s*v,-s+c*v)+H(c-s*v,s+c*v)-2*H(1,v)
 top=2**(-mp.mpf(1)/l)
 r=(s/c)**(mp.mpf(1)/(l-1))
 split=r/(1+r**l)**(mp.mpf(1)/l)
 knots=sorted(set([mp.mpf(0),top]+[a*split for a in [mp.mpf(1)/8,mp.mpf(1)/2,1,2,8] if a*split<top]))
 value=4*mp.quad(integrand,knots)
 assert value>0
 return value,2*mp.atan(mp.mpf(t.numerator)/t.denominator)

checks=0
for l in [4,6,8,12]:
 p=mp.mpf(l-2)/(l-1)
 J=mp.beta(1-p,1-p)+2*mp.beta(1-p,2*p-1)
 C=2*J/(l+1)
 exp=1+mp.mpf(2)/(l-1)
 for k in [2,4,6,8]:
  t=F(1,10**k)
  N=actual_origin_roots(l,t)
  area,phi=physical_integral(l,t)
  ratio=area/(C*phi**exp)
  assert mp.mpf('0.7')<ratio<mp.mpf('1.3')
  if k==8:assert abs(ratio-1)<mp.mpf('.01')
  checks+=1
  print('l',l,'half-angle',t,'actual centered crossings',N,'power',mp.nstr(exp,12),'constant',mp.nstr(C,14),'ratio',mp.nstr(ratio,14),flush=True)
print('PASS actual analytic superellipses',checks,'exact Sturm origin controls and high-precision independent boundary integral checks')
