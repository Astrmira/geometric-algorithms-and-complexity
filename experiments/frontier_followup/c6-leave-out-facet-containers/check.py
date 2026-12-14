"""No dependencies. Exact finite controls, not the asymptotic proof."""
from fractions import Fraction as F
from itertools import combinations
from math import comb
def solve(rows):
    A=[list(r) for r in rows]
    for j in range(len(A)):
        i=next(i for i in range(j,len(A)) if A[i][j])
        A[i],A[j]=A[j],A[i]
        A[j]=[v/A[j][j] for v in A[j]]
        for i in range(len(A)):
            if i!=j:
                m=A[i][j];A[i]=[x-m*y for x,y in zip(A[i],A[j])]
    return [r[-1] for r in A]
def pt(z,r):
    x=F(z*z);Y=2*x+1+r+F(z,1000)
    P=[Y,x/10**8,x*x/10**8,x*Y/10**8]
    h=sum(a*a for a in P)
    X=[2*a/(1+h) for a in P]+[(h-1)/(h+1)]
    assert sum(a*a for a in X)==1
    return [F(1),*P,h]
rows=[pt(z,0) for z in range(1,9)]+[pt(z,r) for z in range(1,9) for r in (-1,1)]
faces=[]
for S in combinations(range(8),5):
    w=solve([rows[i] for i in S])
    vals=[r[-1]-sum(x*y for x,y in zip(w,r)) for r in rows]
    assert all(vals[i]==0 for i in S) and min(vals[8:])>F(1,2)
    assert sum(v==0 for v in vals)==5
    if min(vals)>=0:faces.append(S)
assert 0<len(faces)<comb(8,5)
print('8 incident + 16 exterior: 56 supports strict off graph; genuine empty simplex facets',len(faces))
# Exhaustive deletion identity in a line grid of 12 sites, using rank-3 toy triples.
grid=[(x,y) for x in range(3) for y in range(4)]
edges=[]
for s in (-1,0,1):
    for b in range(-2,6):
        E=sum(1<<i for i,(x,y) in enumerate(grid) if y==s*x+b)
        if E.bit_count()==3:edges.append(E)
def good(S):
    return all(sum(bool((e&~(1<<i))&S) for e in edges if e>>i&1)<=2 for i in range(12))
N=1<<12
G=[good(i) for i in range(N)]
k=4
def weight(R):return 4**(12-R.bit_count()) # p=1/5; numerator over 5^12
left=right=0
for S in range(N):
    if G[S]:
        for I in combinations([i for i in range(12) if S>>i&1],k):
            bits=sum(1<<i for i in I)
            if not any(e&bits==e for e in edges):
                assert G[S^bits]
                left+=weight(S)
for R in range(N):
    if G[R]:
        for I in combinations([i for i in range(12) if not R>>i&1],k):
            bits=sum(1<<i for i in I)
            if G[R|bits] and not any((e&R)==0 and e&bits==e for e in edges):
                right+=weight(R)
assert left*4**k==right and left>0
print('red deletion identity on 4096 subsets:',left,'*',4**k,'=',right)
for d,m,b in [(5,1,2),(8,1,3),(13,2,2),(65,2,4),(256,3,3)]:
    assert d>=(2*b-1)**m+b**m
    s=b**m-1
    D=F(d-1+F((s+1)*m*(b-1),2),s)
    assert D>=m*(b-1)
    print('box d,m,b,D',d,m,b,D)
