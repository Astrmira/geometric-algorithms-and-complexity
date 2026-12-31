from fractions import Fraction as F
from math import comb
# Monomial exponent ledger (n power, log n power).
def mul(a,b):return (a[0]+b[0],a[1]+b[1])
def pw(a,k):return (a[0]*k,a[1]*k)
n=(F(1),F(0));L=(F(0),F(1))
h=(F(-6,5),F(1,5));M=pw(h,-1)
p=pw(mul(n,h),3)
assert p==pw(mul(L,pw(M,-1)),F(1,2))
assert mul(M,pw(p,2))==L
assert mul(M,p)==pw(mul(M,L),F(1,2))
assert mul(pw(M,F(1,3)),p)==mul(pw(M,F(-1,6)),pw(L,F(1,2)))
assert mul(pw(M,F(-1,3)),mul(M,p))==mul(pw(M,F(1,6)),pw(L,F(1,2)))
assert mul(p,pw(mul(M,L),F(1,2)))==L
assert mul(mul(M,L),pw(L,-1))==M
# Exact discrete second-derivative graph test F=q-p^2 with one
# uniformly strong derivative and stationarity at p=0. Shift whole q-grid.
graphs=0;edges=0;tails=0;maxs=0
for m in [100,212,509,1024,2500,4096]:
    for C in [1,2,3,5]:
        for shift in [0,F(1,3),F(2,3)]:
            # q_j=(j+shift)/m, p_i=i/m
            bins={}
            for i in range(-m,m+1):
                floor=(i*i)//m
                cand=[]
                for j in range(max(0,floor-C-2),min(m,floor+C+2)+1):
                    if abs(F(j)+shift-F(i*i,m))<=C:
                        cand.append(j)
                        bins[j]=bins.get(j,0)+1
                assert len(cand)<=2*C+2
                edges+=len(cand)
            deg=list(bins.values())
            assert sum(deg)<=(2*m+1)*(2*C+2)
            assert max(deg)**2<=100*C*m
            for d in range(1,max(deg)+1):
                N=sum(x>=d for x in deg)
                assert N*d*d<=200*C*C*m
                tails+=1
            maxs+=max(deg);graphs+=1
# Exact binomial-tail comparison for high-degree pool.  No asymptotic
# simulation: finite probability identity versus factorial union bound.
K=0
for m in range(3,41):
    for p in [F(1,100),F(1,200),F(1,500),F(1,1000)]:
        for ell in range(1,min(8,m+1)):
            tail=sum((comb(m,j)*p**j*(1-p)**(m-j) for j in range(ell,m+1)),F(0))
            assert tail<=comb(m,ell)*p**ell
            K+=1
# Conditional two-stage count finite exactly on small graph, verify
# active edges bounded by max low degree times active neighbor count.
from itertools import product
rng=__import__('random').Random(102)
J=0
for _ in range(70):
    nh=4;nl=5
    E=[(i,j) for i in range(nh) for j in range(nl) if rng.randrange(3)==0]
    D=max((sum(b==j for a,b in E) for j in range(nl)),default=0)
    p=F(1,5)
    ES=F(0);EE=F(0)
    for H in product([0,1],repeat=nh):
        PH=p**sum(H)*(1-p)**(nh-sum(H))
        S=sum(H[i] for i,j in E)
        adj={j for i,j in E if H[i]}
        assert len(adj)<=S
        ES+=PH*S
        for B in product([0,1],repeat=nl):
            PB=p**sum(B)*(1-p)**(nl-sum(B))
            A=sum(H[i]*B[j] for i,j in E)
            assert A<=D*sum(B[j] for j in adj)
            EE+=PH*PB*A;J+=1
    assert ES==len(E)*p and EE==len(E)*p*p
print("MATCH",graphs,edges,tails,maxs,K,J)
