#!/usr/bin/env python3
from sympy import symbols,sqrt,Rational as R,simplify,diff,Eq
u,p0=symbols('u p',positive=True)
F0=u**(1-p0)*(1-u*u)**(p0/2)
assert simplify(diff(F0,u,2)/F0-p0*(p0-u*u-1)/(u*u*(1-u*u)**2))==0
for lam in (R(101,100),R(6,5),R(3,2),R(2),R(5,2),R(11,4)):
 r=2*sqrt(2*(lam-1))/(lam+1)
 if (r<=sqrt(2)-1)==True:
  print('lambda',lam,'rectangle optimal in mixture family, gamma',1/sqrt(2));continue
 p=2*r/(1+r*r);q=(1-r*r)/(1+r*r)
 assert simplify(p*p+q*q-1)==0 and simplify(p*r+q-1)==0
 t=(p-q)/(p-q+1-r)
 gam=simplify((1+r*r)/(1+2*r-r*r))
 assert simplify(t*r+(1-t)*p-gam)==0 and simplify(t+(1-t)*q-gam)==0
 assert simplify(gam-r).is_positive and simplify(gam-1/sqrt(2)).is_positive
 print('lambda',lam,'gamma',gam,'old cap gamma',r,'mixture axes/sphere tangent identity exact')
 if lam==2:
  x=R(118,125);y=R(0);assert simplify(x-r).is_positive
  dx=simplify(x-(1-t)*p);dy=R(0)
  assert dx.is_positive
  # normalized residual in the cap, y=0: x_res < r
  assert simplify(r-dx/t).is_positive
  assert simplify(gam-x).is_positive
  print('actual rational point',x,'strictly excluded by cap, strictly included by hybrid')
