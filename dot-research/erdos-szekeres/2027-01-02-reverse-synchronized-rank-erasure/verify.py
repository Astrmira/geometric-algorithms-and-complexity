#!/usr/bin/env python3
from fractions import Fraction as Q
from itertools import combinations
from math import comb
from random import Random
import json

def orient(p,q,r):
    return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
def gp(P):
    return all(orient(*z) for z in combinations(P,3))
def slope(P,i,j):
    return Q(P[j][1]-P[i][1],P[j][0]-P[i][0])
def ranks(P):
    n=len(P); U=[[0]*n for _ in P]; C=[[0]*n for _ in P]
    for mask in range(1,1<<n):
        I=[i for i in range(n) if mask>>i&1]
        O=[orient(P[a],P[b],P[c]) for a,b,c in zip(I,I[1:],I[2:])]
        if all(o>0 for o in O): U[I[0]][I[-1]]=max(U[I[0]][I[-1]],len(I)-1)
        if all(o<0 for o in O): C[I[0]][I[-1]]=max(C[I[0]][I[-1]],len(I)-1)
    u=[max(U[i][j] for i in range(n)) for j in range(n)]
    v=[max(C[i]) for i in range(n)]
    return U,C,u,v
def table(P,t):
    U,C,u,v=ranks(P); E=[]
    for j in range(len(P)):
        E.append(max([u[j]]+[E[i]+U[i][j]+C[i][j]-1-t[i] for i in range(j)]))
    D=max([0]+[e+b-z for e,b,z in zip(E,v,t)])
    F=[D+z-e for e,z in zip(E,t)]
    return D,E,F
def legal(P,t,D,E,F):
    U,C,u,v=ranks(P); n=len(P)
    assert D>=0
    assert all(e>=a and f>=b and e+f==D+z for e,f,z,a,b in zip(E,F,t,u,v))
    assert all(F[i]+E[j]>=D+U[i][j]+C[i][j]-1 for i in range(n) for j in range(i+1,n))
def scan(P,E,F):
    n=len(P); X=E[:];Y=F[:];states={};desc=[[] for _ in P]
    es=sorted(combinations(range(n),2),key=lambda ij:(-slope(P,*ij),ij))
    for i,j in es:
        a=min(X[i],X[j]-1); b=min(Y[j],Y[i]-1)
        desc[i]+=[(1,0)]*(X[i]-a);desc[j]+=[(0,1)]*(Y[j]-b)
        X[i]=a;Y[j]=b
        assert min(X[i],Y[j])>=0
        assert X[i]<X[j] and Y[i]>Y[j]
        states[i,j]=(X[i],X[j],Y[i],Y[j])
    paths=[]
    for i in range(n):
        steps=[(1,0)]*X[i]+[(0,1)]*Y[i]+list(reversed(desc[i]))
        pos=(0,0);edges=set()
        for a,b in steps:
            nxt=(pos[0]+a,pos[1]+b);edges.add((pos,nxt));pos=nxt
        assert pos==(E[i],F[i])
        paths.append(edges)
    return states,paths
def sweep_rows(P,states,M):
    n=len(P); prev=set(); exchange={};orders=[]
    for k in range(M+1):
        reach=[0]*n
        for (u,v),(_,_,Y_u,Y_v) in states.items():
            if Y_u<=k:
                for a in range(u,v):
                    if orient(P[u],P[v],P[a])>=0: reach[a]|=1<<v
        for a in reversed(range(n)):
            for b in range(a+1,n):
                if reach[a]>>b&1:reach[a]|=reach[b]
        rev={(a,b) for a,b in combinations(range(n),2) if reach[a]>>b&1}
        assert prev<=rev;assert k or not rev
        for a,b in rev-prev:
            assert states[a,b][3]<k<=states[a,b][2]
            exchange[a,b]=k
        # number of predecessors in the chosen relation
        key=[sum((j<i and (j,i) not in rev) or (j>i and (i,j) in rev)
                 for j in range(n) if i!=j) for i in range(n)]
        assert sorted(key)==list(range(n))
        order=sorted(range(n),key=lambda a:key[a])
        assert all((key[a]>key[b])==((a,b) in rev) for a,b in combinations(range(n),2))
        orders.append(key);prev=rev
    assert len(prev)==n*(n-1)//2
    return exchange,orders
