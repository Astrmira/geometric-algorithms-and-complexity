#!/usr/bin/env python3
from itertools import combinations,product,permutations
from functools import cmp_to_key
from random import Random
import heapq
rng=Random(20270101)
def area(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def sign(x):return (x>0)-(x<0)
def parity(t):return (-1)**sum(t[i]>t[j] for i in range(len(t)) for j in range(i+1,len(t)))
def mono(v):return sum(a!=b for a,b in zip(v,v[1:]))<=1
def valid(T,n):return all(mono([T[t] for t in combinations(q,3)]) for q in combinations(range(n),4))
def table(P,p):return {(i,j,k):sign(area(P[p[i]],P[p[j]],P[p[k]])) for i,j,k in combinations(range(len(p)),3)}
def view(T,perm):
    s=lambda i,j,k:parity((i,j,k))*T[tuple(sorted((i,j,k)))]
    return {(i,j,k):s(perm[i],perm[j],perm[k]) for i,j,k in combinations(range(len(perm)),3)}
def ranks(T,n):
    U={};C={};u=[0]*n;v=[0]*n;K=1
    for s in range(n):
        A={};B={}
        for j in range(s+1,n):
            for i in range(s,j):
                if i==s:A[i,j]=B[i,j]=1
                else:
                    A[i,j]=max([-n]+[A[h,i]+1 for h in range(s,i) if T[h,i,j]>0])
                    B[i,j]=max([-n]+[B[h,i]+1 for h in range(s,i) if T[h,i,j]<0])
            K=max(K,max(A[i,j] for i in range(s,j))+max(B[i,j] for i in range(s,j)))
    for j in range(n):
        for i in range(j):
            U[i,j]=max([1]+[U[h,i]+1 for h in range(i) if T[h,i,j]>0])
            C[i,j]=max([1]+[C[h,i]+1 for h in range(i) if T[h,i,j]<0])
        if j:u[j]=max(U[i,j] for i in range(j));v[j]=max(C[i,j] for i in range(j))
    return K,max(a+b for a,b in zip(u,v))
for n in range(1,6):
    triples=list(combinations(range(n),3));count=0
    for signs in product((-1,1),repeat=len(triples)):
        T=dict(zip(triples,signs))
        if not valid(T,n):continue
        count+=1;K,_=ranks(T,n)
        found=False
        for perm in permutations(range(n)):
            Q=view(T,perm)
            if not valid(Q,n):continue
            K2,M=ranks(Q,n);assert K2==K
            if M<=K:found=True;break
        assert found
    assert count==[0,1,1,2,8,62][n]
    print("small signotopes",n,count,"all short-rank reorderable")
def ranges(P):
    n=len(P);m=(1<<n)-1;R={0,m}
    for i,j in combinations(range(n),2):
        x=sum(1<<k for k in range(n) if area(P[i],P[j],P[k])>0)
        for c in (0,1<<i,1<<j,(1<<i)|(1<<j)):
            R.add(x|c);R.add(m^(x|c))
    assert len(R)==n*n-n+2
    return R
def graph(P):
    n=len(P);R=ranges(P)
    return R,{s:[i for i in range(n) if not (s>>i&1) and s|1<<i in R] for s in R}
def chain_search(P,K,expected):
    n=len(P);R,adj=graph(P);m=(1<<n)-1
    assert all(area(*T) for T in combinations(P,3))
    t=sorted(range(n),key=lambda i:P[i])
    # lexicographic order is an ordinary projection after tiny shear
    assert valid(table(P,t),n) and ranks(table(P,t),n)[0]==K
    counts=[0]*(n+1);counts[0]=1
    ways={0:1}
    for s in sorted(R,key=int.bit_count):
        if s:ways[s]=sum(ways.get(s^(1<<i),0) for i in range(n) if s>>i&1)
    assert ways[m]==expected
    path=[];U={};C={}
    S=[[[area(P[h],P[i],P[j])>0 for j in range(n)] for i in range(n)] for h in range(n)]
    bad=[0]*(n+1)
    def rec(mask):
        assert mask!=m
        for j in adj[mask]:
            for ii,i in enumerate(path):
                a=b=0
                for h in path[:ii]:
                    if S[h][i][j]:a=max(a,U[h,i])
                    else:b=max(b,C[h,i])
                U[i,j]=a+1;C[i,j]=b+1
            u=max([0]+[U[i,j] for i in path]);v=max([0]+[C[i,j] for i in path])
            if u+v>K:bad[len(path)+1]+=1
            else:
                counts[len(path)+1]+=1
                path.append(j);rec(mask|1<<j);path.pop()
            for i in path:del U[i,j];del C[i,j]
    rec(0)
    assert counts[-1]==0
    print("stock",n,"K",K,"ranges",len(R),"all orders",ways[m],"short-rank successes",counts[-1],flush=True)
    print("surviving prefix counts",*counts)
    print("rejected prefix counts",*bad)
    return adj
P6=((0,-3),(1,3),(2,1),(3,-2),(4,-2),(5,-3))
P16=((69,159),(0,0),(2,2),(46,85),(55,80),(70,51),(70,79),(71,55),(71,133),(77,56),(78,54),(77,68),(78,67),(82,80),(87,77),(160,82))
offset={1:[(42,41)],4:[(-8,9)],6:[(-9,14)],8:[(-1,5)],9:[(-2,3)],12:[(-1,2),(-2,5)],13:[(-1,5),(-2,11)],14:[(-3,11),(-4,15),(-6,24)],15:[(5,-4),(9,-7),(12,-9),(17,-12)]}
P32=[(300*x+u,300*y+v) for i,(x,y) in enumerate(P16) for u,v in [(0,0)]+offset.get(i,[])]
ADJ=[chain_search(P,K,N) for P,K,N in [(P6,4,36),(P16,5,13874),(P32,6,128199096)]]
def all_sweeps(adj,n):
    def rec(s,p):
        if len(p)==n:yield p;return
        for i in adj[s]:yield from rec(s|1<<i,p+(i,))
    return rec(0,())
def pair_clock(P,p):
    n=len(P);E=list(combinations(range(n),2));idx={e:i for i,e in enumerate(E)}
    before=[set() for _ in E];after=[set() for _ in E]
    for i,j,k in combinations(range(n),3):
        packet=[idx[(i,j)],idx[(i,k)],idx[(j,k)]]
        if area(P[p[i]],P[p[j]],P[p[k]])<0:packet.reverse()
        for u,v in zip(packet,packet[1:]):after[u].add(v);before[v].add(u)
    stack=[i for i in range(len(E)) if not before[i]];heapq.heapify(stack);L=[]
    while stack:
        u=heapq.heappop(stack);L.append(E[u])
        for v in after[u]:
            before[v].remove(u)
            if not before[v]:heapq.heappush(stack,v)
    assert len(L)==len(E)
    F=[(p[i],p[j]) for i,j in L]
    return F+[(j,i) for i,j in F]
def actual_clock(P):
    n=len(P)
    V={(i,j):(P[j][0]-P[i][0],P[j][1]-P[i][1]) for i in range(n) for j in range(n) if i!=j}
    def half(v):x,y=v;return int(y<0 or y==0 and x<0)
    def cmp(e,f):
        a,b=V[e],V[f]
        if half(a)!=half(b):return half(a)-half(b)
        d=a[0]*b[1]-a[1]*b[0]
        if d:return -sign(d)
        return sign(tuple(sorted(e))>tuple(sorted(f)))-sign(tuple(sorted(e))<tuple(sorted(f)))
    return sorted(V,key=cmp_to_key(cmp))
def winding(phase,W):
    E=list(zip(W,W[1:]+W[:1]));return sum(phase[b]<phase[a] for a,b in zip(E,E[1:]+E[:1]))
clock_count=local_count=walk_count=gauge_triangles=0
for P,adj,limit in zip((P6,P16,P32),ADJ,(36,128,24)):
    n=len(P);act=actual_clock(P);theta={e:i for i,e in enumerate(act)}
    H=len(act)//2
    assert all(act[(i+H)%(2*H)]==(e[1],e[0]) for i,e in enumerate(act))
    if n==6:
        walk=[1,2,4,5,4,3,0,3,2]
        assert winding(theta,walk)==2
    for p in list(__import__('itertools').islice(all_sweeps(adj,n),limit)):
        assert valid(table(P,p),n)
        L=pair_clock(P,p);tau={e:i for i,e in enumerate(L)}
        assert all(L[(i+H)%(2*H)]==(e[1],e[0]) for i,e in enumerate(L))
        h={}
        for x in range(n):
            a=[e for e in act if x in e];b=[e for e in L if x in e]
            z=b.index(a[0]);assert a==b[z:]+b[:z]
            e0=a[0]
            # Both phases have denominator 2H. Local lift differences in units 1/(2H).
            for e in a:
                h[x,e]=tau[e]-theta[e]+2*H*(int(tau[e]<tau[e0])-int(theta[e]<theta[e0]))
            assert all(h[x,e]==h[x,(e[1],e[0])] for e in a)
            local_count+=1
        w={(i,j):h[i,(i,j)]-h[j,(i,j)] for i in range(n) for j in range(n) if i!=j}
        assert all(w[i,j]==-w[j,i] and w[i,j]%(2*H)==0 for i,j in w)
        for i,j,k in combinations(range(n),3):
            assert w[i,j]+w[j,k]+w[k,i]==0
            gauge_triangles+=1
        if n==6:
            assert winding(tau,[1,2,4,5,4,3,0,3,2])==2
        for _ in range(20):
            W=[rng.randrange(n)]
            for _ in range(rng.randrange(2,30)):
                W.append(rng.choice([i for i in range(n) if i!=W[-1]]))
            if W[-1]==W[0]:W.pop()
            assert len(W)>=2 and winding(theta,W)==winding(tau,W)
            walk_count+=1
        clock_count+=1
Q=[(i,i*i) for i in range(6)];p=(0,5,4,1,2,3)
assert valid(table(Q,p),6)
R=ranges(Q);s=0
for i in p:s|=1<<i;assert s in R
def line(i,j):
    a,b=Q[i],Q[j];return a[1]-b[1],b[0]-a[0],a[0]*b[1]-a[1]*b[0]
assert tuple(a+5*b+10*c for a,b,c in zip(line(0,5),line(4,1),line(2,3)))==(0,0,0)
print("admissible clocks",clock_count,"local cyclic orders",local_count,"gauge triangles",gauge_triangles,"winding walks",walk_count)
print("strict sweep vs projective three-line dependence MATCH")
print("ES separating sweep obstruction MATCH")
