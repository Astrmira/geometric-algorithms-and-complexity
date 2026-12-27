"""Independent exact active-branch mincost assignment certificate on fixed proper exact5 sources.
Three predeclared balanced source seeds, no known target, no parameter/seed selection.
Not evidence of a universal low starting value or global optimization.
"""
from random import Random
from collections import deque,Counter
from fractions import Fraction as Q
from itertools import product
def fixture(n,seed):
    rng=Random(seed);neg=[set(rng.sample(range(5),2)) for _ in range(n)]
    rows=[]
    for l in range(5):
        p=list(range(n));rng.shuffle(p)
        rows.extend(tuple((v,int(l not in neg[v])) for v in p[i:i+3]) for i in range(0,n,3))
    assert len(rows)==5*n//3 and all(len({v for v,s in r})==3 for r in rows)
    assert len(set(tuple(sorted(r)) for r in rows))==len(rows)
    assert Counter(v for r in rows for v,s in r)=={v:5 for v in range(n)}
    return rows

def mincost(n,m,edges):
    S=n+m;T=S+1;g=[[] for _ in range(T+1)]
    def add(a,b,cap,c):
        x=[b,cap,c,len(g[b])];g[a].append(x);g[b].append([a,0,-c,len(g[a])-1]);return x
    for v in range(n):add(S,v,1,0)
    for r in range(m):add(n+r,T,1,0)
    refs={(v,r):add(v,n+r,1,c) for (v,r),c in sorted(edges.items())}
    cost=0
    for _ in range(n):
        d=[10**9]*(T+1);d[S]=0;q=deque([S]);inQ={S};pred=[None]*(T+1)
        while q:
            a=q.popleft();inQ.remove(a)
            for i,(b,cap,c,_) in enumerate(g[a]):
                if cap and d[b]>d[a]+c:
                    d[b]=d[a]+c;pred[b]=(a,i)
                    if b not in inQ:q.append(b);inQ.add(b)
        assert pred[T] is not None
        cost+=d[T];u=T
        while u!=S:
            a,i=pred[u];e=g[a][i];e[1]-=1;g[u][e[3]][1]+=1;u=a
    ans={v:r for (v,r),edge in refs.items() if edge[1]==0}
    assert len(ans)==n and len(set(ans.values()))==n
    assert sum(edges[e] for e in ans.items())==cost
    # Independent optimality certificate: exact residual potentials, no negative cycle.
    h=[0]*(T+1)
    for iteration in range(T+1):
        changed=False
        for a in range(T+1):
            for b,cap,c,_ in g[a]:
                if cap and h[b]>h[a]+c:
                    h[b]=h[a]+c;changed=True
        if not changed:break
    assert all(h[b]<=h[a]+c for a in range(T+1) for b,cap,c,_ in g[a] if cap)
    return ans,cost

def run(n,seed):
    src=fixture(n,seed);m=len(src);R=[];idx=Counter();links=[]
    for line in src:
        z=[]
        for v,s in line:
            k=idx[v,s];idx[v,s]+=1;z.append((7*v+(2+k if s else 5+k),1))
        R.append(z)
    for v in range(n):
        root,q,p1,p2,p3,n1,n2=range(7*v,7*v+7)
        l=[]
        for c,p,s,w in ((p1,q,1,1),(p2,q,1,1),(q,root,1,2),(p3,root,1,1),(n1,root,0,1),(n2,root,0,1)):
            l.append((len(R),c,p,s,w));R.append([(c,0),(p,s)])
        links.append(l)
    E={(v,r):s for r,line in enumerate(R) for v,s in line}
    def decode(M):
        used={v for v,r in M.items() if r<m}
        vacancy=m-len(used);root=[];pen=0
        for i,L in enumerate(links):
            v,q,p1,p2,p3,n1,n2=range(7*i,7*i+7)
            P=sum(a in used for a in (p1,p2,p3));N=sum(a in used for a in (n1,n2));assert P+N>=1
            reserved={r for r,c,p,s,w in L if c!=q and c not in used}
            Qrs=[r for r,c,p,s,w in L if q in (c,p) and r not in reserved]
            Vrs=[r for r,c,p,s,w in L if v in (c,p) and r not in reserved]
            costs=[]
            for a,b in product(Qrs,Vrs):
                if a==b:continue
                bits={leaf:int(leaf in used) for leaf in (p1,p2,p3,n1,n2)}
                bits[q]=E[q,a];bits[v]=E[v,b]
                j=sum(w for r,c,p,s,w in L if bits[c] and bits[p]!=s)
                costs.append((j,bits[v]))
            j,b=min(costs);assert j==min(P,N),(P,N,costs)
            pen+=j;root.append(b)
        U=sum(not any(root[v]==s for v,s in row) for row in src)
        assert U<=vacancy+pen
        return vacancy+pen,U
    def solve(branch, secondary=None):
        cost={}
        for v,r in E:
            c=0
            if r<m:
                c=-1;side=branch[v//7]
                if side==2 or (side==0 and 2<=v%7<=4) or (side==1 and 5<=v%7<=6):c+=1
            cost[v,r]=c
        orig=cost.copy()
        if secondary is not None:
            k,b=secondary
            def coeff(side,v):return int(side==2 or (side==0 and 2<=v%7<=4) or (side==1 and 5<=v%7<=6))
            for v,r in cost:cost[v,r]=11*orig[v,r]+(coeff(b,v)-coeff(branch[k],v) if r<m and v//7==k else 0)
        M,w=mincost(7*n,len(R),cost)
        L=m-branch.count(2)+sum(orig[e] for e in M.items());J,U=decode(M);assert J<=L
        return M,J,U,L
    # Uniform fractional provider marginals P=1,N=t=2/3. Ties fixed N before t.
    branch=[1]*n
    M,J,U,L=solve(branch);assert L<=Q(2*n,3)
    hist=[(J,U,L)]
    for _ in range(m):
        B=[]
        for i in range(n):
            P=sum(M[v]<m for v in range(7*i+2,7*i+5));N=sum(M[v]<m for v in range(7*i+5,7*i+7))
            B.append(min(range(3),key=lambda b:(P,N,P+N-1)[b]))
        M2,J2,U2,L2=solve(B);assert L2<=J
        if J2>=J:
            assert L2==J
            # Deterministic lexicographic scan over all alternative branches of
            # a single actual gadget. Stop on the first strictly improving face member;
            # otherwise certify the entire primary optimal face.
            found=None;scans=0
            for k in range(n):
                for b in range(3):
                    if b==B[k]:continue
                    m2,j2,u2,l2=solve(B,(k,b));scans+=1
                    assert l2==J
                    if j2<J:found=(m2,j2,u2,l2);break
                if found is not None:break
            print("tie scan",seed,"score",J,"calls",scans,"improved",None if found is None else (found[1],found[2]),flush=True)
            if found is None:break
            M2,J2,U2,L2=found
        M,J,U=M2,J2,U2;hist.append((J,U,L2))
    print(seed,n,m,"uniform-bound",str(Q(2*n,3)),"actual strict descent",hist,flush=True)
for seed in (0,1,2):run(60,seed)