def sweeps(P,S,E,F):
    R,ro=sweep_rows(P,S,max(F));n=len(P)
    PP=[(-x,-y) for x,y in reversed(P)];SS={}
    for (i,j),(Xi,Xj,Yi,Yj) in S.items():
        SS[n-1-j,n-1-i]=(Yj,Yi,Xj,Xi)
    RR,co=sweep_rows(PP,SS,max(E))
    Cs={(i,j):RR[n-1-j,n-1-i]-1 for i,j in combinations(range(n),2)}
    CO=[[n-1-rr[n-1-i] for i in range(n)] for rr in co]
    for (i,j),(Xi,Xj,Yi,Yj) in S.items():
        assert Xi<=Cs[i,j]<Xj
    return R,Cs,ro,CO
def min_keep(intervals,M):
    ints=sorted((b,a) for a,b in intervals if b<M);keep=set();w=[]
    for b,a in ints:
        if not any(a<=k<=b for k in keep):
            keep.add(b);w.append((a,b))
    assert all(b<c for (a,b),(c,d) in zip(w,w[1:]))
    assert all(any(a<=k<=b for k in keep) for b,a in ints)
    # Literal independent hitting optimum, on the small banks.
    assert len(keep)==min(mask.bit_count() for mask in range(1<<M)
          if all(any(mask>>k&1 for k in range(a,b+1)) for b,a in ints))
    return keep
def erasure(P,t,D,E,F,S,I,A,B):
    L=len(A)+len(B);assert L<=D
    ph=lambda z,C:z-sum(a<z for a in C)
    for i,j in combinations(I,2):
        Xi,Xj,Yi,Yj=S[i,j]
        assert ph(Xi,A)<ph(Xj,A) and ph(Yi,B)>ph(Yj,B)
    QP=[P[i] for i in I];Qt=[t[i] for i in I]
    EE=[E[i]-len(A) for i in I];FF=[F[i]-len(B) for i in I]
    legal(QP,Qt,D-L,EE,FF)
    assert table(QP,Qt)[0]<=D-L
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def allocation(D,t,E,F):
    # Finite all-depth graded constraints determine whether literal allocation succeeds.
    feasible=all(sum(C(T-z,A-e) for z,e in zip(t,E) if z<=T)
                 <=sum(C(T,A-j) for j in range(D+1))
                 for T in range(max(t)+1) for A in range(T+D+1))
    used=[];ok=True
    for i in sorted(range(len(t)),key=lambda i:(t[i],E[i])):
        found=False
        for j in range(D+1):
            if not 0<=E[i]-j<=t[i]:continue
            for v in range(1<<t[i]):
                if v.bit_count()!=E[i]-j:continue
                w=tuple((v>>a)&1 for a in range(t[i]))
                if any(j==k and w[:len(z)]==z for k,z in used):continue
                used.append((j,w));found=True;break
            if found:break
        if not found:ok=False;break
    assert ok==feasible
    return ok
