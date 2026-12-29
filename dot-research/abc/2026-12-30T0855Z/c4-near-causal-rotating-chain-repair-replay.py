#!/usr/bin/env python3
from sympy import Matrix,Rational as R,symbols,sqrt,simplify,diff,diag,cos,sin,sinh,cosh,exp,trigsimp
t,g,s,theta=symbols('t g s theta',real=True)
gp,sp,tp=symbols('gp sp tp',real=True)
Rot=Matrix([[cos(theta),-sin(theta)],[sin(theta),cos(theta)]])
T=Rot*diag(exp(g+s),exp(g-s))
Tprime=T.diff(g)*gp+T.diff(s)*sp+T.diff(theta)*tp
B=simplify(T.inv()*Tprime);A=simplify((B+B.T)/2)
D=Matrix([[gp+sp,tp*sinh(2*s)],[tp*sinh(2*s),gp-sp]])
assert all(trigsimp(simplify(v))==0 for v in A-D)
print('arbitrary axis-orientation instantaneous deformation matrix identity verified')
z=symbols('z',positive=True)
c=(1-z*z)/(1+z*z);d=2*z/(1+z*z);Q=Matrix([[c,-d],[d,c]])
paths=[(Q*diag(2*z**5,z**5/2),R(8,3),'rotating constant aspect'),(Q*diag(z**6,z**4),R(5,2),'rotating changing aspect')]
def alpha0(L):return 1-2*sqrt(2*(L-1))/(L+1)
def ispos(x):assert simplify(x).is_nonnegative is True,x
def pred(K,L):
 M=K.inv()*L;T=M.trace();D=M.det()
 return bool(D>=1 and T*T*T-3*D*T<=D+D*D)
for path,low,label in paths:
 der=path.diff(z);rates=[];ncounts=0;cap=0
 for zz in (R(1,2),R(3,4),R(1),R(5,4),R(3,2),R(7,4),R(2)):
  if 'changing' in label and zz<1:continue
  T0=path.subs(z,zz);T1=der.subs(z,zz);B=T0.inv()*T1;A=(B+B.T)/2
  r=simplify(A.trace()/2);D=A-r*Matrix.eye(2);k=sqrt(simplify(D.trace()**2/4-D.det()))
  L=simplify(r/k);ispos(L-low)
  rates.append((str(zz),str(L)))
  for i in range(-8,9):
   t0=R(i,5);n=Matrix([(1-t0*t0)/(1+t0*t0),2*t0/(1+t0*t0)])
   N=T0.T*n;h=sqrt(N.dot(N));P=N/h
   actual=simplify(N.dot(T1.T*n)/h)
   quad=simplify(P.dot(A*P))*h
   assert simplify(actual-quad)==0
   if (L>=3)==True:minor=quad
   else:
    u2=simplify((1+P.dot(D*P)/k)/2);ispos(u2);ispos(1-u2)
    U2=(L-1)/2
    if (u2<=U2)==True:minor=quad
    else:minor=k*4*sqrt(U2)*sqrt(u2)*h;cap+=1
   ispos(quad-minor);ispos(minor-(1-alpha0(low))*quad);ncounts+=1
 # check exact non-chain near point of speed deficit
 z1,z2=(R(1),R(101,100)) if 'constant' in label else (R(199,100),R(2))
 K=path.subs(z,z1);L=path.subs(z,z2)
 assert not pred(K*K.T,L*L.T)
 print(label,'exact rates at rational parameters',rates,'support derivative/increment checks',ncounts,'modified-tip checks',cap,'actual nearby pair violates exact chain')
