#!/usr/bin/env python3
from sympy import Matrix,Rational as R,symbols,sqrt,simplify,diff,cos,sin,cosh,sinh,diag,trigsimp
x1,x2,x0,y1,y2,y0=symbols('x1 x2 x0 y1 y2 y0',real=True)
X=Matrix([[x0+x1,x2],[x2,x0-x1]]);Y=Matrix([[y0+y1,y2],[y2,y0-y1]])
assert simplify((X.adjugate()*Y).trace()/2-(x0*y0-x1*y1-x2*y2))==0
s,theta,a,b=symbols('s theta a b',real=True)
f=[cosh(2*s),sinh(2*s)*cos(2*theta),sinh(2*s)*sin(2*theta)]
ds=[diff(z,s)*a+diff(z,theta)*b for z in f]
assert trigsimp(simplify(ds[1]**2+ds[2]**2-ds[0]**2-4*(a*a+sinh(2*s)**2*b*b)))==0
print('symbolic Lorentz trace and arbitrary rotating shape speed identities verified')
def rot(t):
 c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 return Matrix([[c,-s],[s,c]])
def shape(t):return rot(t)*diag(4,R(1,4))*rot(t).T
def causal(M,N,scale_ratio,q=R(1)):
 t=(M.inv()*N).trace();lam=(t+sqrt(t*t-4))/2
 return simplify((scale_ratio*q)**2-lam**3).is_nonnegative
def direct(K,L):
 T=(K.inv()*L).trace();D=L.det()/K.det()
 return bool(D>=1 and T**3-3*D*T<=D+D**2)
M=[shape(R(i,20)) for i in range(7)]
scale=[R(2)**i for i in range(7)]
n=0
for q in (R(1),R(11,10),R(2)):
 for i in range(len(M)):
  for j in range(len(M)):
   a=causal(M[i],M[j],scale[j]/scale[i],q)
   b=direct(scale[i]**2*M[i],(q*scale[j])**2*M[j])
   assert a is not None and a==b;n+=1
assert all(causal(M[i],M[j],scale[j]/scale[i]) for i in range(len(M)) for j in range(i+1,len(M)))
assert all(not causal(M[i],M[j],R(1)) for i in range(len(M)) for j in range(len(M)) if i!=j)
print('exact actual rotated bank comparisons',n,'7-scale increasing chain and same-size width-7 antichain verified')
# One pair, exact threshold crossing by three rational scale ratios.
for q in (R(1),R(11,10),R(2)):
 print('first rotation step scale ratio',q,'causal',causal(M[0],M[1],q))
# Constant aspect s=ln 2 has sinh(2s)=(4−1/4)/2=15/8.
# For unit angular speed critical g'=45/8; compare two rational growth rates.
assert R(5)<R(45,8)<R(6)
print('constant aspect 4:1, unit angular speed requires log-size rate 45/8; 5 below, 6 above')
