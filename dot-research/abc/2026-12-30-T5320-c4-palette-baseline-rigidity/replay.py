#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from sympy import Matrix,Rational,sqrt as S,simplify
I=Matrix.eye(2);Q1=Matrix([[3,0],[0,Rational(1,3)]])
Rphi=Matrix([[S(13)/4,-S(3)/4],[S(3)/4,S(13)/4]])
Q2=simplify(Rphi*Q1*Rphi.T)
assert Q2==Matrix([[Rational(5,2),S(39)/6],[S(39)/6,Rational(5,6)]])
Qs=[I,Q1,Q2]
for A,B in [(I,Q1),(I,Q2),(Q1,Q2)]:
 assert A.det()==B.det()==1
 assert simplify((A.inv()*B).trace())==Rational(10,3)
L=Matrix([[S(3),S(3)/2],[0,Rational(3,2)]])
Aut=Matrix([[1,1],[-2,-1]])
A=simplify(L*Aut*L.inv())
assert simplify(A.T*A)==Q1
# Actual pair lattice basis matrices of the optimal covers.
Rtheta=Matrix([[S(3)/4,-S(13)/4],[S(13)/4,S(3)/4]])
B12=simplify(Matrix([[1/S(3),0],[0,S(3)]])*Rtheta*L)
banks=[(I,Q1,L),(I,Q2,Rphi*L),(Q1,Q2,B12)]
circ=0
for idx,(Qi,Qj,B) in enumerate(banks):
 assert simplify(B.det())==3*S(3)/2
 for Q,V in [(Qi,B),(Qj,B*Aut.inv())]:
  p,q=V[:,0],V[:,1]
  rows=Matrix([list(2*Q*p),list(2*Q*q)])
  rhs=Matrix([(p.T*Q*p)[0],(q.T*Q*q)[0]])
  c=simplify(rows.inv()*rhs)
  r2=simplify((c.T*Q*c)[0])
  assert r2==1 and simplify(V.T*Q*V)==simplify(L.T*L)
  circ+=1
 print('actual individually optimal pair',idx,'two different primitive actual radius²',1,1)
# Enumerate norm4 and norm1 exactly and their compatible Gram high axes.
def norm(a):return a[0]**2+a[0]*a[1]+a[1]**2
N4=[(a,b) for a,b in product(range(-3,4),repeat=2) if norm((a,b))==4]
N1=[(a,b) for a,b in product(range(-3,4),repeat=2) if norm((a,b))==1]
assert len(N4)==len(N1)==6
R60=Matrix([[Rational(1,2),-S(3)/2],[S(3)/2,Rational(1,2)]])
edgeforms=[simplify(R60**j*Q1*(R60.T)**j) for j in range(3)]
omega=Rational(1,2)+__import__('sympy').I*S(3)/2;delta=2*omega-1
compat=0;types=set()
for U,V in product(N4,N1):
 if (U[0]+V[0]-U[1]-V[1])%3:continue
 u=simplify((U[0]+U[1]*omega)/delta);v=simplify((V[0]+V[1]*omega)/delta)
 C=simplify(Matrix([[__import__('sympy').re(u+v),-__import__('sympy').im(u-v)],[__import__('sympy').im(u+v),__import__('sympy').re(u-v)]]))
 assert C.det()==1
 Q=simplify(C.T*C)
 assert Q in edgeforms;types.add(edgeforms.index(Q));compat+=1
assert len(types)==3 and Q2 not in edgeforms
assert not any(norm(a)==6 for a in product(range(-4,5),repeat=2))
print('norm1/norm4 compatible real automorphism forms',compat,'exact high-direction types',len(types),'Q2 incompatible with Q1-edge orientation')

# Biquadratic exact ordered field Q(sqrt3,sqrt13), encoded x+y sqrt13, x,y in Q(sqrt3).
def add3(a,b):return a[0]+b[0],a[1]+b[1]
def neg3(a):return -a[0],-a[1]
def m3(a,b):return a[0]*b[0]+3*a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def s3(k,a):return k*a[0],k*a[1]
def sign3(a):
 p,q=a
 if not q:return (p>0)-(p<0)
 if not p:return (q>0)-(q<0)
 if p*q>0:return (p>0)-(p<0)
 t=p*p-3*q*q;assert t
 return ((p>0)-(p<0)) if t>0 else ((q>0)-(q<0))
def pair(a,b=0,c=0,d=0):return ((F(a),F(b)),(F(c),F(d)))
def add(a,b):return add3(a[0],b[0]),add3(a[1],b[1])
def neg(a):return neg3(a[0]),neg3(a[1])
def mul(a,b):return add3(m3(a[0],b[0]),s3(13,m3(a[1],b[1]))),add3(m3(a[0],b[1]),m3(a[1],b[0]))
def scale(k,a):return s3(k,a[0]),s3(k,a[1])
def sign(a):
 x,y=a;X,Y=sign3(x),sign3(y)
 if not Y:return X
 if not X:return Y
 if X==Y:return X
 t=sign3(add3(m3(x,x),s3(-13,m3(y,y))))
 assert t
 return X if t>0 else Y
def sub(a,b):return add(a,neg(b))
def rotateT(Q,c,s):
 # relative R^T Q R, all c,s rational (tan-half-angle).
 A,B,C=Q
 return (add(add(scale(c*c,A),scale(2*c*s,B)),scale(s*s,C)),
         add(scale(c*s,sub(C,A)),scale(c*c-s*s,B)),
         add(add(scale(s*s,A),scale(-2*c*s,B)),scale(c*c,C)))
def trprod(A,B):
 return add(add(mul(A[0],B[0]),scale(2,mul(A[1],B[1]))),mul(A[2],B[2]))
def inv(A):return A[2],neg(A[1]),A[0]
def edge2(Q,p):
 i,j=p;x=F(i)+F(j,2);y=F(3*j,2)
 return add(add(scale(3*x*x,Q[0]),scale(y*y,Q[2])),mul(pair(0,2*x*y),Q[1]))
Qb=[(pair(3),pair(0),pair(F(1,3))),(pair(F(5,2)),pair(0,0,0,F(1,6)),pair(F(5,6)))]
edge=[(pair(3),pair(0),pair(F(1,3))),(pair(1),pair(0,F(2,3)),pair(F(7,3))),(pair(1),pair(0,F(-2,3)),pair(F(7,3)))]
eta=(3*F(7,4)**2+1)**2/(16*F(7,4)**3)-1
assert eta==F(4617,21952)
U=[((a,c),(b,d)) for a,b,c,d in product(range(-5,6),repeat=4) if a*d-b*c==1]
checks=0
for t in [F(0),F(1,20),F(1,8),F(1,5),F(1,3),F(1,2),F(1),F(-1,4),F(-1),F(3)]:
 c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 found=None
 for j,Q in enumerate(Qb):
  Qr=rotateT(Q,c,s)
  if all(sign(sub(trprod(inv(E),Qr),pair(F(7,3))))>=0 for E in edge):
   found=(j,Qr);break
 assert found is not None
 idx,Q=found
 for a,b in U:
  p=mul(mul(edge2(Q,a),edge2(Q,b)),edge2(Q,(b[0]-a[0],b[1]-a[1])))
  assert sign(sub(p,pair(27*(1+eta))))>=0
  checks+=1
 print('physical lattice orientation half-angle',t,'uniformly obstructing metric',idx+1,'primitive physical radius checks',len(U))
print('PASS pairwise resonant but jointly incompatible triple',circ,'actual pair radius solves',checks,'exact algebraic real primitive checks; eta',eta)
