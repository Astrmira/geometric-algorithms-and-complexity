#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from sympy import Matrix,Rational,sqrt as S,I,conjugate,re,im,simplify,expand_complex

def norm(z):return z[0]**2+z[0]*z[1]+z[1]**2
omega=Rational(1,2)+I*S(3)/2;delta=2*omega-1
def e(z):return z[0]+z[1]*omega
def mer(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1])
def ebar(z):return z[0]+z[1],-z[1]
def sc(k,z):return k*z[0],k*z[1]
def residue(z):return (z[0]-z[1])%3
bank={}
for a,b in product(range(-100,101),repeat=2):
 n=norm((a,b));bank[n]=(a,b)
L=Matrix([[S(3),S(3)/2],[0,Rational(3,2)]])
G=L.T*L
def rot_from_half_phase(W):
 z=e(W)/S(norm(W))
 c=S((1+re(z))/2)
 if c==0:return Matrix([[0,-1],[1,0]])
 s=simplify(-im(z)/(2*c))
 R=Matrix([[c,-s],[s,c]])
 assert simplify(R.T*R)==Matrix.eye(2)
 assert simplify((c-I*s)**2-z)==0
 return R
def actual_map(U,V):
 assert norm(U)-norm(V)==3 and (residue(U)+residue(V))%3==0
 u=simplify(e(U)/delta);v=simplify(e(V)/delta)
 A=simplify(Matrix([[re(u+v),-im(u-v)],[im(u+v),re(u-v)]]))
 assert A.det()==1
 C=simplify(L.inv()*A*L)
 assert C.det()==1 and all(x.is_Integer is True for x in C)
 return A
def metric(k,c,s):
 return simplify(Matrix([[c*c+s*s/k**2,(k-1/k)*s*c],[(k-1/k)*s*c,c*c+k*k*s*s]]))
def actual_control(k,R,U,V,cs):
 A=actual_map(U,V);Q=metric(k,*cs)
 assert simplify(R.T*Q*R-A.T*A)==Matrix.zeros(2)
 T=simplify(R*A.inv()*L)
 assert simplify(T.T*Q*T-G)==Matrix.zeros(2)
 # Actual metric circumcenter lies at the centroid. Check equations in the
 # exactly verified physical Gram; avoid uncontrolled numerical root approximations.
 gram=G;z=Matrix([Rational(1,3),Rational(1,3)])
 assert simplify(2*gram*z-Matrix([gram[0,0],gram[1,1]]))==Matrix.zeros(2,1)
 assert simplify((z.T*gram*z)[0])==1


three=[];six=[]
for m in range(5,81,2):
 N=(m*m-9)//4
 if N in bank:three.append(m)
for r in range(3,81,2):
 N=(r*r-1)//4
 if N in bank:six.append(r)
assert three[0]==5 and six[0]==7
print('3 physical directions resonance odd m<=80',three)
print('6 physical directions resonance odd r<=80',six)
checks3=checks6=0
for m in three[:3]:
 N=(m*m-9)//4;k=simplify(Rational(m,3)+S(Rational(m*m,9)-1))
 W=bank[N];E=((m-1)//2,1)
 if residue(E)!=residue(W):W=sc(-1,W)
 assert residue(E)==residue(W)
 R=rot_from_half_phase(W)
 for sg in [1,-1]:
  U=E if sg==1 else ebar(E);V=sc(-1,W)
  assert norm(U)==N+3 and norm(V)==N
  actual_control(k,R,U,V,(Rational(1,2),sg*S(3)/2));checks3+=1
 print('actual three-direction common optimal lattice m',m,'contrast',k,'base plus 2 exact metric radius²=1')
for r in six[:3]:
 W=bank[(r*r-1)//4];k=r+S(r*r-1);R=rot_from_half_phase(W)
 E=((r-1)//2,1);E3=((3*r-1)//2,1)
 for sg in [1,-1]:
  U=mer((-1,2),E if sg==1 else ebar(E));V=sc(-1,mer((-1,2),W))
  actual_control(k,R,U,V,(S(3)/2,Rational(sg,2)));checks6+=1
  U=E3 if sg==1 else ebar(E3);V=sc(-3,W)
  actual_control(k,R,U,V,(Rational(1,2),sg*S(3)/2));checks6+=1
 U=sc(r,(-1,2));V=sc(-2,mer((-1,2),W))
 actual_control(k,R,U,V,(0,1));checks6+=1
 print('actual six-direction common optimal lattice r',r,'contrast',k,'base plus 5 exact metric radius²=1')
print('PASS fully authentic equal-angle resonance lattices',checks3,'3-direction radius solves',checks6,'6-direction radius solves')
