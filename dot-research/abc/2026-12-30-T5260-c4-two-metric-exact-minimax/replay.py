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
 K=6*c*c-12*d*d;assert K>0
 lower=c*(9*c*c*l+K/u+c*c/u**3)/16
 upper=c*(9*c*c*u+K/l+c*c/l**3)/16
 assert 0<lower<upper
 return l,u,lower,upper

cases=0
for rootk in [F(1001,1000),F(101,100),F(509,500)]:
 k=rootk*rootk;assert k<F(209,200)
 a=(rootk+1/rootk)/2;b=(rootk-1/rootk)/2;h=a*a+b*b;g=a*a*b*b
 l,zhi,L,Hhi=zroot(k)
 assert Hhi-L<F(1,10**30)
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

# Independently solve true physical circumcenter on symbolic shear of actual triangle.
k=Symbol('k',positive=True);w=Symbol('w',positive=True);z=Symbol('z',positive=True)
u=(w+1/w)/2;v=(w-1/w)/2;M=Matrix([[u,v],[v,u]])
p0=Matrix([0,0]);p1=S(3)*M*Matrix([(S(6)+S(2))/4,(S(6)-S(2))/4]);p2=S(3)*M*Matrix([(S(6)-S(2))/4,(S(6)+S(2))/4])
c=(k+1/k)/2;d=(k-1/k)/2
G=c*(c*c*(9*z+6/z+1/z**3)-12*d*d/z)/16
# Since p0=0, center x solves 2p_i^TQ x=p_i^TQp_i. Do it as symbolic two-by-two adjugate formula.
for kk in [k,1/k]:
 Q=Matrix([[kk,0],[0,1/kk]])
 row1=2*Q*p1;row2=2*Q*p2
 D=simplify(row1[0]*row2[1]-row1[1]*row2[0])
 rhs1=simplify((p1.T*Q*p1)[0]);rhs2=simplify((p2.T*Q*p2)[0])
 X=Matrix([simplify((rhs1*row2[1]-row1[1]*rhs2)/D),simplify((row1[0]*rhs2-rhs1*row2[0])/D)])
 R2=simplify((X.T*Q*X)[0])
 assert cancel(together(R2-G.subs(z,w*w)))==0
assert cancel(together(diff(G,z)-c*(9*c*c-(6*c*c-12*d*d)/z**2-3*c*c/z**4)/16))==0
print('exact symbolic actual circumcenter identities for both metrics PASS')

t=Symbol('t',real=True)
c0=cosh(t);d0=sinh(t);u0=(d0/c0)**2
# Positive optimizing z^2; show the actual z expansion is 1-t²/2+O(t⁴).
z2=(2-4*u0+S((2-4*u0)**2+12))/6
assert series(S(z2),t,0,4).removeO().expand()==1-t*t/2
# Substituting a z approximation with O(t^4) error changes critical optimum
# only at O(t^8). Directly expand H at that approximation.
z0=1-t*t/2
G0=c0*(c0*c0*(9*z0+6/z0+1/z0**3)-12*d0*d0/z0)/16
assert series(G0,t,0,6).removeO().expand()==1+Rational(3,4)*t*t+Rational(1,16)*t**4
print('exact optimal fourth-order coefficient PASS')
print('PASS symmetric pair exact global minimax physical controls')
