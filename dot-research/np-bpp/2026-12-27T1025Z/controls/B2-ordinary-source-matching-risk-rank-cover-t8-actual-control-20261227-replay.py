#!/usr/bin/env python3
"""Standalone fixed t=8 actual source control.
Requires Python 3, NumPy, SciPy and SymPy.
Run: python B2-ordinary-source-matching-risk-rank-cover-t8-actual-control-20261227-replay.py
No input target word; emits support, rational ranks and verified matching witnesses.
LP proposals use HiGHS; exact structural support certificate verified separately.
"""
import numpy as np
from scipy.optimize import linprog
import sympy as sy
from fractions import Fraction
import heapq, itertools, collections, json

t = 8
rows = [[(0,1),(1,1),(2,1)], [(0,1),(1,0),(2,0)],
        [(0,0),(1,1),(2,0)], [(0,0),(1,0),(2,1)]]
for j in range(t):
    x=3+2*j; y=x+1
    u=0 if j==0 else x-2
    v=1 if j==0 else y-2
    rows += [[(x,1),(y,1),(u,1)], [(x,0),(y,0),(v,0)]]
n=3+2*t; m=len(rows)
E=[(v,r,b) for r,row in enumerate(rows) for v,b in row]
q=len(E)
degree=collections.Counter(v for v,r,b in E)
assert set(degree.values()) <= {2,3,4,5}
assert all(len({v for v,b in row})==3 for row in rows)

# Independent exact support certificate, NOT used to propose LP or solve phases.
# Every block's connector edges must be zero by backward Hall-tight induction.
# Core and block internal edges are simultaneously positive in this witness.
cert=[Fraction(1,4) if r<4 else Fraction(1,2)
      if v>=3 and (r-4)//2==(v-3)//2 else Fraction(0)
      for v,r,b in E]
vsum=[sum(cert[k] for k,(u,r,b) in enumerate(E) if u==v) for v in range(n)]
rsum=[sum(cert[k] for k,(u,s,b) in enumerate(E) if s==r) for r in range(m)]
pm=[sum(cert[k] for k,(u,r,b) in enumerate(E) if u==v and b) for v in range(n)]
assert all(x==1 for x in vsum) and all(x<=1 for x in rsum)
assert all(sum(pm[v] if b else 1-pm[v] for v,b in row)>=1 for row in rows)

# Acquire support and common saturation via actual augmented fractional LP.
Aeq=np.zeros((n,q)); Ar=np.zeros((m,q)); Pmat=np.zeros((n,q))
for k,(v,r,b) in enumerate(E):
    Aeq[v,k]=1; Ar[r,k]=1; Pmat[v,k]=b
Al=np.zeros((m,q)); cl=[]
for r,row in enumerate(rows):
    for v,b in row:
        Al[r]+=(1 if b else -1)*Pmat[v]
    cl.append(sum(1-b for _,b in row))
Aub=np.concatenate([Ar,-Al],axis=0)
bub=np.concatenate([np.ones(m),np.array(cl)-1])
def lp(c):
    z=linprog(c,A_ub=Aub,b_ub=bub,A_eq=Aeq,b_eq=np.ones(n),
              bounds=(0,None),method='highs')
    assert z.success
    assert np.max(Aub@z.x-bub)<1e-7 and np.max(abs(Aeq@z.x-1))<1e-7
    return z
support=[]; witness=[]
for k in range(q):
    c=np.zeros(q); c[k]=-1; z=lp(c)
    if z.x[k]>1e-8:
        support.append(k); witness.append(z.x)
C=[]
for r in range(m):
    z=lp(Ar[r]); val=Ar[r]@z.x
    if val>1-1e-8:
        C.append(r)
    else:
        witness.append(z.x)
F=np.mean(witness,axis=0)
# Exact analytic certificate plus actual LP results agree.
assert set(support)=={k for k,x in enumerate(cert) if x>0}
assert C==list(range(4,m))
assert all(F[k]>0 for k in support)
assert all(Ar[r]@F<1-1e-8 for r in range(m) if r not in C)

# Exact rational tangent and phase normal rank.
Y=sy.Matrix([[int(a[k]) for k in support]
             for a in list(Aeq)+[Ar[r] for r in C]])
N=sy.Matrix.hstack(*Y.nullspace()); d=N.cols
phi=sy.Matrix([[int(a[k]) for k in support] for a in Pmat])*N
Fv=[phi.row(v) for v in range(n)]
def rank(vs):
    return sy.Matrix.vstack(*[Fv[v] for v in vs]).rank() if vs else 0
