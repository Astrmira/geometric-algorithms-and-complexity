
from fractions import Fraction as F
from itertools import combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(t*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def Q(u,p):return dot(p,p)+3*dot(u,p)**2
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
kap=F(1,32);kaplo=kap/2;D0=F(3,16)
tau=min(F(1),D0/16,kaplo/4);tau1=min(F(1,2),D0/6)
beta=min(D0/2,tau*kaplo/2,tau1/2)
for N in (5,10,30,100,1000):
 U=[cs(F(j,N)) for j in range(5)]
 s=min(abs(det(u,v)) for u,v in combinations(U,2));assert s>0
 co,h=cs(kap*s/2);assert kaplo*s<=h<=kap*s and co*co+h*h==1
 P=[]
 for u in U:
    j=(-u[1],u[0]);P.extend([mul(u,F(1,2)),add(mul(u,-co/2),mul(j,h)),add(mul(u,-co/2),mul(j,-h))])
 assert len(set(P))==15
 for i,u in enumerate(U):
    for l,v in enumerate(U):
       if l==i:continue
       s2=det(u,v)**2
       assert all(Q(u,p)<=1-D0*s2 for p in P[3*l:3*l+3])
       assert s2>=s*s
 r=1+beta*s*s/8;eps=beta*s*s/16
 for i,u in enumerate(U):
    j=(-u[1],u[0]);G=P[3*i:3*i+3]
    L=(co/(1+co),F(1,2)/(1+co),F(1,2)/(1+co))
    assert tuple(sum(l*p[k] for l,p in zip(L,G)) for k in (0,1))==(0,0)
    assert all(Q(u,p)==1 for p in G)
    for k in range(3):
       if k==0:z=mul(u,-tau1*s*s/2)
       else:z=add(mul(u,tau*s*h/4),mul(j,tau*s*(-1 if k==1 else 1)))
       for l,p in enumerate(P):
          if l==3*i+k:continue
          assert Q(u,sub(p,z))<=1-beta*s*s
          assert Q(u,mul(sub(p,z),r))<1
 assert r>1+eps and r*r*(1-beta*s*s)<1
 print('N',N,'min sine sep',s,'epsilon',eps,'ratio eps/s²',beta/16,'15 strict single-deletion certificates')

