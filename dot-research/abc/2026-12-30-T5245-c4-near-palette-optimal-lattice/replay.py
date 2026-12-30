#!/usr/bin/env python3
from fractions import Fraction as F
from math import sqrt
from sympy import Matrix,Rational,sqrt as S,simplify,Symbol,exp,series

def Pplus(k):return (k*k+3)**2/(16*k)
def Pminus(k):return (3*k*k+1)**2/(16*k**3)
def Ppair(k,z):
 A=(k+1/k)/2;B=(k-1/k)/2
 return A*(A*A*(9*z+6/z+1/z**3)-12*B*B/z)/16
def center_equal(k):
 A=(k+1/k)/2;B=(k-1/k)/2
 return A*(A*A-3*B*B/4)
def Fsym(w):
 # eigenvalues w,1/w; 45-degree symmetric shear/stretch.
 u=(w+1/w)/2;v=(w-1/w)/2;return Matrix([[Rational(u),Rational(v)],[Rational(v),Rational(u)]])
def Qdiag(k):return Matrix([[Rational(k),0],[0,Rational(1/k)]])
def Qrot(k,t):
 c,s=(1-t*t)/(1+t*t),2*t/(1+t*t)
 R=Matrix([[Rational(c),-Rational(s)],[Rational(s),Rational(c)]])
 return R*Qdiag(k)*R.T
u1=Matrix([(S(6)+S(2))/4,(S(6)-S(2))/4])
u2=Matrix([(S(6)-S(2))/4,(S(6)+S(2))/4])
u3=u2-u1;U=[u1,u2,u3]
assert all(simplify((u.T*u)[0])==1 for u in U)
Z=Symbol('z')
# Exact second-order near-palette bounds, and both cubic signs.
assert series((exp(3*Z)+6*exp(Z)+9*exp(-Z))/16,Z,0,4)==1+Rational(3,4)*Z**2+Rational(1,4)*Z**3+__import__('sympy').Order(Z**4)
assert series((exp(-3*Z)+6*exp(-Z)+9*exp(Z))/16,Z,0,4)==1+Rational(3,4)*Z**2-Rational(1,4)*Z**3+__import__('sympy').Order(Z**4)
checks=trianglechecks=0
for k in [F(1001,1000),F(101,100),F(41,40),F(209,200)]:
 A=(k+1/k)/2;B=(k-1/k)/2
 w=1-(B/A)**2/4;z=w*w
 f=Ppair(k,z);g=center_equal(k)
 assert Pminus(k)<=f<g<=Pplus(k)
 T=Fsym(w);assert T.det()==1
 V=[Matrix([0,0]),S(3)*T*u1,S(3)*T*u2]
 # True triangle circumradius from physical coordinates and two SPD metrics.
 for Q in [Qdiag(k),Qdiag(1/k)]:
  rows=Matrix([list(2*(Q*(V[i]-V[0]))) for i in [1,2]])
  rhs=Matrix([(V[i].T*Q*V[i])[0] for i in [1,2]])
  P=rows.inv()*rhs
  rr=simplify((P.T*Q*P)[0])
  assert simplify(rr-Rational(f))==0
  trianglechecks+=1
  product=simplify(__import__('functools').reduce(lambda a,x:a*(x.T*T.T*Q*T*x)[0], U, 1))
  assert simplify(product-Rational(f))==0
  checks+=1
 # Multipalette control: physical rotated Q, evaluate product/direct actual circumcircle
 # for the actual sheared triangle, then verify exact universal product bound without eigen square roots:
 # q-form eigen parameter is algebraic, compare via exact sympy numeric-independent signs.
 for t in [F(0),F(1,7),F(2,5),F(1)]:
  Q=Qrot(k,t)
  K=T.T*Q*T;tr=K.trace();lam=(tr+S(tr*tr-4))/2
  P0=simplify(__import__('functools').reduce(lambda a,x:a*(x.T*K*x)[0], U, 1))
  lower=(3*lam*lam+1)**2/(16*lam**3)
  upper=(lam*lam+3)**2/(16*lam)
  lo=simplify(P0-lower);hi=simplify(upper-P0)
  assert lo.is_nonnegative is True and hi.is_nonnegative is True,(k,t,lo,hi)
  checks+=1
 print('pair k',k,'exact sheared multiplier',f,'midpoint equilateral',g,'strict improvement',float(g-f),'relative gain',float((g-f)/g),flush=True)
print('PASS exact two-metric shear controls',trianglechecks,'actual circumcenter solves',checks,'algebraic product-bound controls')

triple=0;tripleU=[Matrix([S(3)/2,Rational(1,2)]),Matrix([0,1]),Matrix([-S(3)/2,Rational(1,2)])]
Arot=Matrix([[Rational(1,2),-S(3)/2],[S(3)/2,Rational(1,2)]])
V=[Matrix([0,0]),S(3)*tripleU[0],S(3)*tripleU[1]]
for k in [F(1001,1000),F(101,100),F(41,40),F(209,200)]:
 Qs=[simplify(Arot**j*Qdiag(k)*(Arot.T)**j) for j in range(3)]
 A=(k+1/k)/2
 assert simplify(sum(Qs,Matrix.zeros(2))-3*Rational(A)*Matrix.eye(2))==Matrix.zeros(2)
 for Q in Qs:
  prod=simplify(__import__('functools').reduce(lambda a,x:a*(x.T*Q*x)[0],tripleU,1))
  rows=Matrix([list(2*(Q*(V[i]-V[0]))) for i in [1,2]])
  rhs=Matrix([(V[i].T*Q*V[i])[0] for i in [1,2]])
  P=rows.inv()*rhs;rr=simplify((P.T*Q*P)[0])
  assert simplify(rr-Rational(Pminus(k)))==0 and simplify(prod-Rational(Pminus(k)))==0
  triple+=1
 assert Pplus(k)-Pminus(k)==(k-1/k)**3/16
 print('three directions',k,'exact minimum multiplier',Pminus(k),'full rotation gap',Pplus(k)-Pminus(k))
print('PASS exact three-direction matched minimum',triple,'actual metric circumcenter solves')
