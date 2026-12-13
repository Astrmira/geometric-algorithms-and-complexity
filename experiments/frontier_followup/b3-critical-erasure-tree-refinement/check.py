from fractions import Fraction as F
from functools import cache
from math import comb,factorial
p=F(13,25);q=1-p;a=p*q
f=[F(0),1/p,F(25,169),F(3925,2197)]
Q=[F(comb(3,k))*p**k*q**(3-k) for k in range(4)];P=[x*y for x,y in zip(Q,f)]
def near(y):
 z=(y-1)/(y+1);s=2*sum(z**(2*j+1)/(2*j+1) for j in range(16))
 return s,s+2*z**33/(33*(1-z*z))
L2,U2=near(F(2))
@cache
def lg(x):
 assert x>0
 j=0
 while x<1:x*=2;j-=1
 while x>=2:x/=2;j+=1
 L,U=near(x)
 return (L+j*L2,U+j*U2) if j>=0 else (L+j*U2,U+j*L2)
H=-p*lg(p)[0]-q*lg(q)[0]
def I(r):
 u=[q*q+a*r,a*(1-r),a*(1-r),p*p+a*r];v=[q*q,a,a,p*p]
 return sum(x*lg(x/y)[0] for x,y in zip(u,v) if x)
def D(r):
 return sum(x*lg(x/(y*(1+r**3*(z-1))))[0] for x,y,z in zip(P,Q,f) if x)
train=F(8,5);own=F(1357,2000)
S=[(F(0),own,0)];leaves=0
while S:
 x,y,d=S.pop()
 if train*D(y)+I(x)-H>0:leaves+=1;continue
 assert d<21,(x,y)
 m=(x+y)/2;S.extend([(x,m,d+1),(m,y,d+1)])
print('training exact boxes',leaves,'rates',train,own)
lam=F(36,5);T=32
tail=lam**(T+1)/factorial(T+1)/(1-lam/(T+2))
def calc(r):
 z=[-F(1),q/p]
 V=[[F(comb(2,k))*p**k*q**(2-k)*(1+z[u]*r*r*(q/p)**k*(-1)**(2-k)) for k in range(3)] for u in (0,1)]
 assert all(sum(x)==1 for x in V)
 M=[p*(1-own),p+own*q]; W={}
 # Precompute powers to keep exact stage arithmetic short.
 ps=[[[v**k for k in range(T+1)] for v in vs] for vs in V]
 for n in range(T+1):
  B=lam**n/factorial(n)
  for j in range(n+1):
   for k in range(n-j+1):
    l=n-j-k; w=B*comb(n,j)*comb(n-j,k)
    A=q*w*ps[0][0][j]*ps[0][1][k]*ps[0][2][l]
    C=p*w*ps[1][0][j]*ps[1][1][k]*ps[1][2][l]
    for bit in (0,1):
     x=A*(M[0] if bit else 1-M[0]);y=C*(M[1] if bit else 1-M[1])
     if x+y:
      z=(y/(x+y)-p)/p;W[z]=W.get(z,F(0))+x+y
 order=sorted(W.items()); S=sum(W.values());assert sum(v*w for v,w in order)==0
 area=F(0);ceiling=p*S
 for v,w in reversed(order):
  z=min(w,ceiling);area+=v*z;ceiling-=z
  if not ceiling:break
 G=A=B=F(0)
 for v,w in order:G+=2*w*(v*A-B);A+=w;B+=w*v
 G/=S*S
 U=sum(v*w for v,w in order if v>0)/S
 return (1-tail)*area/(q*S), F(1,3)+U*G**2/2-10*tail
r=own
for k,rnext in enumerate(map(F,['.8328','.9441','.9871','.9952','.9962']),1):
 rho,kap=calc(r)
 assert rho>rnext,(k,float(rho),rnext)
 if k==4:assert kap>F('.55343'),float(kap)
 print('depth',k,'balanced correlation exceeds',rnext,'root kappa strict lower',int(kap*10**8)/10**8)
 r=rnext
rho,kap=calc(r)
assert kap>F('.55374'),float(kap)
print('depth 6 root kappa strict lower',int(kap*10**8)/10**8)