stats={k:0 for k in ['stocks','pairs','sweep_rows_columns','common_vertex_orders','substocks','optimal_interval_erasure_checks','erasures','common_edges','nonzero_erasure','allocations','abstract_allocations','abstract_rejects']}
rng=Random(851349)
for z in range(220):
    n=rng.randrange(2,8)
    while True:
        P=list(enumerate(rng.sample(range(-10000,10000),n)))
        if gp(P):break
    t=[rng.randrange(4) for _ in P]
    D,E,F=table(P,t)
    a,b=rng.randrange(3),rng.randrange(3)
    D+=a+b;E=[x+a for x in E];F=[x+b for x in F]
    legal(P,t,D,E,F)
    S,paths=scan(P,E,F);R,Cs,ro,co=sweeps(P,S,E,F)
    stats['stocks']+=1;stats['pairs']+=len(S);stats['sweep_rows_columns']+=len(ro)+len(co)
    vertices=[set([v for ed in path for v in ed]) for path in paths]
    for i,j in combinations(range(n),2):
        for a,b in vertices[i]&vertices[j]:
            assert (ro[b][i]<ro[b][j])==(co[a][i]<co[a][j])
            stats['common_vertex_orders']+=1
    stats['allocations']+=allocation(D,t,E,F)
    for zz in range(12):
        I=sorted(rng.sample(range(n),rng.randrange(1,n+1)))
        e=min(E[i] for i in I);f=min(F[i] for i in I)
        IX=[(S[i,j][0],S[i,j][1]-1) for i,j in combinations(I,2)]
        IY=[(S[i,j][3],S[i,j][2]-1) for i,j in combinations(I,2)]
        KX=min_keep(IX,e);KY=min_keep(IY,f)
        A=set(range(e))-KX;B=set(range(f))-KY
        L=min(D,len(A)+len(B));Lx=min(L,len(A));Ly=L-Lx
        erasure(P,t,D,E,F,S,I,set(sorted(A)[:Lx]),set(sorted(B)[:Ly]))
        stats['substocks']+=1;stats['optimal_interval_erasure_checks']+=2;stats['erasures']+=1
        stats['nonzero_erasure']+=L>0
        # Check erasure of only literal common edges, independent of interval optimum.
        eds=set.intersection(*(paths[i] for i in I))
        eds=sorted(eds)[:D];A={u[0] for u,v in eds if u[0]<v[0]}
        B={u[1] for u,v in eds if u[1]<v[1]}
        assert len(A)+len(B)==len(eds)
        erasure(P,t,D,E,F,S,I,A,B);stats['common_edges']+=len(eds);stats['erasures']+=1
        # Sweep-selected witness levels may be retained rather than all interval endpoints.
        A=set(range(e))-{Cs[i,j] for i,j in combinations(I,2)}
        B=set(range(f))-{R[i,j]-1 for i,j in combinations(I,2)}
        L=min(D,len(A)+len(B));Lx=min(L,len(A));Ly=L-Lx
        erasure(P,t,D,E,F,S,I,set(sorted(A)[:Lx]),set(sorted(B)[:Ly]));stats['erasures']+=1
for z in range(400):
    D=rng.randrange(4);n=rng.randrange(1,9);t=[rng.randrange(4) for _ in range(n)]
    E=[rng.randrange(D+v+1) for v in t];F=[D+v-e for v,e in zip(t,E)]
    ok=allocation(D,t,E,F);stats['abstract_allocations']+=ok;stats['abstract_rejects']+=not ok
P=list(enumerate([13716,17515,2214,25928]));t=[0,1,3,0];assert gp(P)
D,E,F=table(P,t);assert (D,E,F)==(2,[0,1,2,2],[2,2,3,0]);S,paths=scan(P,E,F)
w=[8,4,1,8];rows=[]
for axis,V in [('x',E),('y',F)]:
    for a in range(max(V)):
        must={i for i,v in enumerate(V) if v<=a}
        edges=[(i,j) for (i,j),(xi,xj,yi,yj) in S.items()
               if (xi,xj)==(a,a+1) and axis=='x' or (yj,yi)==(a,a+1) and axis=='y']
        costs=[]
        for m in range(16):
            J={i for i in range(4) if m>>i&1}
            if must<=J and all(i in J or j in J for i,j in edges):
                costs.append((sum(w[i] for i in J),m))
        q,m=min(costs);assert q>8
        rows.append(dict(axis=axis,level=a,forced=sorted(must),edges=edges,min_weight=q,mask=m))
assert [r['min_weight'] for r in rows]==[9,13,9,13,20]
print(json.dumps(dict(stats=stats,counter=dict(P=P,t=t,D=D,E=E,F=F,
     states=[dict(i=i,j=j,rank=v) for (i,j),v in sorted(S.items())],rows=rows)),indent=2,sort_keys=True))
