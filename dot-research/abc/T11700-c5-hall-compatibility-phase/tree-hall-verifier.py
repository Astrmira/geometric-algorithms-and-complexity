
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter,deque
import random,json
def maxflow(U,V,E,wa,wb):
    # Independent direct integral augmenting-path feasibility for transportation.
    n=len(U)+len(V)+2;t=n-1;s=n-2;G=[{} for _ in range(n)]
    def add(i,j,c):G[i][j]=c;G[j][i]=0
    for i,a in enumerate(U):add(s,i,wa[a])
    for j,b in enumerate(V):add(len(U)+j,t,wb[b])
    W=sum(wa.values());assert W==sum(wb.values())
    for i,a in enumerate(U):
        for j,b in enumerate(V):
            if (a,b) in E:add(i,len(U)+j,W)
    value=0
    while True:
        Q=deque([s]);prev={s:-1}
        while Q and t not in prev:
            i=Q.popleft()
            for j,c in G[i].items():
                if c>0 and j not in prev:prev[j]=i;Q.append(j)
        if t not in prev:break
        z=W;j=t
        while j!=s:i=prev[j];z=min(z,G[i][j]);j=i
        j=t
        while j!=s:i=prev[j];G[i][j]-=z;G[j][i]+=z;j=i
        value+=z
    assert value==W
    X={(a,b):G[len(U)+j][i] for i,a in enumerate(U) for j,b in enumerate(V) if (a,b) in E}
    assert [sum(x for (i,j),x in X.items() if i==a) for a in U]==[wa[a] for a in U]
    assert [sum(x for (i,j),x in X.items() if j==b) for b in V]==[wb[b] for b in V]
    return X
def verify(n,E,w,stats):
    V=set(range(n));NE={i:{j for j in V if (min(i,j),max(i,j)) in E} for i in V}
    def W(A):return sum(w[i] for i in A)
    def subsets(V):
        V=sorted(V);return [{V[i] for i in range(len(V)) if m>>i&1} for m in range(1,1<<len(V))]
    def N(A,R):return set.union(set(),*(NE[i]&R for i in A))
    R=V.copy();rat={};layers=[];flows=[]
    I={i for i in R if not NE[i]};R-=I
    for i in I:rat[i]=None
    if I:layers.append((I,set(),W(I),0));stats['isolated']+=len(I)
    while R:
        ratios=[]
        for A in subsets(R):
            B=N(A,R)
            if A&B:continue
            assert B # no new isolated
            ratios.append((F(W(A),W(B)),A))
        rho=max((x for x,A in ratios),default=F(0))
        if rho<=1:break
        A=set.union(set(),*(A for x,A in ratios if x==rho));B=N(A,R)
        assert not A&B and F(W(A),W(B))==rho
        for i in A:rat[i]=rho
        for j in B:rat[j]=1/rho
        X=maxflow(sorted(A),sorted(B),{(i,j) for i in A for j in B if j in NE[i]},{i:w[i]*W(B) for i in A},{j:w[j]*W(A) for j in B})
        flows.append((A,B,X));layers.append((A,B,W(A),W(B)));R-=A|B;stats['layers']+=1
    for i in R:rat[i]=F(1)
    if R:
        X=maxflow(sorted(R),sorted(R),{(i,j) for i in R for j in R if j in NE[i]},{i:w[i] for i in R},{j:w[j] for j in R})
        # For loops derivative 2 and edge derivative1; independent exact stationarity normalized by 4.
        lam={(i,j):F(X.get((i,j),0)+X.get((j,i),0),2) if i!=j else F(X.get((i,i),0),2) for i,j in E if i in R and j in R}
        for i in R:assert sum(x*((i==a)+(i==b)) for (a,b),x in lam.items())==w[i]
        stats['core']+=len(R)
    assert len(rat)==n
    for i,j in E:
        assert rat[i] is not None and rat[j] is not None and rat[i]*rat[j]<=1
        stats['constraints']+=1
    # Every nonzero imbalanced transport uses active constraints. Common radical mass factor omitted:
    # sum incident multipliers / M = w_i / W_side, with M=(sqrt(WA)+sqrt(WB))².
    for A,B,X in flows:
        total=W(A)*W(B);M=F(1,total)
        for i,j in X:assert rat[i]*rat[j]==1
        for i in A:assert sum(x*M for (a,b),x in X.items() if a==i)==F(w[i],W(A))
        for j in B:assert sum(x*M for (a,b),x in X.items() if b==j)==F(w[j],W(B))
    # Independent primal feasibility + exact KKT multiplier decomposition certify optimum.
    # All active constraints have r·s=1. Degree mass sums yield same symbolic objective C.
    assert sum(a+b for A,B,a,b in layers)+W(R)==sum(w)
    stats['cases']+=1
    return len(layers),len(R)
stats=Counter();dist=Counter()
for n in range(1,5):
    pairs=[(i,j) for i in range(n) for j in range(i,n)]
    for m in range(1<<len(pairs)):
        E={p for i,p in enumerate(pairs) if m>>i&1}
        for w in product([1,2],repeat=n):
            L,K=verify(n,E,w,stats);dist[n,L,K]+=1
rng=random.Random(20270101)
for n in [5,6,7,8]:
    pairs=[(i,j) for i in range(n) for j in range(i,n)]
    for rep in range(250):
        E={p for p in pairs if rng.random()<((rep%5)+1)/6}
        w=[rng.randint(1,30) for _ in range(n)];L,K=verify(n,E,w,stats);dist[n,L,K]+=1
print(json.dumps(dict(stats=stats,distribution=[list(k)+[v] for k,v in sorted(dist.items())]),sort_keys=True,separators=(',',':')))
