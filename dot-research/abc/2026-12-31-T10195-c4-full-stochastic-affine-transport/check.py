from fractions import Fraction as F
from itertools import combinations,product
from math import comb,isqrt
import random
R=random.Random(20261231)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def clip(P,n,s,sgn):
    out=[]
    for a,b in zip(P,P[1:]+P[:1]):
        fa=sgn*(n[0]*a[0]+n[1]*a[1]-s);fb=sgn*(n[0]*b[0]+n[1]*b[1]-s)
        if fa>=0:out.append(a)
        if (fa<0<fb) or (fb<0<fa):
            t=fa/(fa-fb);out.append(tuple(x+t*(y-x) for x,y in zip(a,b)))
    return out
def area(P):
    return abs(sum(cross(a,b) for a,b in zip(P,P[1:]+P[:1])))/2 if P else F(0)
strips=0;slotmeans=0;padbanks=0;padvertices=0;padpairs=0
for _ in range(3000):
    a=(R.randrange(-4,5),R.randrange(-4,5));b=(R.randrange(-4,5),R.randrange(-4,5))
    D=abs(cross(a,b))
    if not D:continue
    s=F(R.randrange(-15,16),5);t=F(R.randrange(-15,16),5);u=F(R.randrange(1,9),7);v=F(R.randrange(1,9),7)
    P=[(F(0),F(0)),(F(1),F(0)),(F(1),F(1)),(F(0),F(1))]
    for n,l,w in [(a,s,u),(b,t,v)]:
        P=clip(P,n,l,1);P=clip(P,n,l+w,-1)
    assert area(P)<=u*v/D;strips+=1
for _ in range(5000):
    B=R.randrange(1,50);r=F(R.randrange(0,60),17);q=r*F(R.randrange(0,16),15);rho=F(R.randrange(0,60),13)
    kept=min(q,rho);m=(B*max(0,rho-q))//1
    assert rho-F(1,B)<=kept+F(m,B)<=rho
    assert r-kept<=max(0,r-rho)+(r-q)
    slotmeans+=1
for k in (2,3,4):
  for _ in range(24 if k<4 else 8):
    n=R.randrange(k+1,k+7 if k<4 else k+3);edges=list(combinations(range(n),k));R.shuffle(edges);edges=edges[:R.randrange(1,min(12,len(edges))+1)]
    W={e:F(R.randrange(1,10),20) for e in edges}
    deg=[sum(w for e,w in W.items() if i in e) for i in range(n)]
    M=max(deg)
    if M>1:
        W={e:w/M for e,w in W.items()};deg=[x/M for x in deg]
    deficits=[F(1)-F(x) for x in deg];D=sum(deficits)
    m=max(k+1,2*(k-1)*D//1+1,isqrt(n)+1)
    a=F(k-1,m)*D;assert a<=F(1,2)
    U=list(range(n,n+m));Z=dict(W)
    for i,d in enumerate(deficits):
        if d:
            for S in combinations(U,k-1):Z[(i,)+S]=d/comb(m,k-1)
    for S in combinations(U,k):Z[S]=(1-a)/comb(m-1,k-1)
    deg2=[F(0)]*(n+m);pairs={}
    for e,w in Z.items():
        for i in e:deg2[i]+=w
        for i,j in combinations(e,2):pairs[i,j]=pairs.get((i,j),0)+w
    assert all(x==1 for x in deg2)
    for (i,j),w in pairs.items():
        if j<n:assert w==sum(z for e,z in W.items() if i in e and j in e)
        elif i<n:assert w<=F(k-1,m)
        else:assert w<=F(2*k,m-1)
        padpairs+=1
    padbanks+=1;padvertices+=n+m
print("MATCH",strips,slotmeans,padbanks,padvertices,padpairs)
