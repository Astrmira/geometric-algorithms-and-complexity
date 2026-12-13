"""Exact weight optimization and literal strict Euclidean readback."""
from fractions import Fraction as F
from functools import cmp_to_key
from itertools import combinations,product
from math import lcm
from random import Random
import json
import networkx as nx

def dist(a,b):return sum((x-y)**2 for x,y in zip(a,b))

def cyclic_order(P):
    a,b,c=P[:3]
    u=[2*(x-y) for x,y in zip(b,a)]; v=[2*(x-y) for x,y in zip(c,a)]
    dd=[sum(x*x-y*y for x,y in zip(z,a)) for z in (b,c)]
    den=u[0]*v[1]-u[1]*v[0]; assert den
    h=(F(dd[0]*v[1]-u[1]*dd[1],den),F(u[0]*dd[1]-dd[0]*v[0],den))
    R=[(x-h[0],y-h[1]) for x,y in P]
    assert len(set(dist(q,(0,0)) for q in R))==1
    def half(q):return int(q[1]<0 or q[1]==0 and q[0]<0)
    def compare(i,j):
        u,v=R[i],R[j]
        if half(u)!=half(v):return half(u)-half(v)
        z=u[0]*v[1]-u[1]*v[0]
        return -(z>0)+(z<0)
    return sorted(range(len(P)),key=cmp_to_key(compare))

def strict_robinson(P):
    N=len(P);pairs=list(combinations(range(N),2))
    a,b=max(pairs,key=lambda e:dist(P[e[0]],P[e[1]]))
    D=sorted(range(N),key=lambda j:dist(P[a],P[j]))
    if not all(dist(P[D[i]],P[D[k]])>max(dist(P[D[i]],P[D[j]]),dist(P[D[j]],P[D[k]]))
               for i,j,k in combinations(range(N),3)):return None
    assert D[0]==a and D[-1]==b
    return D

def verify(P,E):
    A=[[] for _ in P]
    for a,b in E:A[a].append(b);A[b].append(a)
    return all(i==j or any(dist(P[q],P[j])<dist(P[i],P[j]) for q in A[i])
               for i in range(len(P)) for j in range(len(P)))

def solve2(U,FIX,OPTIONS,w,bits):
    read=set(FIX)
    U0=U-set().union(*(bits[e] for e in FIX))
    C={}
    for e in OPTIONS:
        if e in FIX:continue
        for j in bits[e]&U0:
            d=w[e],e
            if j not in C or d<C[j]:C[j]=d
    if set(C)!=U0:return None
    choose={}
    for e in OPTIONS:
        if e in FIX:continue
        m=bits[e]&U0
        assert len(m)<=2
        if len(m)<2:continue
        a,b=sorted(m);save=C[a][0]+C[b][0]-w[e]
        if (a,b) not in choose or (save,-e)>choose[a,b]:choose[a,b]=(save,-e)
    G=nx.Graph(); G.add_nodes_from(U0)
    for (a,b),(value,e) in choose.items():
        if value>=0:G.add_edge(a,b,weight=value,edge=-e)
    L=nx.max_weight_matching(G)
    both={a for pair in L for a in pair}
    rec=sum(w[e] for e in FIX)+sum(C[j][0] for j in U0)-sum(G[a][b]['weight'] for a,b in L)
    read.update(G[a][b]['edge'] for a,b in L);read.update(C[j][1] for j in U0-both)
    assert set().union(*(bits[e] for e in read))==U
    assert rec==sum(w[e] for e in read)
    return rec,tuple(sorted(read))

def solve(P,w,mode):
    n=len(P)
    E=list(combinations(range(n),2));den=lcm(*(F(v).denominator for v in w))
    w=[int(F(v)*den) for v in w]; assert min(w)>=0 and len(w)==len(E)
    order=cyclic_order(P) if mode=="circle" else strict_robinson(P)
    assert order is not None
    opts=[]
    for k,s in enumerate(order):
        for l in (k-1,k+1):
            if mode=='circle' or 0<=l<n:opts.append((s,order[l%n]))
    U=set(opts)
    bits=[]; D=defaultdict(set)
    for k,(i,j) in enumerate(E):
        b={v for v in U if v[0]==i and dist(P[j],P[v[1]])<dist(P[i],P[v[1]]) or
                            v[0]==j and dist(P[i],P[v[1]])<dist(P[j],P[v[1]])}
        bits.append(b)
        for v in (i,j):
            if sum(s==v for s,t in b)>1:D[v].add(k)
    if mode=='circle':
        assert len(D)<=2 if n>=4 else len(D)<=3
    else:assert not D
    best=None;runs=0;rejects=0
    for cases in product(*([None]+sorted(C) for C in D.values())):
        fix={e for e in cases if e is not None}
        veto=set().union(*(D[s] for s,e in zip(D,cases) if e is None))
        if fix&veto:continue
        ans=solve2(U,fix,set(range(len(E)))-veto,w,bits)
        runs+=1;rejects+=ans is None
        if ans is not None and (best is None or ans<best):best=ans
    assert best is not None
    cost,selected=best
    out=[E[j] for j in selected]
    assert verify(P,out)
    return F(cost,den),out,(len(D),runs,rejects)
