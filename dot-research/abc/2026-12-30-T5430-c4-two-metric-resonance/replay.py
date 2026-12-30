#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt
from sympy import Matrix,Rational,sqrt as S,simplify

def PP(s):return (s*s+3)**2/(16*s)
def PM(s):return (3*s*s+1)**2/(16*s**3)
base=Matrix([[S(3),S(3)/2],[0,Rational(3,2)]])
def radius2(Q,B):
 p,q=B[:,0],B[:,1]
 z=simplify((p.T*Q*p)[0]*(q.T*Q*q)[0]*((q-p).T*Q*(q-p))[0]/(4*B.det()**2*Q.det()))
 return z
def prod(K):
 a,b,c=K[0,0],K[0,1],K[1,1]
 return simplify(a*((a+3*c)**2-12*b*b)/16)
checks=0
for n in [1,3,10,50,100,1000]:
 # Actual physical lattice automorphism induced by the integer lattice basis shear.
 A=Matrix([[1,2*n/S(3)],[0,1]])
 W=Matrix([[1,n],[0,1]])
 assert simplify(A*base-base*W)==Matrix.zeros(2)
 lam=(n+S(n*n+3))/S(3)
 R=Matrix([[1,-lam],[lam,1]])/S(1+lam**2)
 L=Matrix([[lam,-1],[1,lam]])/S(1+lam**2)
 assert simplify(R.T*R)==Matrix.eye(2) and simplify(L.T*L)==Matrix.eye(2)
 assert simplify(L*Matrix([[lam,0],[0,1/lam]])*R.T-A)==Matrix.zeros(2)
 s=Rational(10*n+1,10*n);k=lam*s
 M=Matrix([[k,0],[0,1/k]])
 F0=Matrix([[1/S(s),0],[0,S(s)]])*R.T
 B2=simplify(M*F0*A.inv())
 assert simplify(B2-Matrix([[S(s),0],[0,1/S(s)]])*L.T)==Matrix.zeros(2)
 assert simplify(F0.det())==1 and simplify(B2.det())==1
 # Both actual domain triangles have primitive basis area of the SAME lattice.
 T1=F0*base;T2=F0*base*W.inv()
 assert simplify(T1.det()-3*S(3)/2)==0 and simplify(T2.det()-T1.det())==0
 for Q,T,G in [(Matrix.eye(2),T1,F0.T*F0),(M.T*M,T2,B2.T*B2)]:
  G=simplify(G)
  assert simplify(G.trace()-s-1/s)==0 and simplify(G.det())==1
  actual=radius2(Q,T);expected=prod(G)
  assert simplify(actual-expected)==0
  assert simplify(actual-PM(s)).is_nonnegative is True
  assert simplify(PP(s)-actual).is_nonnegative is True
  checks+=1
 print('actual same lattice, different primitives n',n,'k approx',k.evalf(12),'shape s',s,'actual bound factor',PP(s),flush=True)

def isnorm(n):
 if n==0:return True
 p=2
 while p*p<=n:
  e=0
  while n%p==0:n//=p;e+=1
  if p%3==2 and e%2:return False
  p+=1
 return n==1 or n%3!=2
def res(N):return isnorm(N) and isnorm(N+3)
def sqrtbr(a,scale=10**40):
 q=isqrt(a.numerator*scale*scale//a.denominator)
 return F(q,scale),F(q+1,scale)
def lam2br(N):
 l,u=sqrtbr(F(N*(N+3)))
 return (2*N+3+2*l)/3,(2*N+3+2*u)/3

for k in map(F,[2,3,4,10,50,100,1000]):
 target=F(3,4)*(k-1/k)**2
 n=target.numerator//target.denominator
 assert target!=n
 lo=n
 while not res(lo):lo-=1
 hi=n+1
 while not res(hi):hi+=1
 l0,l1=lam2br(lo);u0,u1=lam2br(hi)
 assert l1<k*k<u0
 s2lo=min(k*k/l1,u0/(k*k));s2hi=min(k*k/l0,u1/(k*k))
 s0=sqrtbr(s2lo)[0];s1=sqrtbr(s2hi)[1]
 assert 1<s0<=s1 and (s1-s0)<F(1,10**37)
 lower=PM(s0);upper=PP(s1)
 assert lower>1 and upper>lower
 print('contrast',k,'neighbor resonance norms',lo,hi,'exp Delta approx',float((s0+s1)/2),'Bravais lower excess',float(lower-1),'Bravais upper excess',float(upper-1))
print('PASS exact different-primitive Bravais shear-resonance controls',checks,'actual metric physical radius solves')
