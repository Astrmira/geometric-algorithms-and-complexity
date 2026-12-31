from fractions import Fraction as F
from itertools import permutations, product, combinations
import random
rng=random.Random(46419)
def dot(a,b):return a[0]*b[0]+2*a[1]*b[1]+a[2]*b[2]
# Exact trace-one two-shape projection bound: near-common kernel arises
# from bounded orthogonal projection onto span(Q,T), T traceless.
A=0
for _ in range(5000):
    x,y=F(rng.randint(1,99),100),F(rng.randint(1,99),100)
    u,v=F(rng.randint(-1,1),1000),F(rng.randint(-1,1),1000)
    Q=(x,u,1-x);R=(y,v,1-y)
    T=tuple(b-a for a,b in zip(Q,R));d2=dot(T,T)
    if not d2:continue
    assert Q[0]+Q[2]==R[0]+R[2]==1
    beta=dot(Q,T)/d2;P=tuple(a-beta*b for a,b in zip(Q,T));P2=dot(P,P)
    assert dot(P,T)==0 and P2>=F(1,2)
    L=tuple(F(rng.randint(-30,30),19) for i in range(3))
    h=max(abs(dot(Q,L)),abs(dot(R,L)))
    proj2=dot(T,L)**2/d2+dot(P,L)**2/P2
    assert d2*proj2<=100*h*h
    A+=1
# Exact m-group active factorial component decomposition with repeats
# across distinct groups, small finite independently activated graphs.
B=0;C=0;Rep=0;Big=0
for m in [2,3,4]:
    for trial in range(28):
        bank=list(product(range(3),range(3,6)))
        G=[]
        for i in range(m):
            rng.shuffle(bank);G.append(tuple(bank[:3+trial%2]))
        p={v:F(rng.randint(1,4),11) for v in range(6)}
        lam=[sum((p[u]*p[v] for u,v in g),F(0)) for g in G]
        Delta=max(sum(v in e for e in g) for g in G for v in range(6))
        for chosen in product(*[list(permutations(g,2)) for g in G]):
            es=tuple(e for grp in chosen for e in grp)
            left=set(range(2*m));comps=[]
            while left:
                i=left.pop();comp={i};vs=set(es[i])
                while True:
                    ws={j for j in left if set(es[j])&vs}
                    if not ws:break
                    for j in ws:vs.update(es[j])
                    comp|=ws;left-=ws
                comps.append((comp,vs))
            w=F(1);seen=set()
            for comp,vs in comps:
                assert seen.isdisjoint(vs);seen|=vs
                k=len(comp);v=len(vs)
                if k==1:
                    assert v==2
                elif v==2:
                    labels=[i//2 for i in comp]
                    assert len(set(labels))==k<=m
                    assert len({es[i] for i in comp})==1
                    common=set(G[labels[0]])
                    for j in labels[1:]:common&=set(G[j])
                    single=sum((p[a]*p[b] for a,b in common),F(0))
                    assert single>=p[es[next(iter(comp))][0]]*p[es[next(iter(comp))][1]]
                    Rep+=1
                else:
                    assert v>=3 and k<=m*m*Delta*v
                    assert F(v,2)-1>=F(k,6*m*m*Delta)
                    Big+=1
                for x in vs:w*=p[x]
                for i in comp:w/=lam[i//2]
                C+=1
            d=F(1)
            for x in set(x for e in es for x in e):d*=p[x]
            for Lm in lam:d/=Lm**2
            assert w==d
            B+=1
# Broad genuine macro-pair count dominated by enlarged macro intervals'
# local guard point count squared, exact cyclic discrete stocks.
D=0;E=0
for n in range(5,31):
    for trial in range(15):
        stock=sorted(rng.sample(range(1200),n))
        def dist(a,b):return min(abs(a-b),1200-abs(a-b))
        h=rng.randrange(10,120);a=rng.randrange(60,240)
        active={x for x in stock if sum(dist(x,y)<=h for y in stock if y!=x)>=2}
        requests=[(x,y) for x,y in combinations(sorted(active),2) if dist(x,y)<=a]
        k=(1200+a-1)//a
        # bins via exact index; enlarge by +/-3 neighboring bins.
        cells=[set() for i in range(k)]
        for x in active:cells[x*k//1200].add(x)
        enlarged=[set().union(*[cells[(i+j)%k] for j in range(-3,4)]) for i in range(k)]
        for x,y in requests:
            assert any(x in z and y in z for z in enlarged);E+=1
        assert len(requests)<=sum(len(z)**2 for z in enlarged)
        D+=1
# Exponent/moment-area ledger.
P=0
for j in range(1,51):
    for k in range(0,15):
        eta=F(1,8*(j+1))
        eps=F(1,32*max(1,k))
        exponent=2-(1-eta)*(1+F(1,j))+2*eps*F(k,j)
        assert exponent<=1-F(3,4*j)
        assert eta+2*eps<1
        P+=1
print("MATCH",A,B,C,Rep,Big,D,E,P)
