from fractions import Fraction as F
from itertools import product,combinations
import random
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mm(A,B):return [tuple(dot(a,b) for b in zip(*B)) for a in A]
def mv(A,x):return tuple(dot(a,x) for a in A)
def tr(A):return list(zip(*A))
def eye(n):return [tuple(F(i==j) for j in range(n)) for i in range(n)]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def invdet(A):
    n=len(A);a=[list(map(F,r))+list(e) for r,e in zip(A,eye(n))];det=F(1)
    for i in range(n):
        k=next(k for k in range(i,n) if a[k][i])
        if k!=i:a[i],a[k]=a[k],a[i];det=-det
        x=a[i][i];det*=x;a[i]=[z/x for z in a[i]]
        for k in range(n):
            if k==i:continue
            x=a[k][i];a[k]=[u-x*v for u,v in zip(a[k],a[i])]
    return [tuple(r[n:]) for r in a],det
rng=random.Random(420919)
fits=0;residuals=0;conditioning=0
for k in range(2,8):
    for trial in range(10):
        X=[tuple(F(i+1,13)**j for j in range(k)) for i in range(k)]
        A=[tuple(F(rng.randrange(-4,5),9) for j in range(k)) for i in range(k)]
        e=F(1,10**5)
        # Anchor G values are transpose fit plus small perturbation.
        G=[tuple(a+e*F(rng.randrange(-2,3),5) for a in mv(tr(A),x)) for x in X]
        Bi,det=invdet(X);rec=mm(Bi,G)
        assert det
        # Infinity operator norm of inverse gives the exact fit residual bound.
        norm=max(sum(abs(x) for x in row) for row in Bi)
        adjmax=max(abs(det*x) for row in Bi for x in row)
        assert norm<=k*adjmax/abs(det)
        conditioning+=1
        for z in [F(i,19) for i in range(1,15)]:
            Y=tuple(z**j for j in range(k))
            H=tuple(a+e*F(rng.randrange(-2,3),5) for a in mv(A,Y))
            b=tuple(dot(Xi,H)-dot(Gi,Y) for Xi,Gi in zip(X,G))
            err=sub(H,mv(rec,Y))
            assert mv(X,err)==b
            assert max(abs(x) for x in err)<=norm*max(abs(x) for x in b)
            residuals+=1
        fits+=1
support=0;approx=0
for d in range(2,8):
    ps=[]
    for _ in range(20):
        t=tuple(F(rng.randrange(-5,6),17) for i in range(d-1));z=dot(t,t)
        p=tuple(2*a/(1+z) for a in t)+((1-z)/(1+z),)
        X=p+(F(1),)
        N=tuple(-a for a in p);G=N+(F(1),)
        assert dot(X,G)==0
        ps.append((X,G))
    # A near the exact sphere fit, symmetric part nonzero independently of perturbation.
    A=[list(r) for r in eye(d+1)]
    for i in range(d):A[i][i]=F(-1)
    e=F(1,10000);A[0][1]+=e;A=list(map(tuple,A))
    S=[tuple((A[i][j]+A[j][i])/2 for j in range(d+1)) for i in range(d+1)]
    for (p,G),(q,H) in combinations(ps,2):
        c=sub(p,q)
        gap=dot(G,q)+dot(H,p)
        assert gap==dot(c,c)
        support+=1
        R=sub(mv(A,p),G);T=sub(mv(A,q),H)
        act=2*dot(p,mv(S,q))
        assert act-gap==dot(q,R)+dot(p,T)
        assert abs(act-gap)<=sum(abs(a*b) for a,b in zip(q,R))+sum(abs(a*b) for a,b in zip(p,T))
        assert dot(p,mv(S,p))==dot(p,R)
        approx+=1
# Near-orthogonality relation graphon K_{k,2} checked with exact rational threshold.
banks=0
for k in range(2,7):
    for trial in range(20):
        n=8;w=[F(i+1,36) for i in range(n)]
        X=[tuple(F(rng.randrange(-4,5),7) for i in range(k)) for j in range(n)]
        G=[tuple(F(rng.randrange(-4,5),7) for i in range(k)) for j in range(n)]
        eps=F(rng.randrange(1,8),19)
        f=[[abs(dot(G[i],X[j])-dot(G[j],X[i]))<=eps for j in range(n)] for i in range(n)]
        beta=sum(w[i]*w[j]*f[i][j] for i,j in product(range(n),repeat=2))
        t=sum(w[i]*w[j]*sum(w[z]*f[z][i]*f[z][j] for z in range(n))**k for i,j in product(range(n),repeat=2))
        assert t>=beta**(2*k)
        banks+=1
print("MATCH",fits,conditioning,residuals,support,approx,banks)
