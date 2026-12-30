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

from itertools import product
from collections import defaultdict
# True exact same-lattice two-primitives at the first nontrivial resonance.
A=Matrix([[1,2/S(3)],[0,1]])
Wint=Matrix([[1,1],[0,1]])
lam=S(3)
R=Matrix([[Rational(1,2),-S(3)/2],[S(3)/2,Rational(1,2)]])
L=Matrix([[S(3)/2,-Rational(1,2)],[Rational(1,2),S(3)/2]])
assert simplify(L*Matrix([[lam,0],[0,1/lam]])*R.T-A)==Matrix.zeros(2)
cases=0
for k in [Rational(7,4),Rational(2),Rational(43,20),Rational(17,10),Rational(173,100)]:
 increasing=k>lam; s=k/lam if increasing else lam/k
 X=Matrix([[S(lam/k),0],[0,S(k/lam)]])*R.T
 M=Matrix([[k,0],[0,1/k]])
 Y=simplify(M*X*A.inv())
 U=simplify(X.T*X);V=simplify(Y.T*Y)
 assert simplify((U.inv()*A.T*V*A).trace()-(k*k+1/k**2))==0
 for Q,T in [(Matrix.eye(2),X*base),(M.T*M,X*base*Wint.inv())]:
  rr=radius2(Q,T)
  expected=PM(s) if increasing else PP(s)
  assert simplify(rr-expected)==0
  cases+=1
 if increasing:
  assert k>=lam and k*k<2+S(7)
 print('actual first-resonance lattice contrast',k,'increasing',bool(increasing),'same multiplier',expected.evalf(14),'actual pair trace identity exact')
# Exact arithmetic cubic phase statistics for all compatible norm-pair automorphisms.
def times(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1])
def norm(a):return a[0]**2+a[0]*a[1]+a[1]**2
def re3(a):
 q=times(times(a,a),a)
 return F(q[0])+F(q[1],2)
N=500;bank=defaultdict(list)
for a,b in product(range(-40,41),repeat=2):
 n=norm((a,b))
 if n<=N+3:bank[n].append((a,b))
pairs=0;phasechecks=0
for n in range(1,N+1):
 if not bank[n] or not bank[n+3]:continue
 numer=[]
 for u,v in product(bank[n+3],bank[n]):
  if (u[0]+v[0]-u[1]-v[1])%3:continue
  # Cplus=-2 Re(U^3)Re(V^3)/(N(N+3))^(3/2).
  q=-2*re3(u)*re3(v);numer.append(q)
  assert q*q<=4*(n*(n+3))**3
  phasechecks+=1
 den=S(n*(n+3))**3
 lo=Rational(min(numer))/den;hi=Rational(max(numer))/den
 if n==1:assert lo==hi==-2
 if n==9:assert lo==hi==0
 if n in [1,4,9,13,16,25,49,121,361]:print('resonance norm',n,'automorphism Cplus min/max',lo,hi)
 pairs+=1
# Six true physical shear matrices and SVD angle vs Eisenstein complex identity.
for n in [1,2,3,5,10,20]:
 lam=(n+S(n*n+3))/S(3)
 # R high direction (1,lambda), L high (lambda,1)
 cR=(1-15*lam**2+15*lam**4-lam**6)/(1+lam**2)**3
 cL=(lam**6-15*lam**4+15*lam**2-1)/(1+lam**2)**3
 # delta*u = n+delta = (n-1)+2omega; delta*v=-n.
 expected=Rational(-2*re3((n-1,2))*re3((-n,0)))/(S(n*n*(n*n+3))**3)
 assert simplify(cL-cR-expected)==0
 print('true shear n',n,'Cplus',simplify(expected),'Cminus',simplify(-expected))
print('PASS exact resonance cubic arithmetic and actual one-sided lattice controls',cases,'true metric radius solves',pairs,'norm pairs',phasechecks,'phase controls')
