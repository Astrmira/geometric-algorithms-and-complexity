#!/usr/bin/env python3
"""Exact integer checks of the rank-three determinant gradient and Peirce identity."""
from fractions import Fraction as F
import random
Z=(0,)*8;ONE=(1,)+(0,)*7
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def sc(x,c):return tuple(a*c for a in x)
def cj4(x):return (x[0],-x[1],-x[2],-x[3])
def qm(x,y):
 a,b,c,d=x;e,f,g,h=y
 return (a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e)
def conj(x):return (x[0],)+tuple(-a for a in x[1:])
def mul(x,y):
 a,b=x[:4],x[4:];c,d=y[:4],y[4:]
 return sub(qm(a,c),qm(cj4(d),b))+add(qm(d,a),qm(b,cj4(c)))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def qs(xs):
 s=Z
 for x in xs:s=add(s,x)
 return s
def mat(r,s,t,x,y,z):
 return [[sc(ONE,r),conj(x),conj(y)],[x,sc(ONE,s),z],[y,conj(z),sc(ONE,t)]]
I=mat(1,1,1,Z,Z,Z);E=mat(1,0,0,Z,Z,Z);ZERO=mat(0,0,0,Z,Z,Z)
def madd(A,B,c=1):return [[add(x,sc(y,c)) for x,y in zip(r,s)] for r,s in zip(A,B)]
def msc(A,c):return [[sc(x,c) for x in r] for r in A]
def mm(A,B):return [[qs(mul(A[i][k],B[k][j]) for k in range(3)) for j in range(3)] for i in range(3)]
def jp(A,B):return msc(madd(mm(A,B),mm(B,A)),F(1,2))
def tr(A):return sum(A[i][i][0] for i in range(3))
def beta(A,B):return sum(dot(A[i][j],B[i][j]) for i in range(3) for j in range(3))
def q(A):return (tr(A)**2-beta(A,A))/F(2)
def adj(A):return madd(madd(mm(A,A),A,-tr(A)),I,q(A))
def det(A):
 A2=mm(A,A);A3=jp(A2,A)
 return F(tr(A)**3,6)-F(tr(A)*tr(A2),2)+F(tr(A3),3)
def check(a):
 R=random.Random(11809+a)
 def qv():return tuple(R.randint(-4,4) if i<a else 0 for i in range(8))
 def M():return mat(*(R.randint(-4,4) for i in range(3)),qv(),qv(),qv())
 ct=0
 for i in range(80):
  X,L=M(),M();X2=mm(X,X);X3=jp(X2,X)
  de=det(X);qy=q(X)
  assert madd(madd(madd(X3,X2,-tr(X)),X,qy),I,-de)==ZERO
  assert tr(adj(X))==qy
  d1=det(madd(X,L))-det(madd(X,L,-1))
  d2=det(madd(X,L,2))-det(madd(X,L,-2))
  der=(8*d1-d2)/12
  assert der==beta(adj(X),L)
  h1=det(madd(I,L))-det(madd(I,L,-1))
  h2=det(madd(I,L,2))-det(madd(I,L,-2))
  assert (8*h1-h2)/12==tr(L)
  ct+=4
  # Half-Peirce construction, standard positive signature.
  u=mat(0,0,0,qv(),qv(),Z);la=beta(u,u)/F(2)
  if la:
   assert jp(E,u)==msc(u,F(1,2))
   u2=mm(u,u);v=madd(u2,E,-la)
   assert jp(E,v)==ZERO and tr(v)==la
   assert mm(v,v)==msc(v,la)
   f=msc(v,1/la);g=madd(madd(I,E,-1),f,-1)
   assert all(jp(M2,M2)==M2 and tr(M2)==1 for M2 in (E,f,g))
   assert jp(E,f)==jp(E,g)==jp(f,g)==ZERO
   ct+=6
 return ct
if __name__=='__main__':
 for a in (1,2,4,8):print('CHECK',a,check(a))
 print('PASS')
