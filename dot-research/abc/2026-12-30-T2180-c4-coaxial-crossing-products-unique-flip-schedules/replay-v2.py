from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from functools import lru_cache
from math import sqrt
import json
from pathlib import Path

def matching(G):
    C={}
    for x in G:
        if x in C:continue
        C[x]=0;todo=[x]
        for u in todo:
            for v in G[u]:
                if v not in C:C[v]=1-C[u];todo.append(v)
                else:assert C[v]!=C[u]
    A=sorted(x for x,c in C.items() if c==0);B=sorted(x for x,c in C.items() if c==1)
    assert len(A)==len(B);k=len(A);ix={x:j for j,x in enumerate(B)};N=[sum(1<<ix[v] for v in G[u]) for u in A]
    @lru_cache(None)
    def ways(i,used):
        if i==k:return 1
        return sum(ways(i+1,used|1<<j) for j in range(k) if N[i]>>j&1 and not used>>j&1)
    assert ways(0,0)==1;M=[];used=0
    for i in range(k):
        j=next(j for j in range(k) if N[i]>>j&1 and not used>>j&1 and ways(i+1,used|1<<j));M.append(B[j]);used|=1<<j
    return A,M
def dagstat(G,A,M):
    k=len(A);ix={v:i for i,v in enumerate(M)};pred=[0]*k;D=[set() for _ in A]
    for i,u in enumerate(A):
        for v in G[u]:
            j=ix[v]
            if i!=j:pred[j]|=1<<i;D[i].add(j)
    @lru_cache(None)
    def ext(used):
        if used==(1<<k)-1:return 1
        return sum(ext(used|1<<j) for j in range(k) if not used>>j&1 and pred[j]&~used==0)
    assert ext(0)>0
    @lru_cache(None)
    def path(i):return 1+max((path(j) for j in D[i]),default=0)
    R=[sum(1<<j for j in x) for x in D]
    for i in range(k):
        for j in range(k):
            if R[j]>>i&1:R[j]|=R[i]
    width=max(len(L) for z in range(k+1) for L in combinations(range(k),z) if all(not(R[i]>>j&1 or R[j]>>i&1) for i,j in combinations(L,2)))
    return sum(map(len,D)),max(map(path,range(k))),width,ext(0),[i for i,p in enumerate(pred) if not p],[i for i,p in enumerate(D) if not p]
