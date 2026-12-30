#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from math import sqrt
from sympy import Matrix,Rational,sqrt as S,Symbol,simplify,cancel,together,diff,series,cosh,sinh
# Complex rational arithmetic, independent of angle-product formula.
def cadd(a,b):return a[0]+b[0],a[1]+b[1]
def cneg(a):return -a[0],-a[1]
def csub(a,b):return cadd(a,cneg(b))
def cmul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def cs(k,a):return k*a[0],k*a[1]
def cbar(a):return a[0],-a[1]
def cn(a):return a[0]*a[0]+a[1]*a[1]
def cp(a,n):
 q=(F(1),F(0))
 for _ in range(n):q=cmul(q,a)
 return q
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def hyp(t):return (1+t*t)/(1-t*t),2*t/(1-t*t)
def mat(u,v):return ((u[0]+v[0],-u[1]+v[1]),(u[1]+v[1],u[0]-v[0]))
def mult_real(T,k):
 a,b=T[0];c,d=T[1]
 A=k*a*a+c*c/k;B=k*a*b+c*d/k;C=k*b*b+d*d/k
 assert A*C-B*B==1
 return A*((A+3*C)**2-12*B*B)/16
def H(k,z):
 c=(k+1/k)/2;d=(k-1/k)/2
 return c*(c*c*(9*z+6/z+1/z**3)-12*d*d/z)/16
def zroot(k):
 c=(k+1/k)/2;d=(k-1/k)/2;h=(d/c)**2
 f=lambda z:3*z**4-(2-4*h)*z*z-1
 l,u=F(1,2),F(1);assert f(l)<0<f(u)
 for _ in range(120):
  m=(l+u)/2
  if f(m)<0:l=m
  else:u=m
 assert f(l)<0<=f(u)
 K=6*c*c-12*d*d
 lower=c*(9*c*c*l+(K/u if K>=0 else K/l)+c*c/u**3)/16
 upper=c*(9*c*c*u+(K/l if K>=0 else K/u)+c*c/l**3)/16
 assert 0<lower<upper
 return l,u,lower,upper

cases=0
for rootk in [F(2),F(3),F(5),F(10)]:
 k=rootk*rootk;assert k>F(209,200)
 a=(rootk+1/rootk)/2;b=(rootk-1/rootk)/2;h=a*a+b*b;g=a*a*b*b
 l,zhi,L,Hhi=zroot(k)
 assert Hhi-L<F(1,10**28)
 m=(l+zhi)/2;best=H(k,m)
 c=(k+1/k)/2;d=(k-1/k)/2;mid=c*(c*c-3*d*d/4)
 assert Hhi<mid
 for t,alpha,beta in product([F(0),F(1,1000),F(1,100),F(1,5),F(3,5)],[F(0),F(1,7),F(2,3),F(-3,4)],[F(1,9),F(-1,4),F(1),F(2)]):
  r,s=hyp(t);ea,eb=unit(alpha),unit(beta)
  u=cs(r,ea);v=cs(s,eb);T=mat(u,v)
  assert cn(u)-cn(v)==1
  assert T[0][0]*T[1][1]-T[0][1]*T[1][0]==1
  X=cadd(cp(u,3),cp(v,3))
  Y=cadd(cs(r*r*s,cp(ea,3)),cs(s*s*r,cp(eb,3)))
  D=cmul(ea,eb)
  A=cadd(cs(a**3,X),cs(3*a*b*b,cmul(D,cbar(Y))))
  B=cadd(cs(3*a*a*b,cmul(cbar(D),Y)),cs(b**3,cbar(X)))
  direct=[]
  for sign in [1,-1]:
   uu=cadd(cs(a,u),cs(sign*b,cbar(v)));vv=cadd(cs(a,v),cs(sign*b,cbar(u)))
   val=cn(cadd(cp(uu,3),cp(vv,3)))
   direct.append(val)
   assert val==cn(cadd(A,cs(sign,B)))==mult_real(T,k if sign==1 else 1/k)
  y2=cn(Y);X2=cn(X);tt=r*r+s*s
  assert X2-y2==tt
  Z=cmul(cbar(D),cmul(X,Y))
  avg=(direct[0]+direct[1])/2
  assert avg==h*((1+g)*tt+(1+10*g)*y2+6*g*Z[0])
  assert Z[0]**2<=X2*y2
  # Exact critical-point bracket and real triangle products, not float lower tests.
  assert max(direct)>=best
  cases+=1
 print('exact pair k',k,'z optimum bracket midpoint',float(m),'m bracket midpoint',float((L+Hhi)/2),'strict gain vs midpoint',float(mid-Hhi),flush=True)
