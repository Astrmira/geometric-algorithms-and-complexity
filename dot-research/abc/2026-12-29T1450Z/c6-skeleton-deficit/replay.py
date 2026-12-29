#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
from math import lcm
import random,json
rng=random.Random(90473)
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sc(a,c):return tuple(c*x for x in a)
def det(A):
 A=[list(x) for x in A];n=len(A);sign=1;den=1
 for k in range(n-1):
    j=next((j for j in range(k,n) if A[j][k]),None)
    if j is None:return 0
    if j!=k:A[k],A[j]=A[j],A[k];sign=-sign
    p=A[k][k]
    for i in range(k+1,n):
        for j in range(k+1,n):
            x=p*A[i][j]-A[i][k]*A[k][j]
            assert x%den==0
            A[i][j]=x//den
        A[i][k]=0
    den=p
 return sign*A[-1][-1]
def introw(r):
    den=lcm(*[x.denominator for x in r])
    return [int(x*den) for x in r]
def rank(A):
 A=[list(x) for x in A];k=0
 for i in range(len(A[0])):
    j=next((j for j in range(k,len(A)) if A[j][i]),None)
    if j is None:continue
    A[k],A[j]=A[j],A[k];p=A[k][i];A[k]=[x/p for x in A[k]]
    for j in range(k+1,len(A)):
        if A[j][i]:
            u=A[j][i];A[j]=[a-u*b for a,b in zip(A[j],A[k])]
    k+=1
    if k==len(A):break
 return k

def rankint(A):
 return rank([list(map(F,row)) for row in A])
def faces(P):
 n=len(P);R=[tuple(p)+(1,) for p in P];U=frozenset(range(n));facets=set()
 for ids in combinations(range(n),4):
    c=tuple((-1)**k*det([[R[j][l] for l in range(5) if l!=k] for j in ids]) for k in range(5))
    if not any(c):continue
    D=[dot(c,r) for r in R]
    assert all(D[j]==0 for j in ids)
    C['quadruple_hyperplane_tests']+=1
    if min(D)>=0 or max(D)<=0:
        Fset=frozenset(j for j,d in enumerate(D) if d==0)
        assert 4<=len(Fset)<n
        facets.add(Fset)
 # Compute all nonempty face sets by iterative intersections with all facets.
 allfaces={U};layer=[U]
 while layer:
    nextlayer=[]
    for A in layer:
        for B in facets:
            S=A&B
            if S and S not in allfaces:
                allfaces.add(S);nextlayer.append(S)
    layer=nextlayer
 f={d:set() for d in range(5)}
 for S in allfaces:
    d=rankint([R[j] for j in S])-1
    assert d in f;f[d].add(S)
 assert f[3]==facets and f[4]=={U} and len(f[0])==n
 assert all(len(e)==2 for e in f[1])
 assert n-len(f[1])+len(f[2])-len(f[3])==0
 return f

def ctrl(name,P):
 f=faces(P);n=len(P);e=len(f[1]);fac=f[3];ridge=f[2];M=n*(n-1)//2-e
 p=[frozenset(i) for i in combinations(range(n),2)]
 N0=sum(not any(x<=Fset for Fset in fac) for x in p)
 assert all(sum(G<=Fset for Fset in fac)==2 for G in ridge)
 nonedges=[x for x in p if x not in f[1]]
 totalDelta2=0;hs={};D2=0
 for Fset in fac:
    k=len(Fset);ridges=[G for G in ridge if G<=Fset];h=len(ridges);hs[Fset]=h
    ef=sum(E<=Fset for E in f[1]);B=I=0
    for x in nonedges:
        if not x<=Fset:continue
        nface=sum(x<=G for G in ridges)
        assert nface in (0,1)
        if nface:B+=1
        else:I+=1
    assert I+B==k*(k-1)//2-ef
    assert B==sum(len(G)*(len(G)-3)//2 for G in ridges)
    assert ef==k+h-2
    dd=sum((k-len(G))*(len(G)-3) for G in ridges)
    assert 4*I+2*B==(k-4)*(h-2)+dd
    totalDelta2+=2*I+B;D2+=dd
    C['local_facet_checks']+=1;C['ridge_incidence_checks']+=h
 assert 2*(M-N0)==totalDelta2
 assert 2*(e-n)==sum(h-2 for h in hs.values())
 for K in range(4,min(map(len,fac))+1):
    X=2*(n*(n-1)+(K-4)*n-(K-2)*e)
    S=sum((len(Fset)-K)*(h-2) for Fset,h in hs.items())
    assert X==4*N0+S+D2
    eq=(X==0)
    assert eq==(N0==0 and all(len(Fset)==K for Fset in fac) and all(len(G)==3 for G in ridge))
    if eq:assert len(fac)*(K-2)*(K-3)==n*(n-3)
    C['global_identities']+=1
 C['polytopes']+=1;C['all_faces']+=sum(map(len,f.values()));C['nonedge_pairs']+=len(nonedges)
 return {'name':name,'n':n,'e':e,'facets':len(fac),'min_facet':min(map(len,fac)),'max_facet':max(map(len,fac)),'N0':N0}
T=[(0,0),(3,0),(0,4)];S=[(-1,-1),(1,-1),(1,1),(-1,1)]
P5=[(0,0),(4,0),(5,3),(2,5),(-1,3)]
octa=[tuple(i if j==k else 0 for j in range(3)) for k in range(3) for i in [-1,1]]
cell24=[tuple(s if j==i else t if j==k else 0 for j in range(4)) for i,k in combinations(range(4),2) for s,t in product([-1,1],repeat=2)]
clouds=[
 ('simplex',[(0,0,0,0)]+[tuple(int(i==j) for i in range(4)) for j in range(4)]),
 ('crosspolytope',[tuple(i if j==k else 0 for j in range(4)) for k in range(4) for i in [-1,1]]),
 ('momentcurve_9',[(t,t*t,t**3,t**4) for t in range(9)]),
 ('tesseract',list(product([-1,1],repeat=4))),
 ('cell24',cell24),
 ('triangleXtriangle',[a+b for a,b in product(T,T)]),
 ('triangleXsquare',[a+b for a,b in product(T,S)]),
 ('pentagonXtriangle',[a+b for a,b in product(P5,T)]),
 ('octahedron_prism',[a+(b,) for a,b in product(octa,[-1,1])]),
 ('hypersimplex_5_2',[tuple(int(j in I) for j in range(4)) for I in combinations(range(5),2)]),
]
# Independently generated inscribed rational integer clouds: all on the same sphere.
rng=random.Random(69172)
for n in [10,12,14]:
    P=rng.sample(cell24,n)
    if rankint([p+(1,) for p in P])==5:clouds.append(('sphere_subsample_'+str(n),P))
out=[ctrl(name,P) for name,P in clouds]
print(json.dumps({'counts':C,'cases':out},indent=2))
