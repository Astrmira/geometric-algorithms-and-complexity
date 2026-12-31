# Exact iid-priority stocks: predicate coverage vs independent optimal cover
# and independently generated active-tree recurrence. No asymptotic fits.
from random import Random
from functools import lru_cache
from fractions import Fraction as F
rng=Random(13719)
C=dict(stocks=0,shape_demand_predicates=0,outside_predicates=0,bitset_optima=0,
       insertion_prefix_checks=0,distribution_checks=0,expectation_checks=0)

def covered(p,q,pts):
    # Direct fixed semialgebraic inside/outside predicate.
    a,b,m=p;x,y,v=q
    I=(p==q) or (b<y and ((x<a and m in ('L','B')) or (a<x and m in ('R','B'))))
    C['shape_demand_predicates']+=1
    if not I:return False
    for z in pts:
        if z==q:continue
        u,w,_=z;C['outside_predicates']+=1
        O=z==p or u<min(a,x) or u>max(a,x) or w>b
        if not O:return False
    return True

def pruning(P):
    # Independent Cartesian tree construction and recursive pruning.
    if not P:return 0
    root=min(range(len(P)),key=lambda j:P[j][1]);m=P[root][2]
    return (1+(pruning(P[:root]) if m not in ('L','B') else 0)
             +(pruning(P[root+1:]) if m not in ('R','B') else 0))

def optimum(P):
    masks=[]
    for p in P:
        masks.append(sum(1<<j for j,q in enumerate(P) if covered(p,q,P)))
    by=[[w for w in masks if w>>i&1] for i in range(len(P))]
    assert all(by)
    @lru_cache(None)
    def solve(s):
        if not s:return 0
        i=min((j for j in range(len(P)) if s>>j&1),key=lambda j:len(by[j]))
        return 1+min(solve(s&~w) for w in by[i])
    return solve((1<<len(P))-1)

for modes in [('0','L','R'),('0','B')]:
    for n in range(1,21):
        for _ in range(20):
            priority=list(range(1,n+1));rng.shuffle(priority)
            P=[(j+1,priority[j],rng.choice(modes)) for j in range(n)]
            E=optimum(P);assert E==pruning(P)
            virtual=(0,0,'R') if 'R' in modes else (0,0,'B')
            assert all(covered(virtual,q,P) for q in P)
            C['stocks']+=1;C['bitset_optima']+=1
            # Insertion-order monotonicity, not arbitrary subset monotonicity.
            count=0
            for k in range(1,n+1):
                sub=[p for p in P if p[1]<=k];new=pruning(sub)
                assert new>=count;count=new;C['insertion_prefix_checks']+=1
            assert count==E

# Exact full distribution versus the independent expectation recurrence
# in the no-extinction and extinction mark variants.
for typ,t in [('one',F(1,3)),('one',F(2,5)),('both',F(1,5)),('both',F(1,3))]:
    b=2-t if typ=='one' else 2*(1-t);alpha=b-1
    laws=[{0:F(1)}];expect=[F(0)];prod=F(1)
    for n in range(1,16):
        D={}
        def add(j,p):
            if p:D[j]=D.get(j,F(0))+p
        for l in range(n):
            r=n-1-l
            for x,px in laws[l].items():
                for y,py in laws[r].items():
                    p=px*py/n
                    add(1+x+y,(1-t)*p)
                    if typ=='one':
                        add(1+x,t*p/2);add(1+y,t*p/2)
                    else:add(1,t*p)
        assert sum(D.values())==1;mu=sum(k*p for k,p in D.items())
        expect.append(1+b/n*sum(expect))
        prod*=1+alpha/n
        assert mu==expect[-1]==(prod-1)/alpha
        assert D.get(1,F(0))>=t if typ=='both' else True
        laws.append(D);C['distribution_checks']+=1
    # Extend exact expectation equality independently beyond full-law small n.
    for n in range(16,151):
        expect.append(1+b/n*sum(expect))
        prod*=1+alpha/n
        assert expect[-1]==(prod-1)/alpha
        C['expectation_checks']+=1
    print(typ,"mark",t,"mean exponent",alpha,"exact n=150 mean checked")
print("Exact controls:",C)
print("MATCH")
