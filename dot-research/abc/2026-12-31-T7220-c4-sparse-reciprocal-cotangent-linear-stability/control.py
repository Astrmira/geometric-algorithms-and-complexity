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

rng=random.Random(500218);stocks=0;tested=0;newpoint=0;omitted_larger=0;projection=0;anchorcomp=0;trianglecomp=0
for m in (4,7,13,27):
 for trial in range(12):
  r=F(4+trial,3);q=(r+1/r)/2;k=(r-1/r)/2;T=2*q;t=F(trial+1,19)
  c=q+k*(1-t*t)/(1+t*t);b=2*k*t/(1+t*t)
  X=sorted(rng.sample(range(-20,21),m));M=F(20);s=F(min(v-u for u,v in zip(X,X[1:])))
  delta=F(1,10**(3+trial%4));E=[delta*rng.randrange(-10,11)/10 for x in X]
  P=[(F(x),c*x-b+e) for x,e in zip(X,E)]
  Z=[T*x-y for x,y in P]
  contacts={j:rng.sample(range(4),3) for j in range(4,m)}
  edges=list(combinations(range(4),2))+[(i,j) for j,L0 in contacts.items() for i in L0]
  assert len(edges)+m==4*(m+1)-10
  eps=max(abs(radial(P,i,j,T)) for i,j in edges);assert eps>0
  full=max(abs(radial(P,i,j,T)) for i,j in combinations(range(m),2))
  omitted_larger+=full>eps
  A=24*M**3/s**2+M+1
  assert max(abs(e) for e in E[:4])**2<=A*A*eps
  for i,j,l in combinations(range(4),3):
   assert (L(P,i,j,T)[0]-L(P,j,l,T)[0])**2<=2*eps*(8*M*M/s**2)**2;trianglecomp+=1
  As=max(A,6*M*M/s+4*M*A/s)
  for j,L0 in contacts.items():
   d0,i,l=min((abs(L(P,i,j,T)[0]-L(P,l,j,T)[0]),i,l) for i,l in combinations(L0,2))
   assert d0*d0<=2*eps
   # Literal interpolation to the two selected references.
   x,y=P[j];c0,b0=L(P,i,l,T);res=y-(c0*x-b0)
   assert res*res<=2*eps*(4*M*M/s)**2;newpoint+=1
  assert max(abs(e) for e in E)**2<=As*As*eps
  D=4*(1+M*M)*As*As/(s*s);K=M*(1+D);gamma=k/(1+2*(M+1)/s)
  G=[c-q+b*x for x,y in P];h=max(range(4),key=lambda i:abs(G[i]));assert abs(G[h])>=gamma
  for i,j in edges:
   C,B=L(P,i,j,T);dx=P[i][0]-P[j][0];dc=C-c;db=B-b
   assert radial(P,i,j,T)==2*(G[j]*E[i]-G[i]*E[j])/dx+dc*dc+db*db
   assert abs(G[j]*E[i]-G[i]*E[j])<=K*eps;tested+=1
  v=E[h]/G[h];assert all(abs(E[i]-v*G[i])<=K*eps/gamma for i in range(4))
  for j,L0 in contacts.items():
   i=max(L0,key=lambda i:abs(G[i]));assert abs(G[i])>=gamma
   assert abs(E[j]-v*G[j])<=K*eps/gamma*(1+k*(M+1)/gamma)
  u0=c-q+v*b;v0=b-v*(c-q);assert u0*u0+v0*v0==k*k*(1+v*v)
  lo,hi=sqrt_box(1+v*v);I=(1/hi,1/lo);C0=iadd((q,q),smul(I,u0));B0=smul(I,v0)
  Ls=K/gamma*(1+k*(M+1)/gamma)+(M+1)*k*As*As/(2*gamma*gamma)
  bound=Ls*eps
  # Perturb the anchor identities independently; exact sparse pair correction.
  anchor=[delta*rng.randrange(-5,6)/100 for x in X];eta=max(map(abs,anchor));Zold=[z+a for z,a in zip(Z,anchor)]
  assert all(u<v for u,v in zip(Zold,Zold[1:]))
  sz=min(v-u for u,v in zip(Zold,Zold[1:]));Mz=max(map(abs,Zold))
  assert eta<=sz/4
  lip=8*(1+(Mz+eta)**2)*eta/(sz*sz)
  residual=[]
  for i,j in edges:
   x,y=P[i];w,t=P[j]
   old=(y*t+1)/(y-t)+(Zold[i]*Zold[j]+1)/(Zold[i]-Zold[j])-T*(x*w+1)/(x-w)
   corrected=angles_pair(P,i,j,T)
   assert abs(old-corrected)<=lip;anchorcomp+=1;residual.append(abs(old))
  epsupper=T*M*(max(residual)+lip)/2;assert eps<=epsupper
  for i,(x,y) in enumerate(P):
   Yfit=iadd(smul(C0,x),smul(B0,-1))
   Zfit=(T*x-Yfit[1],T*x-Yfit[0])
   assert max(abs(y-Yfit[0]),abs(y-Yfit[1]))<=bound
   assert max(abs(Zold[i]-Zfit[0]),abs(Zold[i]-Zfit[1]))<=Ls*epsupper+eta
   projection+=1
  stocks+=1
assert omitted_larger>0
print('sparse noisy rational stocks',stocks,'tested pair linear identities',tested,'reference triple bounds',trianglecomp,'new direction interpolation bounds',newpoint,'stocks omitted residual larger',omitted_larger,'approx anchor cot correction bounds',anchorcomp,'exact outward common-fit bounds',projection,'PASS')
