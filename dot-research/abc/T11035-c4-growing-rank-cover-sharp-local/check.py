from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
import random
rng=random.Random(85429)
# Exact weighted hypergraph degrees.
def stats(E):
    d=defaultdict(F);c=defaultdict(F)
    for e,w in E.items():
        for v in e:d[v]+=w
        for u,v in combinations(sorted(e),2):c[u,v]+=w
    return d,c
def pair(c,u,v):return c[tuple(sorted((u,v)))]
# Exact conditional survival product, comparison counting and one-coin
# sensitivity ledger. Enumerate all non-v Bernoulli outcomes on small
# hypergraphs to verify the product formula directly.
H=0;Ecount=0;Scount=0;enum=0
for trial in range(60):
    N=5+(trial%2);r=2+(trial%2)
    bank=list(combinations(range(N),r))
    # a subset of size <=12 keeps complete binary conditionals small
    rng.shuffle(bank);bank=bank[:min(len(bank),8+trial%5)]
    E={frozenset(e):F(rng.randint(1,5),20) for e in bank}
    d,c=stats(E);tau=max(c.values(),default=F(0));theta=F(1,r*r)
    eps=max((abs(d[v]-1) for v in d),default=F(1))
    for v in sorted(d):
        incident=[(e,w) for e,w in E.items() if v in e]
        other=[(e,w) for e,w in E.items() if v not in e]
        expY=F(0)
        for e,w in incident:
            U=e-{v}
            fs=[(f,wf) for f,wf in other if f&U]
            S=sum((wf for f,wf in fs),F(0))
            incidence=sum((d[u] for u in U),F(0))
            assert S<=incidence
            assert incidence-S<=sum((pair(c,v,u) for u in U),F(0))+sum((pair(c,u,z) for u,z in combinations(sorted(U),2)),F(0))
            assert abs(S-(r-1))<=r*eps+r*r*tau
            prod=F(1)
            for f,wf in fs:prod*=1-theta*wf
            expY+=w*prod
            Ecount+=1
        Ls=[]
        for f,wf in other:
            Lf=sum((w for e,w in incident if e&f),F(0))
            assert Lf<=sum((pair(c,v,u) for u in f),F(0))<=r*tau
            Ls.append((theta*wf,Lf))
            Scount+=1
        pL=sum((p*L for p,L in Ls),F(0));pL2=sum((p*L*L for p,L in Ls),F(0))
        assert pL<=theta*(1+eps)*(r-1)*d[v]
        assert pL2<=r*tau*pL
        brute=F(0);prob=F(0)
        for mask in range(1<<len(other)):
            selected=set();pp=F(1)
            for i,(f,wf) in enumerate(other):
                if mask>>i&1:
                    selected.update(f);pp*=theta*wf
                else:pp*=1-theta*wf
            val=sum((w for e,w in incident if not e&selected),F(0))
            brute+=pp*val;prob+=pp;enum+=1
        assert prob==1 and brute==expY
        H+=1
# Exact dummy regularization with all possible real thinning and dummy
# combinations. Include non-target helper vertices/pure helper edges.
A=0;M=0;T=0
for V in range(4,9):
    for r in [2,3]:
        for trial in range(8):
            E=defaultdict(F)
            for i in range(V):
                e=frozenset((i+j)%V for j in range(r))
                E[e]+=F(2,r)
            if trial:
                E[frozenset([0]+list(range(V,V+r-1)))]+=F(trial,10*r)
            d,c=stats(E);W=sum(E.values())
            assert min(d[v] for v in range(V))>=2
            X=r*W-V;D=-(-X.numerator//X.denominator)
            assert D>=V>=r
            E2=defaultdict(F)
            for e,w in E.items():
                rs=sorted(v for v in e if v<V)
                for mask in range(1<<len(rs)):
                    kept=[];p=F(1)
                    for j,v in enumerate(rs):
                        if mask>>j&1:
                            p/=d[v];kept.append(v)
                        else:p*=1-1/d[v]
                    slots=r-len(kept)
                    ds=list(combinations(range(V,V+D),slots))
                    for dum in ds:
                        der=frozenset(kept+list(dum))
                        assert len(der)==r
                        E2[der]+=w*p/len(ds)
            d2,c2=stats(E2)
            assert sum(E2.values())==W
            for v in range(V):assert d2[v]==1
            for v in range(V,V+D):assert d2[v]==X/D
            for u,v in combinations(range(V+ D),2):
                if v<V:assert pair(c2,u,v)<=pair(c,u,v)
                elif u<V:assert pair(c2,u,v)<=F(r,D)
                else:assert pair(c2,u,v)<=W*r*(r-1)/(D*(D-1))
                T+=1
            A+=1;M+=len(E2)
# Exact high falling-factorial hypergraph weight/degree/codegree identity.
def falling(n,k):
    if n<k:return 0
    z=1
    for i in range(k):z*=n-i
    return z
Fcount=0;Ccount=0
for trial in range(100):
    N=10;r=rng.randrange(2,6)
    traces=[]
    for i in range(6):
        es=frozenset(v for v in range(N) if rng.randrange(3)!=0)
        w=F(rng.randint(1,5),17)
        traces.append((es,w))
    E=defaultdict(F)
    for es,w in traces:
        for sub in combinations(sorted(es),r):
            E[frozenset(sub)]+=falling(r,r)*w
    d,c=stats(E)
    assert sum(E.values())==sum((falling(len(es),r)*w for es,w in traces),F(0))
    for v in range(N):
        assert d[v]==sum((r*falling(len(es)-1,r-1)*w for es,w in traces if v in es),F(0))
        Fcount+=1
    for v,u in combinations(range(N),2):
        assert pair(c,v,u)==sum((r*(r-1)*falling(len(es)-2,r-2)*w for es,w in traces if v in es and u in es),F(0))
        Ccount+=1
# Exact rational polygon clipping: common area <= 8 h^2/delta_slope.
def clip(poly,a,b,c):  # a*x+b*y<=c
    L=[]
    for v,w in zip(poly,poly[1:]+poly[:1]):
        z=a*v[0]+b*v[1]-c;t=a*w[0]+b*w[1]-c
        if z<=0:L.append(v)
        if (z<0 and t>0) or (z>0 and t<0):
            s=z/(z-t);L.append((v[0]+s*(w[0]-v[0]),v[1]+s*(w[1]-v[1])))
    return L
def area(poly):
    return abs(sum((v[0]*w[1]-v[1]*w[0] for v,w in zip(poly,poly[1:]+poly[:1])),F(0)))/2
Geo=0
for trial in range(1200):
    a,a2=F(rng.randint(-20,20),17),F(rng.randint(-20,20),17)
    if a==a2:continue
    b,b2=F(rng.randint(-15,15),19),F(rng.randint(-15,15),19)
    h=F(rng.randint(1,8),100)
    poly=[(F(-1),F(-1)),(F(-1),F(1)),(F(1),F(1)),(F(1),F(-1))]
    for aa,bb in [(a,b),(a2,b2)]:
        poly=clip(poly,-aa,F(1),bb+h)
        poly=clip(poly,aa,F(-1),-bb+h)
    assert area(poly)<=8*h*h/abs(a-a2)
    Geo+=1
print("MATCH",H,Ecount,Scount,enum,A,M,T,Fcount,Ccount,Geo)
