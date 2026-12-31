import math,random
from fractions import Fraction as F
from itertools import combinations
def L(P,i,j,T):
 x,y=P[i];u,v=P[j];d=x-u;assert d
 c=(y-v)/d;b=c*x-y;return c,b
def radial(P,i,j,T):
 c,b=L(P,i,j,T);q=T/2
 return (c-q)**2+b*b-(q*q-1)
def angles_pair(P,i,j,T):
 x,y=P[i];u,v=P[j];z=T*x-y;w=T*u-v
 return (y*v+1)/(y-v)+(z*w+1)/(z-w)-T*(x*u+1)/(x-u)
def sqrt_box(x):
 n=10**30;t=math.isqrt((n*n*x)//1)
 return F(t,n),F(t+1,n)
def smul(I,a):
 return min(I[0]*a,I[1]*a),max(I[0]*a,I[1]*a)
def iadd(I,J):return I[0]+J[0],I[1]+J[1]
r=F(2);q=(r+1/r)/2;k=(r-1/r)/2
rng=random.Random(500217);stock=0;trips=0;linear=0;projection=0;rawcot=0
for m in (4,7,13,27):
 for trial in range(12):
  r=F(4+trial,3);q=(r+1/r)/2;k=(r-1/r)/2;T=2*q;t=F(trial+1,19)
  c=q+k*(1-t*t)/(1+t*t);b=2*k*t/(1+t*t)
  assert (c-q)**2+b*b==k*k
  X=sorted(rng.sample(range(-20,21),m));M=F(20);s=F(min(v-u for u,v in zip(X,X[1:])))
  delta=F(1,10**(3+trial%4))
  E=[delta*rng.randrange(-10,11)/10 for i in X]
  P=[(F(x),c*x-b+e) for x,e in zip(X,E)]
  # Exact anchor y+z=T x and ordering in all frames (noise is small).
  Z=[T*x-y for x,y in P];Y=[y for x,y in P]
  assert all(u<v for u,v in zip(Y,Y[1:])) and all(u<v for u,v in zip(Z,Z[1:]))
  eps=max(abs(radial(P,i,j,T)) for i,j in combinations(range(m),2))
  assert eps>0
  H2=(8*M*M/(s*s))**2*2*eps
  for i,j,l in combinations(range(m),3):
   a0=L(P,i,j,T)[0];a1=L(P,j,l,T)[0]
   assert (a0-a1)**2<=H2;trips+=1
  A=24*M**3/s**2+M+1
  assert max(abs(e) for e in E)**2<=A*A*eps
  D=4*(1+M*M)*A*A/(s*s);K=M*(1+D);gamma=k/(1+2*(M+1)/s)
  G=[c-q+b*x for x,y in P]
  ref=max(range(m),key=lambda i:abs(G[i]));assert abs(G[ref])>=gamma
  for i,j in combinations(range(m),2):
   C,B=L(P,i,j,T);dx=P[i][0]-P[j][0];dc=C-c;db=B-b
   S=radial(P,i,j,T)
   assert S==2*(G[j]*E[i]-G[i]*E[j])/dx+dc*dc+db*db
   assert abs(G[j]*E[i]-G[i]*E[j])<=K*eps;linear+=1
   aa=T-C;assert aa>0 and C>0
   R=angles_pair(P,i,j,T)
   assert R==T*S/(aa*C*dx) and abs(S)<=T*M*abs(R)/2;rawcot+=1
  eta=E[ref]/G[ref]
  assert all(abs(e-eta*g)<=K*eps/gamma for e,g in zip(E,G))
  d=c-q;u=d+eta*b;v=b-eta*d
  assert u*u+v*v==k*k*(1+eta*eta)
  lo,hi=sqrt_box(1+eta*eta);inv=(1/hi,1/lo)
  C0=iadd((q,q),smul(inv,u));B0=smul(inv,v)
  bound=(K/gamma+(M+1)*k*A*A/(2*gamma*gamma))*eps
  for x,y in P:
   Y0=iadd(smul(C0,x),smul(B0,-1))
   assert max(abs(y-Y0[0]),abs(y-Y0[1]))<=bound;projection+=1
  stock+=1
# Sharp linear exponent for fixed T, fixed separated base slopes.
T=F(5,2);sharp=[]
for j in range(1,11):
 d=F(1,10**j);P=[(F(x),2*F(x)+(d if x==0 else 0)) for x in (-1,0,1,2)]
 eps=max(abs(radial(P,i,l,T)) for i,l in combinations(range(4),2))
 assert F(3,2)*d<=eps<=2*d
 sec=P[0][1]-2*P[1][1]+P[2][1];assert abs(sec)/4==d/2>=eps/4
 sharp.append((str(d),str(eps)))
# Loss of separation: exact anchored stock of 4 nonvertical directions,
# contains the old three-point noncollinear triangle, adds an almost-copy of Q.
bad=[]
for j in range(1,11):
 d=F(1,10**j);P=[(F(-1),F(-2)),(F(0),F(0)),(d,2*d),(F(1),F(1,2))]
 eps=max(abs(radial(P,i,l,T)) for i,l in combinations(range(4),2))
 Z=[T*x-y for x,y in P]
 assert all(u<v for u,v in zip(Z,Z[1:])) and all(P[i][1]<P[i+1][1] for i in range(3))
 assert eps<=4*d
 sec=P[0][1]-2*P[1][1]+P[3][1];assert abs(sec)/4==F(3,8)
 bad.append((str(d),str(eps)))
# Loss of nonisotropic margin: T>2 tends down to two with fixed separated x.
isotropic=[]
for j in range(1,11):
 r=1+F(1,10**j);T=r+1/r;q=T/2;k=(r-1/r)/2
 P=[(F(x),q*x) for x in (-1,0,1,2)]
 eps=max(abs(radial(P,i,l,T)) for i,l in combinations(range(4),2))
 assert eps==k*k
 # At x=±1 any exact circle line yields max error at least its radial norm k.
 isotropic.append((str(k),str(eps)))
print('physical noisy rational stocks',stock,'triple quantitative checks',trips,'linearized radial identities',linear,'cot residual identities',rawcot,'outward projected common-fit bounds',projection,'PASS')
print('sharp linear fixed separation',len(sharp),'last',sharp[-1],'collapsing-gap obstruction',len(bad),'last',bad[-1],'isotropic obstruction',len(isotropic),'last',isotropic[-1],'PASS')
