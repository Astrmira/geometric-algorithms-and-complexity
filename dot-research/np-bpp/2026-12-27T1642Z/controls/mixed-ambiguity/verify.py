"""Independent enumeration of two actual color-count matching carriers, no search/tuning."""
import json
from collections import Counter
def rank(M,p):
    basis={}
    for row in M:
        a=[x%p for x in row]
        for j,b in sorted(basis.items()):
            if a[j]:
                c=a[j];a=[(x-c*y)%p for x,y in zip(a,b)]
        if any(a):
            j=next(i for i,x in enumerate(a) if x)
            c=pow(a[j],-1,p);basis[j]=[(c*x)%p for x in a]
    return len(basis)
def graph(L,type_):
    E=[]
    for i in range(L):
        A=lambda j:3*i+j;B=lambda j:3*i+j;C=lambda j:3*i+j
        if type_==2:
            col=[[-1,0,0],[2,1,1],[1,2,2]]
            for a in range(3):
                for b in range(3):
                    if col[a][b]>=0:E.append((A(a),B(b),C(col[a][b])))
            E.append((A(0),3*((i+1)%L),C(0)))
        else:
            for j in range(3):
                E.extend([(A(j),B(j),C(0)),(A(j),B((j+1)%3),C(1))])
            E.append((A(0),3*((i+1)%L)+2,C(2)))
    return E
def test(L,type_):
    m=3*L; E=graph(L,type_); assert len(E)==len(set(E))
    for k in range(3):
        counts=Counter(e[k] for e in E);assert len(counts)==m and max(counts.values())<=3
        if type_==2:assert min(counts.values())==3
    adj=[[] for _ in range(m)]
    for a,b,c in E:adj[a].append((b,c))
    U=[3*i+j for i in range(L) for j in ([1,2] if type_==2 else [0,1])]
    profiles=set();npm=0
    def recur(a,used,ct):
        nonlocal npm
        if a==m:
            npm+=1;profiles.add(tuple(ct[j] for j in U));return
        for b,c in adj[a]:
            if not used>>b&1:
                ct[c]+=1;recur(a+1,used|1<<b,ct);ct[c]-=1
    recur(0,0,[0]*m)
    target=(1,)*len(U)
    assert target in profiles
    for k in range(len(U)):
        assert min(x[k] for x in profiles)==0 and max(x[k] for x in profiles)==type_
    # First carrier is GF2-low; second GF3-low.
    M=[[x-y for x,y in zip(q,target)] for q in profiles]
    r2,r3=rank(M,2),rank(M,3)
    assert (r2,r3)==((1,L) if type_==2 else (L+1,1))
    assert npm==((4**L+2**L) if type_==2 else (2**L+1))
    return dict(L=L,c=type_,vertices_per_part=m,triples=len(E),perfect_matchings=npm,profiles=len(profiles),ambiguous=len(U),rank2=r2,rank3=r3)
for L in (3,4,5):
    print(json.dumps([test(L,2),test(L,3)]))