# Pinned projection-sorted representative codes from the independently audited G10 chart atlas.
W=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]
n=8;E=list(combinations(range(n),2));EN={e:i for i,e in enumerate(E)};T=sorted(combinations(range(n),3),key=lambda t:(t[2],t[0]));TN={t:i for i,t in enumerate(T)}
print('projection-sorted codes',W,flush=True)
for cl,code in enumerate(W):
    G=defaultdict(set)
    for a,b,c,d in combinations(range(n),4):
        z=[1 if code>>TN[t]&1 else -1 for t in combinations((a,b,c,d),3)]
        if z[0]!=z[3] and z[1]==z[2]:continue
        pairs=((EN[a,b],EN[c,d]),(EN[a,c],EN[b,d]),(EN[a,d],EN[b,c]));e,f=pairs[1 if z[0]==z[3] else 2];G[e].add(f);G[f].add(e)
    A,B=matching(G);stat=dagstat(G,A,B)
    print('class',cl,'crossings',sum(map(len,G.values()))//2,'events',len(A),'isolated',28-2*len(A),'unique perfect matching pairs',[(E[e],E[f]) for e,f in zip(A,B)],'DAG (arcs,height,width,extensions,sources,sinks)',stat,'PASS',flush=True)

# Exact actual coordinate stock and all crossing products.
def constraints(P,i,j):
    a,b=P[i],P[j];v=(-(b[1]-a[1]),b[0]-a[0]);L=[];U=[]
    for k,q in enumerate(P):
        if k in (i,j):continue
        C=(q[0]-a[0])*(q[0]-b[0]);R=(q[1]-a[1])*(q[1]-b[1]);H=2*sum(v[l]*(q[l]-a[l]) for l in range(2));assert H
        (U if H>0 else L).append((F(R,H),F(C,H)))
    return L,U
def fm(P,i,j):
    L,U=constraints(P,i,j);lo=F(0);hi=None
    for l,b in L:
        for u,a in U:
            m,c=u-l,a-b
            if m==0:assert c>0
            elif m>0:lo=max(lo,-c/m)
            else:t=-c/m;hi=t if hi is None else min(hi,t)
    assert hi is None or lo<hi
    return lo,hi
def contains(K,x):return K[0]<x and (K[1] is None or x<K[1])
def physical(P,i,j,rho):
    L,U=constraints(P,i,j);lo=max((a*rho+b for a,b in L),default=None);hi=min((a*rho+b for a,b in U),default=None)
    assert lo is None or hi is None or lo<hi
    t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
    a,b=P[i],P[j];v=(-(b[1]-a[1]),b[0]-a[0]);z=(F(a[0]+b[0],2)+t*v[0],rho*F(a[1]+b[1],2)+t*v[1]);c=(z[0],z[1]/rho)
    power=lambda p:(p[0]-c[0])**2+rho*(p[1]-c[1])**2
    R=power(a);assert R>0 and R==power(b) and all(power(q)>R for k,q in enumerate(P) if k not in (i,j))
P=[[-113282224,2000000000],[-604399195,518132519],[-147215600,421865435],[1955653045,606165410],[-272433342,-193925224],[-845566823,158284493],[-80646699,-2000000000],[-1715762869,552216277]]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
G=defaultdict(set);tau={};oldset=set();newset=set()
for ei,fi in combinations(range(28),2):
    e,f=E[ei],E[fi]
    if set(e)&set(f):continue
    a,b=[P[i] for i in e];c,d=[P[i] for i in f];u=sub(b,a);v=sub(d,c);D=cross(u,v)
    if not D:continue
    t=F(cross(sub(c,a),v),D);s=F(cross(sub(c,a),u),D)
    if not (0<t<1 and 0<s<1):continue
    A=t*(1-t)*u[0]**2;B=t*(1-t)*u[1]**2;C=s*(1-s)*v[0]**2;D=s*(1-s)*v[1]**2
    assert (A-C)*(B-D)<0
    z=(C-A)/(B-D);assert z>0
    old,new=(ei,fi) if A<C else (fi,ei)
    oldset.add(old);newset.add(new);G[old].add(new);G[new].add(old);tau[old,new]=z
assert not oldset&newset and len(set(tau.values()))==len(tau)
lo=min(tau.values());hi=max(tau.values())
A,B=matching(G);assert set(A)==oldset or set(B)==oldset
if set(A)!=oldset:A,B=B,A
te={e:min(tau[e,f] for f in G[e]) for e in oldset};tf={f:max(tau[e,f] for e in G[f]) for f in newset}
assert all(te[e]==tau[e,f]==tf[f] for e,f in zip(A,B))
assert all(te[e]<z<tf[f] for (e,f),z in tau.items() if f!=B[A.index(e)])
I={}
for j,e in enumerate(E):
    J=fm(P,*e);assert J is not None
    K=(F(0),te[j]) if j in oldset else (tf[j],None) if j in newset else (F(0),None)
    assert J==K,(e,J,K);I[j]=J
assert min(te.values())==lo and max(tf.values())==hi
events=sorted((te[e],e,f) for e,f in zip(A,B));probe0=events[0][0]/2;probe1=events[-1][0]*2
probes=[probe0]+[(a[0]+b[0])/2 for a,b in zip(events,events[1:])]+[probe1];banks=[]
for x in probes:
    S={j for j,K in I.items() if contains(K,x)};banks.append(S)
    for j in S:physical(P,*E[j],x)
for i,(t,e,f) in enumerate(events):
    assert banks[i]-banks[i+1]=={e} and banks[i+1]-banks[i]=={f}
assert len({len(S) for S in banks})==1
print('actual stock crossing thresholds',len(tau),'distinct',len(set(tau.values())),'old/new',len(oldset),len(newset),'isolated',28-len(oldset)-len(newset),'all 28 exact interval equal PASS')
print('actual literal flip order',[(E[e],E[f]) for t,e,f in events],'probes',len(probes),'each Delaunay edge count',len(banks[0]),'actual strict physical witnesses',sum(map(len,banks)),'PASS')
print('actual exact spread squared',hi/lo,'axis-ratio infimum approx',sqrt(float(hi/lo)),'PASS')