from collections import defaultdict

def brute(P,W):
    n=len(P); E=list(combinations(range(n),2)); N=n*(n-1)
    flags={(i,j):1<<k for k,(i,j) in enumerate((a,b) for a in range(n) for b in range(n) if a!=b)}
    how=[]
    for i,j in E:
        how.append(sum(flags[i,t] for t in range(n) if i!=t and dist(P[j],P[t])<dist(P[i],P[t]))
                   +sum(flags[j,t] for t in range(n) if j!=t and dist(P[i],P[t])<dist(P[j],P[t])))
    best=[sum(W)]
    target=(1<<N)-1
    def go(i,v,weight):
        if weight>=best[0]:return
        if v==target:best[0]=weight;return
        if i==len(E):return
        go(i+1,v,weight)
        nv=v|how[i]
        if nv!=v:go(i+1,nv,weight+W[i])
    go(0,0,F(0))
    return best[0]

def circle(t):
    t=F(t);return (1-t*t)/(1+t*t),2*t/(1+t*t)

if __name__=='__main__':
    r=Random(35055);Tests=defaultdict(int); Stats=defaultdict(int)
    U=[circle(F(n,d)) for n,d in product(range(-5,6),range(1,5))]
    U=sorted(set(U+[(-1,0)]))
    for n in range(3,8):
        for a in range(12):
            C=r.sample(U,n)
            u=v=0; S=[(u,v)]
            for j in range(n-1):
                d=r.randrange(1,1000);u+=d*(j%2); v+=d*(1-j%2);S.append((u,v))
            r.shuffle(S)
            for P,mode in ((C,'circle'),(S,'order')):
                for raw in (True,False):
                    w=[r.randrange(11) if raw else F(r.randrange(11),r.randrange(1,9)) for e in combinations(P,2)]
                    a,_,control=solve(P,w,mode)
                    assert a==brute(P,w)
                    Tests[mode]+=1
                    Stats['circle_'+str(control[0])+'_exception_sources']+=mode=='circle'
    # Full circular wrap, exact antipodal and distance ties, no strict Robinson order.
    S=[(1,0),(0,1),(-1,0),(0,-1)]
    val,E,C=solve(S,[1]*6,'circle')
    assert strict_robinson(S) is None and val==4 and C[0]==0
    # A concentrated arc makes BOTH end sources exceptional; both must receive
    # one doubler because any edge covering their nearest angular target pays both.
    A=[circle(t) for t in (0,F(1,100),F(1,40),F(1,5),F(1,2),1)]
    val,E,K=solve(A,[1]*15,'circle');assert val==5 and K[0]==2
    # Large irregular rational circle: deliberately includes the stereographic pole.
    V=[(-1,0)]+[circle(F(-20+7*j,2+j*j%11)) for j in range(31)]
    assert len(set(V))==32
    w=[F((i+3*j)%17,(2*i+j)%11+1) for i,j in combinations(range(len(V)),2)]
    val2,E2,C2=solve(V,w,'circle')
    # A weak Robinson order need not be strict or admit disjoint obligations.
    W=[(0,0),(10,0),(8,7),(5,20)]
    assert all(dist(W[i],W[k])>=max(dist(W[i],W[j]),dist(W[j],W[k]))
               for i,j,k in combinations(range(4),3)) and strict_robinson(W) is None
    assert not dist(W[1],W[3])<dist(W[0],W[3])
    print(json.dumps(dict(exhaustive_checks=Tests,circle_exception_occurrences={k:v for k,v in Stats.items() if v},
        full_circle_square=dict(opt=4,exceptional=0),concentrated_arc=dict(opt=str(val),controls=K),
        thirty_two_weighted_circle=dict(opt=str(val2),controls=C2,data_size=len(V)),weak_robinson_tie_obstruction=W),
        sort_keys=True,indent=2))
