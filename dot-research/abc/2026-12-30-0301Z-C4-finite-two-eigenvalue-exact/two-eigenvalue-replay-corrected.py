
from fractions import Fraction as F
from itertools import product,combinations
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(t*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def mean(V,L):return tuple(sum(l*v[j] for l,v in zip(L,V)) for j in range(len(V[0])))
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
co,si=cs(F(1,10));B=[]
A=[cs(F(0)),cs(F(2,5))]
for u,w in product(A,A):
 u0=u+(F(0),F(0));w0=(F(0),F(0))+w
 uj=(-u[1],u[0],F(0),F(0));wj=(F(0),F(0),-w[1],w[0])
 e=add(mul(u0,co),mul(w0,si));f=add(mul(u0,-si),mul(w0,co))
 basis=[e,uj,f,wj]
 assert all(norm(x)==1 for x in basis) and all(dot(x,y)==0 for x,y in combinations(basis,2))
 B.append(basis)
def Q(i,p):return norm(p)+3*(dot(B[i][0],p)**2+dot(B[i][1],p)**2)
assert all(Q(j,B[i][0])<4 for i,j in product(range(4),repeat=2) if i!=j)
v=(F(17,19),F(6,19),F(6,19)) # unit? 289+36+36=361
assert norm(v)==1
W=[tuple(F(i==j) for i in range(3)) for j in range(3)]+[mul(v,-1)]
L0=[x/(1+sum(v)) for x in v]+[1/(1+sum(v))]
assert mean(W,L0)==(0,0,0) and min(L0)>0 and sum(L0)==1
def back(i,z):
 z=(z[0]/2,z[1]/2,z[2],z[3]);return tuple(sum(t*e[j] for t,e in zip(z,B[i])) for j in range(4))
t=F(1,100)
while True:
 c,s=cs(t);Z=[(F(1),F(0),F(0),F(0))]+[(-c,)+mul(w,s) for w in W]
 L=[c/(1+c)]+[l/(1+c) for l in L0]
 G=[[back(i,z) for z in Z] for i in range(4)]
 if all(Q(j,p)<1 for i,V in enumerate(G) for j in range(4) if i!=j for p in V):break
 t/=2
P=[p for V in G for p in V];assert len(P)==len(set(P))==20
for i,V in enumerate(G):
   assert mean(V,L)==(0,0,0,0) and all(Q(i,p)==1 for p in V)
D=[];Wmax=F(0)
for i in range(4):
   for j in range(5):
      if j==0:sep=(-F(1),F(0),F(0),F(0))
      else:
         widx=j-1
         if widx==3:tan=(F(1),F(1),F(1))
         else:tan=tuple(-(1+sum(v[l] for l in range(3) if l!=widx))/v[widx] if l==widx else F(1) for l in range(3))
         sep=(s/2,)+tan
      assert all(dot(sep,z)>0 for l,z in enumerate(Z) if l!=j)
      step=F(1,100)
      while True:
         q=back(i,mul(sep,step));Wmax0=max(Q(i,sub(p,q)) for k,p in enumerate(P) if k!=5*i+j)
         if Wmax0<1:break
         step/=2
      Wmax=max(Wmax,Wmax0);D.append((i,j,q))
r=F(1,100)
while (1+r)**2*Wmax>=1:r/=2
R=1+r;eps=r/2;assert R>1+eps
for i,j,q in D:
   assert all(Q(i,mul(sub(p,q),R))<1 for k,p in enumerate(P) if k!=5*i+j)
for i,V in enumerate(G):
   VV=[mul(p,R) for p in V];assert mean(VV,L)==(0,0,0,0) and all(Q(i,p)==R*R for p in VV)
print('rational k=2,d=4 palette',4,'actual sites',20,'exact epsilon',eps,'own gap',R*R-(1+eps)**2,'all deletion min gap',1-R*R*Wmax,'deletion fits',len(D))

