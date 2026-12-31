
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
from collections import Counter
import json,sys
def det(M):
    a=[list(row) for row in M]; n=len(a); s=1; q=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if a[j][i]),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];s=-s
        p=a[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                t=a[j][k]*p-a[j][i]*a[i][k]
                assert t%q==0
                a[j][k]=t//q
            a[j][i]=0
        q=p
    return s*a[-1][-1]
def sign(x):return (x>0)-(x<0)
def solve(P):
    n=len(P);P=[[F(x) for x in p] for p in P]; C=[tuple([F(1)]+p+[sum(x*x for x in p)]) for p in P]
    Y=[]
    for c in C:
        den=lcm(*[x.denominator for x in c]);Y.append([int(x*den) for x in c])
    D={J:sign(det([Y[i] for i in J])) for J in combinations(range(n),5)}
    assert set(D.values())=={-1,1}
    U=set(combinations(range(n),3)); R2=[]
    for J in combinations(range(n),6):
        A=tuple(j for i,j in enumerate(J) if (-1)**i*D[J[:i]+J[i+1:]]>0);B=tuple(j for j in J if j not in A)
        assert min(len(A),len(B))>=2
        if len(A)==3: U.discard(A);U.discard(B)
        else:R2.append((A,B) if len(A)==2 else (B,A))
    pair_depth=Counter(p for p,q in R2)
    dist=Counter(sum(bool(pair_depth[E]) for E in combinations(A,2)) for A in U)
    graphs=[]; deg=Counter()
    for A in U:deg.update(combinations(A,2))
    for u,v in combinations(range(n),2):
        V=[i for i in range(n) if i!=u and i!=v]
        E=[(a,b) for a,b in combinations(V,2) if tuple(sorted((a,b,u))) in U and tuple(sorted((a,b,v))) in U]
        graphs.append([u,v,E])
    assert sum(len(E) for u,v,E in graphs)==sum(d*(d-1)//2 for d in deg.values())
    return dict(U=len(U),degreeDist=sorted(Counter(deg.values()).items()),missingPairDist=sorted(dist.items()),graphs=graphs,graphEdges=sorted(Counter(len(E) for _,_,E in graphs).items()),dual=sum(len(E) for _,_,E in graphs))

B=json.load(sys.stdin)
P=[[F(x,10**6) for x in p] for p in B['P']]
d=list(map(F,["-356375/1000000","-879339/1000000","-315847/1000000"]))
e=list(map(F,["-243/1000","-61/1000","260/1000"]))
f=list(map(F,["1/10","-2/10","3/10"]))
g=list(map(F,["2/10","1/10","4/10"]))
base=solve(P)
assert next(E for u,v,E in base['graphs'] if (u,v)==tuple(B['uv']))==[tuple(x) for x in B['E']]
Y0=[]
for a in P:
 row=[F(1)]+a
 den=lcm(*[x.denominator for x in row]);Y0.append([int(x*den) for x in row])
assert all(det([Y0[i] for i in I]) for I in combinations(range(len(P)),4))
R=[]
for s in [1,2,3,4,5,8,12,16]:
    ep=F(1,100000*(s+1))
    t=[P[0][j]+sum((ep*i)**k*z[j] for k,z in enumerate([d,e,f,g],1)) for i in range(1,s+1) for j in range(3)]
    C=[t[i:i+3] for i in range(0,len(t),3)]
    # retain labels 1..8, first clone=0, extra clones labels9..
    Q=[C[0]]+P[1:]+C[1:]
    n=len(Q)
    Y=[]
    for a in Q:
        row=[F(1)]+a+[sum(x*x for x in a)]
        den=lcm(*[x.denominator for x in row]);Y.append([int(x*den) for x in row])
    assert all(det([Y[i][:4] for i in I]) for I in combinations(range(n),4))
    D={I:sign(det([Y[i] for i in I])) for I in combinations(range(n),5)}
    assert all(D.values())
    U=set(combinations(range(n),3))
    hist=Counter()
    for I in combinations(range(n),6):
        A=tuple(j for i,j in enumerate(I) if (-1)**i*D[I[:i]+I[i+1:]]>0)
        T=tuple(j for j in I if j not in A);hist[min(len(A),len(T))]+=1
        if len(A)==3:U.discard(A);U.discard(T)
    u,v=B['uv'];V=set(range(n))-{u,v};H=set(B['hubs'])
    common={(a,b) for a,b in combinations(sorted(V),2) if tuple(sorted((a,b,u))) in U and tuple(sorted((a,b,v))) in U}
    ring=[3,2,6,5]+list(range(9,n))[::-1]+[0]
    # correct ancestral ring includes 0 connections to3 and5, insert extra clones between5 and0
    target={tuple(sorted((a,b))) for a,b in zip(ring,ring[1:]+ring[:1])}|{tuple(sorted((a,b))) for a in H for b in V if a!=b}
    assert common==target,(s,sorted(common-target),sorted(target-common))
    R.append(dict(s=s,n=n,epsilon=str(ep),U=len(U),Radon=sorted(hist.items()),commonEdges=len(common),det4=sum(1 for _ in combinations(range(n),4)),det5=len(D),det6=sum(hist.values()),ring=ring,P=[[str(x) for x in a] for a in Q]))
    print('PASS',s,n,len(common),len(U),flush=True,file=sys.stderr)
print(json.dumps(R,sort_keys=True,separators=(',',':')))
