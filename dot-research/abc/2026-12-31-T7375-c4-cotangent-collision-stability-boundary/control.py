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

def Lconst(T,M,s,k):
 A=24*M**3/s**2+M+1;D=4*(1+M*M)*A*A/s**2;K=M*(1+D);g=k/(1+2*(M+1)/s)
 return K/g*(1+k*(M+1)/g)+(M+1)*k*A*A/(2*g*g)
T=F(5,2);q=T/2;k=F(3,4);M=F(4);refgap=F(2);contactgap=refgap/2
Ls=Lconst(T,M,refgap,k)
B=max(Ls,6*M*M/refgap+4*M*Ls/refgap);gamma=k/(1+2*(M+1)/contactgap)
Kf=M*(1+4*(1+M*M)*B*B/contactgap**2);Lf=max(B,(Kf+k*(M+1)*Ls)/gamma)
stocks=0;nearpts=0;paircount=0;anchorchecks=0;mingaps=[]
for power in range(2,13):
 d=F(1,10**power)
 for hpow in (4,7):
  h=F(1,10**hpow)
  X0=[F(x) for x in (-3,-1,1,3)]
  X=X0+[x+d*j for x in X0 for j in range(1,5)]
  X.sort();P=[(x,2*x+h*x*x) for x in X];Z=[T*x-y for x,y in P]
  assert len(set(X))==20
  assert all(P[i][1]<P[i+1][1] and Z[i]<Z[i+1] for i in range(19))
  refs=[X.index(x) for x in X0];eps=max(abs(radial(P,i,j,T)) for i,j in combinations(range(len(X)),2))
  assert eps>0;E=[y-2*x for x,y in P];assert max(abs(E[i]) for i in refs)<=Ls*eps
  for j,x in enumerate(X):
   if j in refs:continue
   L0=[i for i in refs if abs(X[i]-x)>=contactgap];assert len(L0)>=3
   # exact circle residual and completed-square two-slope cluster at D.
   S0=[abs(L(P,i,j,T)[0]-L(P,l,j,T)[0]) for i,l in combinations(L0[:3],2)]
   assert min(S0)**2<=2*eps
   G=[F(3,4) for i in X] # reference exact legal line d=3/4,b=0
   i=L0[0];assert abs(G[i])>=gamma
   C,b0=L(P,i,j,T);dx=X[i]-X[j];dc=C-2
   assert radial(P,i,j,T)==2*(G[j]*E[i]-G[i]*E[j])/dx+dc*dc+b0*b0;anchorchecks+=1
   assert abs(E[j])<=Lf*eps;nearpts+=1
  paircount+=len(X)*(len(X)-1)//2;stocks+=1;mingaps.append(min(v-u for u,v in zip(X,X[1:])))
# Every assignment of multiplicities to the sharp triangle can be approached
# by exact anchor ray banks with all radial residuals vanishing.
tri=[(F(-1),F(-2),F(2)),(F(0),F(0),F(1,2)),(F(1),F(1,2),F(5,4))]
families=[(2,1,1),(1,2,1),(1,1,2),(3,4,5),(9,8,10),(1,1,20),(20,1,1),(1,20,1)]
bad=0;inter=0;intra=0;last=[]
for K0 in families:
 for power in range(3,11):
  d=F(1,10**power);P=[];tag=[];orig=[]
  for c0,((x,y,s0),m) in enumerate(zip(tri,K0)):
   orig.append(len(P))
   for j in range(m):P.append((x+d*j,y+s0*d*j));tag.append(c0)
  Z=[T*x-y for x,y in P]
  assert all(P[i][0]<P[i+1][0] and P[i][1]<P[i+1][1] and Z[i]<Z[i+1] for i in range(len(P)-1))
  eps=F(0)
  for i,j in combinations(range(len(P)),2):
   rr=abs(radial(P,i,j,T));eps=max(eps,rr)
   if tag[i]==tag[j]:assert rr==0;intra+=1
   else:inter+=1
  assert eps<=1000*d
  # Representatives remain the same exact noncollinear triangle.
  sec=P[orig[0]][1]-2*P[orig[1]][1]+P[orig[2]][1];assert abs(sec)/4==F(3,8)
  bad+=1
  if power==10:last.append(str(eps))
print('four separated references near-collision physical direction stocks',stocks,'true pair residual checks',paircount,'far contact control',anchorchecks,'uniformly fitted nonreference directions',nearpts,'smallest gap',min(mingaps),'PASS')
print('three-cluster arbitrary multiplicity obstruction stocks',bad,'intra exact pairs',intra,'inter approximate pairs',inter,'last max residual',max(map(F,last)),'fixed fit lower 3/8 PASS')
