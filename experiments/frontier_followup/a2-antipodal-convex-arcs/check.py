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

def cross(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])

def hull_order(P):
    def part(it):
        out=[]
        for i in it:
            while len(out)>=2 and cross(P[out[-2]],P[out[-1]],P[i])<=0:out.pop()
            out.append(i)
        return out
    I=sorted(range(len(P)),key=P.__getitem__)
    H=part(I)[:-1]+part(reversed(I))[:-1]
    assert len(H)==len(P)
    return H

def certify_arc_union(P,order):
    for i,s in enumerate(order):
        T=order[i+1:]+order[:i]
        ends=[]
        for u in T:
            got=[j for j,t in enumerate(T) if dist(P[u],P[t])<dist(P[s],P[t])]
            assert got and len(got)==max(got)-min(got)+1
            ends.append((min(got),max(got)))
        assert max(a for a,b in ends)<=min(b for a,b in ends)+1,(s,ends)

def intrinsic_witnesses(P):
    H=hull_order(P); E=list(zip(H,H[1:]+H[:1]));out=[]
    def val(s,u,x):return dist(P[s],x)-dist(P[u],x)
    for s in H:
        found=None
        for a,b in E:
            low,high=F(0),F(1)
            for u in H:
                if u==s:continue
                k=val(s,u,P[a]);h=val(s,u,P[b])-k
                if h==0 and k<=0:break
                if h>0:low=max(low,-F(k,h))
                if h<0:high=min(high,-F(k,h))
                if low>=high:break
            else:
                q=(low+high)/2
                point=tuple(x+q*(y-x) for x,y in zip(P[a],P[b]))
                assert all(s==u or val(s,u,point)>0 for u in H)
                found=point;break
        out.append(found)
    return out

def constant_width(t,e=F(3,25)):
    c,s=circle(t) if t is not None else (-1,0)
    h=1+e*(4*c**3-3*c); g=-3*e*(3*s-4*s**3)
    return h*c-g*s,h*s+g*c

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
    order=cyclic_order(P) if mode=="circle" else hull_order(P)
    certify_arc_union(P,order)
    assert order is not None
    opts=[]
    for k,s in enumerate(order):
        for l in (k-1,k+1):
            opts.append((s,order[l%n]))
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
    elif mode=='intrinsic':assert len(D)<=12
    else:assert mode=='width' and len(D)<=6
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

def lower_unit_circle(P):
    n=len(P);H=cyclic_order(P);C=[tuple(sorted((i,j))) for i,j in zip(H,H[1:]+H[:1])]
    opts=[tuple(set(C)-{q}) for q in C if verify(P,set(C)-{q})]
    assert len(opts)<=1
    return (n-1 if opts else n),opts

def all_trees(P):
    edges=list(combinations(range(len(P)),2))
    return [set(E) for E in combinations(edges,len(P)-1) if verify(P,E)]

if __name__=='__main__':
    r=Random(57231);Tests=defaultdict(int); Stats=defaultdict(int)
    U=sorted(set([circle(F(n,d)) for n,d in product(range(-5,6),range(1,5))]+[(-1,0)]))
    W=[constant_width(z) for z in (None,)+tuple(F(j,7) for j in range(-14,15))]
    assert len(set(W))==len(W)
    # Directly reject co-circularity of the full noncircular fixture.
    try:cyclic_order(W)
    except AssertionError:pass
    else:raise AssertionError("not the intended noncircular support")
    diameter_checked=0
    for n in range(3,8):
        for _ in range(10):
            for P,mode in ((r.sample(U,n),'circle'),(r.sample(W,n),'width')):
                w=[F(r.randrange(11),r.randrange(1,5)) for e in combinations(P,2)]
                a,_,control=solve(P,w,mode)
                assert a==brute(P,w)
                Tests[mode]+=1;Stats[mode+'_max_exception_sources']=max(Stats[mode+'_max_exception_sources'],control[0])
                if mode=='circle' and n>=4:
                    u,opts=lower_unit_circle(P);assert u==brute(P,[1]*(n*(n-1)//2))
                    if n<=6:
                        others=all_trees(P)
                        assert {frozenset(t) for t in others}=={frozenset(t) for t in opts}
                        Tests['all_circular_optimal_trees']+=1
    # A strictly convex integer polygon which certifies its own witnesses.
    P=[(0,0),(5,0),(7,4),(5,8),(1,7),(-1,4)]
    witnesses=intrinsic_witnesses(P)
    assert all(a is not None for a in witnesses),witnesses
    w=[F((i+3*j)%17,(2*i+j)%11+1) for i,j in combinations(range(len(P)),2)]
    a,_,control=solve(P,w,'intrinsic');assert a==brute(P,w)
    wf=[F((i+3*j)%17,(2*i+j)%11+1) for i,j in combinations(range(len(W)),2)]
    full,ed,Q=solve(W,wf,'width')
    print(json.dumps(dict(exhaustive_checks=Tests,maximum_seen=Stats,
        noncircular_curve=dict(epsilon="3/25",points=len(W),weighted_opt=str(full),controls=Q),
        intrinsic_polygon=dict(points=P,witnesses=[[str(x) for x in a] for a in witnesses],
                               weighted_opt=str(a),controls=control)),sort_keys=True,indent=2))