def inspan(v,Z):
    return rank(Z+[v])==rank(Z)
conf=sorted({tuple(sorted((v,u)))
             for r,row in enumerate(rows) if r not in C
             for (v,b),(u,c) in itertools.combinations(row,2)
             if any(Fv[v]) and any(Fv[u])})
def search(Z,budget):
    e=next(((u,v) for u,v in conf if not inspan(u,Z) and not inspan(v,Z)),None)
    if e is None: return Z
    if budget==0: return None
    for v in e:
        a=search(Z+[v],budget-1)
        if a is not None: return a
    return None
assert search([],1) is None
Z=search([],2); assert Z is not None
print(json.dumps(dict(t=t,n=n,m=m,positive_edges=len(support),
    forced_cover=C,face_dim=d,phase_rank=phi.rank(),conf=conf,
    rank_cover=Z,lp_calls=q+m,maxocc=max(degree.values()))))

# Exact unit mincost maximum flow, mandatory C via dominating integer row reward.
# Total cardinality n required. This does not use any prescribed target word.
def solve(pins,coef):
    BIG=2*sum(abs(x) for x in coef)+1
    shift=BIG+max(abs(x) for x in coef)+1
    S=n+m; T=S+1; V=T+1; adj=[[] for _ in range(V)]
    def add(a,b,cost):
        adj[a].append([b,len(adj[b]),1,cost])
        adj[b].append([a,len(adj[a])-1,0,-cost])
    for v in range(n): add(S,v,0)
    refs=[]
    for k in support:
        v,r,b=E[k]
        if v in pins and pins[v]!=b: continue
        refs.append((v,len(adj[v]),r,b))
        add(v,n+r,shift+coef[v]*b-(BIG if r in C else 0))
    for r in range(m): add(n+r,T,0)
    flow=cost=0; pi=[0]*V
    while True:
        d0=[None]*V; d0[S]=0; pr=[None]*V; h=[(0,S)]
        while h:
            q0,u=heapq.heappop(h)
            if d0[u]!=q0: continue
            for j,(v,rev,cap,c) in enumerate(adj[u]):
                if cap:
                    z=q0+c+pi[u]-pi[v]
                    assert c+pi[u]-pi[v]>=0
                    if d0[v] is None or z<d0[v]:
                        d0[v]=z; pr[v]=(u,j); heapq.heappush(h,(z,v))
        if d0[T] is None: break
        for u in range(V):
            if d0[u] is not None: pi[u]+=d0[u]
        u=T; inc=0
        while u!=S:
            v,j=pr[u]; z=adj[v][j]
            z[2]-=1; adj[u][z[1]][2]+=1; inc+=z[3]; u=v
        flow+=1; cost+=inc
    M=[(v,r,b) for v,j,r,b in refs if adj[v][j][2]==0]
    if flow!=n or not set(C)<={r for v,r,b in M}: return None
    y=[None]*n
    for v,r,b in M:
        assert y[v] is None
        y[v]=b
    assert len(set(r for v,r,b in M))==n
    assert all(y[v]==b for v,b in pins.items())
    assert cost==n*shift-BIG*len(C)+sum(coef[v]*y[v] for v in range(n))
    return y,M

for bits in itertools.product((0,1),repeat=len(Z)):
    pins=dict(zip(Z,bits))
    out=solve(pins,[0]*n)
    if out is None:
        print('infeasible',bits); continue
    ref,_=out
    const=0; coef=[0]*n
    for r,row in enumerate(rows):
        if r in C: continue
        fixed=[(v,b) for v,b in row if inspan(v,Z)]
        if any(ref[v]==b for v,b in fixed): continue
        rem=[(v,b) for v,b in row if not inspan(v,Z)]
        assert len(rem)<=1
        if not rem: const+=1
        else:
            v,b=rem[0]
            if b: const+=1; coef[v]-=1
            else: coef[v]+=1
    y,M=solve(pins,coef)
    bad=[r for r,row in enumerate(rows) if not any(y[v]==b for v,b in row)]
    assert len(bad)==const+sum(c*b for c,b in zip(coef,y))
    assert not set(bad)&set(C)
    print(json.dumps(dict(pins=pins,B=len(bad),core_bits=y[:3],word=y,matching=M)))
