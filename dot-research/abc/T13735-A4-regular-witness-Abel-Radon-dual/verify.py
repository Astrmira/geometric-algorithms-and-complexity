"""Exact angle-arithmetic checks of uniform/irregular witness cap-majorization;
symbolic calculus check of the radial probability and projection integrals."""
from fractions import Fraction as F
import random,json
from sympy import symbols,sqrt,atan,diff,simplify,pi
# Independent symbolic primitives (positive branch on indicated intervals).
A,z,y,u=symbols("A z y u",positive=True)
normalization=2*atan(sqrt(A-z)/sqrt(1-A))
assert simplify(diff(normalization,z)+sqrt(1-A)/((1-z)*sqrt(A-z)))==0
# t=tan(phi) turns Abel marginal integral into 2/(a+b*t*t).
a,b=symbols("a b",positive=True)
primitive=2*atan(u*sqrt(b/a))/sqrt(a*b)
assert simplify(diff(primitive,u)-2/(a+b*u*u))==0
rng=random.Random(50219)
def dist(a,b):
    d=(a-b)%2
    return min(d,2-d)
def tail(theta,t0):
    return max(F(0),min(F(1),(theta-t0)/(1-2*t0)))
rows=[]
for m in (5,6,7,8,9,12,16,20,33,64,101):
    n=0;ties=0;sharp=0
    # Exact angular integer units π/(2m), including all threshold ties.
    for j in range(4*m):
        D=[min((j-4*i)%(4*m),(4*i-j)%(4*m)) for i in range(m)]
        hist=[0]*(2*m+1)
        for d in D:hist[d]+=1
        r=0
        for a in range(0,2*m+1):
            if a:r+=hist[a-1]
            if not r:continue
            q=max(F(0),min(F(1),F(a-4,2*m-8)));rhs=F(r-1,m-4)
            assert q<=rhs
            n+=1;ties+=hist[a]>0;sharp+=q==rhs
    rows.append(dict(m=m,checks=n,tied=ties,sharp=sharp))
I=[]
for m in (5,7,11,17,31):
    n=0;maxbound=F(0);sh=0
    for j in range(8):
        g=[rng.randrange(10,31) for _ in range(m)]
        G=[F(2*x,sum(g)) for x in g];v=[F(0)]
        for h in G[:-1]:v.append(v[-1]+h)
        weights=[(G[i-1]+G[i])/4 for i in range(m)];assert sum(weights)==1
        ma=max(G);mn=min(weights);t0=ma/2+mn
        if t0>=F(1,2):continue
        maxbound=max(maxbound,2+ma/mn)
        for _ in range(500):
            theta=F(rng.randrange(0,1000),500);phi=F(rng.randrange(0,501),500)
            s=sum(w for p,w in zip(v,weights) if dist(theta,p)<phi)
            if not s:continue
            rhs=(s-mn)/(1-2*t0);q=tail(phi,t0);assert q<=rhs
            n+=1;sh+=q==rhs
    I.append(dict(m=m,checks=n,sharp=sh,max_ratio_bound=str(maxbound)))
print(json.dumps(dict(regular=rows,irregular=I,totals=dict(regular_checks=sum(x["checks"] for x in rows),tied=sum(x["tied"] for x in rows),irregular_checks=sum(x["checks"] for x in I),symbolic_primitives=2)),sort_keys=True))
