from fractions import Fraction as F
from random import Random
from itertools import combinations
from math import log2
R=Random(249055)
counts=[0]*4
def stab(I,L):
    return {x:{i for i in L if I[i][0]<=x<=I[i][1]} for x in range(19)}
def bands(I,L,h0):
    A=stab(I,L)
    h=h0; seen=[set() for _ in range(3)];j=0; cost=0; S=set()
    while h<=len(L):
        own=set()
        fresh=set()
        for x,P in A.items():
            if h<=len(P)<2*h and not P&own:
                assert not P&fresh and len(P-seen[j%3])>=h/2
                fresh |= P; own.add(max(P,key=lambda i:I[i][1]));counts[0]+=1
        seen[j%3]|=fresh; S|=own;cost+=h*len(own)
        j+=1;h*=2
    assert cost<=6*len(L) and all(P&S or len(P)<h0 for P in A.values())
    return S
def prefix(I,L,h):
    S=set();seen=set()
    for j in range(1,len(L)+1):
        for P in stab(I,L[:j]).values():
            if len(P)>=h and not S&P:
                assert not seen&P;seen|=P
                S|={min(P,key=lambda i:I[i][0]),max(P,key=lambda i:I[i][1])};counts[1]+=1
    assert h*len(S)<=2*len(L)
    return S
for n in (8,16,36,80,256):
    for _ in range(4):
        I=[sorted([R.randrange(0,19,2),R.randrange(0,19,2)]) for _ in range(n)]
        c=[[] for i in I]; paths=[[0]]
        for i in range(1,n):
            p=R.randrange(i); c[p].append(i); paths.append(paths[p]+[i])
        mass=[1]*n;heavy=[-1]*n
        for i in reversed(range(n)):
            mass[i]+=sum(mass[a] for a in c[i])
            if c[i]:heavy[i]=max(c[i],key=mass.__getitem__)
        B=3; D=n.bit_length();E=1
        while B**E<=n:E+=1
        for k in [2**j for j in range(D)]:
            S=set()
            for i in set(range(n))-set(heavy):
                L=[];u=i;nm=0
                while u!=-1:
                    L.append(u)
                    for z in c[u]:
                        if z!=heavy[u] and B*mass[z]>=mass[i]:
                            S|=bands(I,L,F(k,2*D));nm+=1
                    u=heavy[u]
                assert nm<=B
                S|=prefix(I,L,F(k,2*E))
            for L in paths:
                for P in stab(I,L).values():
                    assert S&P or len(P)<k;counts[2]+=1
def records(A,order):
    S={-1,n}; start={(-1,n):0}; out=set()
    for t,i in enumerate(order,1):
        if i not in A:continue
        a=max(j for j in S if j<i); b=min(j for j in S if j>i)
        if i not in S:
            S.add(i);out.add((a,b,start.pop((a,b)),t-1));start[a,i]=start[i,b]=t
        else:
            S.remove(i)
            for l,r in [(a,i),(i,b)]:out.add((l,r,start.pop((l,r)),t-1))
            start[a,b]=t
    out|={(a,b,s,len(order)) for (a,b),s in start.items()}
    assert len(out)<=1+3*len(A)
    return out
for n in (4,7,9):
    U=set(range(n))
    for _ in range(3):
        order=list(range(n))*2;R.shuffle(order)
        life=[(order.index(i)+1,2*n-1-order[::-1].index(i)) for i in U]
        samples={frozenset(i for i in U if m>>i&1) for m in range(2**n)}
        traces={A:records(A,order) for A in samples}
        allrec=set.union(*traces.values())
        for rec in allrec:
            a,b,s,e=rec; C={i for i,(l,r) in enumerate(life) if a<i<b and r>=s and l<=e}
            support={a,b}&U
            if s:support.add(order[s-1])
            if e<2*n:support.add(order[e])
            assert not support&C and len(support)<=4
            for A,T in traces.items():
                assert (rec in T)==(support<=A and not C&A);counts[3]+=1
        for A,T in traces.items():
            for t in range(2*n+1):
                active={i for i,(l,r) in enumerate(life) if l<=t<=r}
                for a,b in combinations(range(n+1),2):
                    X=active&set(range(a,b))
                    assert A&X or any(s<=t<=e and l<a and b<=r for l,r,s,e in T)
print('band witnesses, prefix charges, path tests, gap identities:', *counts)