print('exact arbitrary affine complex-real checks',cases)


# The normalized-y square factorization removes the small-contrast hypothesis.
W=Symbol('w',positive=True);g=Symbol('g',nonnegative=True)
assert simplify((1+g)+(1+10*g)*W**2-6*g*W*S(1+W*W)-(1+W*W+g*(S(1+W*W)-3*W)**2))==0
# Eisenstein arithmetic in the integral basis 1,omega (omega=e^{i*pi/3}).
def ep(a,b):return a[0]+b[0],a[1]+b[1]
def eneg(a):return -a[0],-a[1]
def em(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]
def normE(a):return a[0]**2+a[0]*a[1]+a[1]**2
def divdelta(P):
 p,q=P;assert (p-q)%3==0
 return (p+2*q)//3,(-2*p-q)//3
delta=(-1,2);assert normE(delta)==3
# Every inspected actual integer lattice automorphism yields norm pair N,N+3.
G=((F(1),F(1,2)),(F(1,2),F(1)))
GI=((F(4,3),F(-2,3)),(F(-2,3),F(4,3)))
def mm(A,B):return tuple(tuple(sum(A[i][l]*B[l][j] for l in range(2)) for j in range(2)) for i in range(2))
def tr(A):return A[0][0]+A[1][1]
def trans(A):return tuple(zip(*A))
seen=set();matchecks=0
for a,b,c,d in product(range(-8,9),repeat=4):
 if a*d-b*c!=1:continue
 M=((a,b),(c,d))
 V=( -(b+c), a+c-d )
 U=ep(em(delta,(a,c)),eneg(V))
 N=normE(V)
 assert normE(U)==N+3
 assert (ep(U,V)[0]-ep(U,V)[1])%3==0
 assert tr(mm(GI,mm(trans(M),mm(G,M))))==2+F(4*N,3)
 seen.add(N);matchecks+=1
# Conversely every represented pair of norms in a finite complete bank reconstructs a matrix.
norms={}
for a,b in product(range(-40,41),repeat=2):
 N=a*a+a*b+b*b
 if N<=503:norms[N]=(a,b)
hits=[]
for N in range(501):
 if N not in norms or N+3 not in norms:continue
 U,V=norms[N+3],norms[N]
 if (ep(U,V)[0]-ep(U,V)[1])%3:U=eneg(U)
 P=divdelta(ep(U,V));Q=ep(em(P,(1,-1)),U)
 M=((P[0],Q[0]),(P[1],Q[1]))
 assert M[0][0]*M[1][1]-M[0][1]*M[1][0]==1
 assert tr(mm(GI,mm(trans(M),mm(G,M))))==2+F(4*N,3)
 hits.append(N)
print('exact SL2Z automorphism controls',matchecks,'distinct norms',len(seen),'reverse norm-pair matrices up to 500',len(hits),'first resonance norms',hits[:25])
# Actual equilateral lattice sites and two different metric primitive triangles,
# computed with rational arithmetic in its actual axial basis.
def circum2(Q,P):
 p,q,r=P
 e=(q[0]-p[0],q[1]-p[1]);f=(r[0]-p[0],r[1]-p[1])
 def dot(a,b):return sum(x*y for x,y in zip(a,b))
 def mv(A,x):return tuple(dot(row,x) for row in A)
 a=tuple(2*x for x in mv(Q,e));b=tuple(2*x for x in mv(Q,f))
 d=a[0]*b[1]-a[1]*b[0];v=dot(e,mv(Q,e));w=dot(f,mv(Q,f))
 z=((v*b[1]-a[1]*w)/d,(a[0]*w-v*b[0])/d)
 return dot(z,mv(Q,z))
# Axial basis vectors are (sqrt(3),0),(sqrt(3)/2,3/2), Gram=3G (unit-circumradius triangles).
G3=tuple(tuple(3*x for x in row) for row in G)
T1=((0,0),(1,0),(0,1));assert circum2(G3,T1)==1
for n in [1,2,3,5,10,20]:
 M=((1,n),(0,1));MInv=((1,-n),(0,1))
 Q=mm(trans(M),mm(G3,M))
 T2=((0,0),(1,0),(-n,1))
 assert circum2(Q,T2)==1
 assert circum2(Q,T1)>1
 assert tr(mm(GI,mm(trans(M),mm(G,M))))==2+F(4*n*n,3)
 print('true common lattice shear',n,'different primitive triangles R2=1',circum2(G3,T1),circum2(Q,T2),'same primitive R2 under other metric',circum2(Q,T1))
print('PASS all-aspect triangle minimax and exact simultaneous-covering resonance arithmetic')
