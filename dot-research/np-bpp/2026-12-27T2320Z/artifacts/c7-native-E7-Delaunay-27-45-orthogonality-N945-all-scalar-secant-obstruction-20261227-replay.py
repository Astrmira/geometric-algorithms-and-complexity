#!/usr/bin/env python3
"""Fixed exact E7/Delaunay verification only; Python 3.10+, sympy."""
import json,pathlib,itertools,collections
import sympy as S
from sympy.matrices.normalforms import hermite_normal_form as hnf
D=json.loads(pathlib.Path(__file__).with_name("c7-native-E7-Delaunay-27-45-orthogonality-N945-all-scalar-secant-obstruction-20261227-data.json").read_text())
B=S.Matrix.hstack(*map(S.Matrix,D["lattice_basis_columns_double"]))
P1=S.Matrix(D["p1"]); vs=list(map(S.Matrix,D["base"]["vertices_double"]))
V=list(map(S.Matrix,D["dictionary_double"]))
def dot4(u,v):return sum(u[i]*v[i] for i in range(6))+2*u[6]*v[6]
assert abs(B.det())==128
coords=S.Matrix.hstack(*[B.inv()*p for p in vs]).T
c=B.inv()*P1
assert all(x.q==1 for x in coords) and all(x.q==1 for x in c)
assert list(c)==[-4,2,2,2,2,3,1]
assert coords.rank()==7
assert dot4(P1,P1)==24 and all(dot4(p,p)==8 and dot4(p,P1)==8 for p in vs)
tri=[r for r in itertools.combinations(range(27),3) if vs[r[0]]+vs[r[1]]+vs[r[2]]==P1]
assert [list(r) for r in tri]==D["base"]["triples"] and len(tri)==45
deg=collections.Counter(i for r in tri for i in r)
assert len(deg)==27 and set(deg.values())=={5}
orth={(i,j)for i,j in itertools.combinations(range(27),2)if dot4(vs[i],vs[j])==0}
assert orth=={e for r in tri for e in itertools.combinations(r,2)} and len(orth)==135
# Independent fixed finite compatible-set maximum, no tuning.
adj=[sum(1<<j for j in range(27)if j!=i and dot4(vs[i],vs[j])!=0)for i in range(27)]
best=0
def clique(cands,k):
    global best
    if k+cands.bit_count()<=best:return
    best=max(best,k)
    while cands:
        if k+cands.bit_count()<=best:return
        p=cands&(-cands); cands^=p
        clique(cands&adj[p.bit_length()-1],k+1)
clique((1<<27)-1,0)
assert best==6
# Integer evaluation chart ell(p1)=1, ell0(x)=x2-x7.
l0=S.Matrix([(B[1,j]-B[6,j])/2 for j in range(7)])
assert all(x.q==1 for x in l0) and (c.T*l0)[0]==1
i=next(j for j,x in enumerate(c)if abs(x)==1)
free=[j for j in range(7)if j!=i]
H=S.Matrix.hstack(*[S.Matrix([int(k==j)if k!=i else -c[j]/c[i]for k in range(7)])for j in free])
assert c.T*H==S.zeros(1,6)
P=coords*H; a=coords*l0
hist=collections.Counter()
for k in (1,2,3):
    for I in itertools.combinations(range(27),k):
        W=hnf(P[list(I),:]); off=a[list(I),:]
        good=[u for u in itertools.product((0,1),repeat=k)if hnf(W.row_join(S.Matrix(u)-off))==W]
        assert good
        dif=S.Matrix.hstack(*[S.Matrix(u)-S.Matrix(good[0])for u in good])
        assert hnf(dif)==W
        hist[(k,W.cols,len(good))]+=1
assert [list(k)+[v]for k,v in sorted(hist.items())]==D["base"]["expected_hist"]
print("base 27 points 45 contexts degree5 maximum compatible",best,"local lattice hull histogram",sorted(hist.items()))
# Full explicit Delaunay dictionary: 56 vertices (base, complements, 0, anchor).
assert len(V)==56 and len({tuple(p)for p in V})==56
for p in V:
    assert all(a.q==1 for a in B.inv()*p)
    assert dot4(p,p)==dot4(p,P1)
# Verify complete dictionary via all E8 roots of norm2 whose last-pair sum1.
# Scale all eight coords by2. Integer roots have two entries +-2,
# half roots have eight +-1 with signed sum divisible by4.
roots=[]
for i,j in itertools.combinations(range(8),2):
    for a,b in itertools.product((-2,2),repeat=2):
        r=[0]*8;r[i]=a;r[j]=b
        if r[6]+r[7]==2:roots.append(r)
for r in itertools.product((-1,1),repeat=8):
    if sum(r)%4==0 and r[6]+r[7]==2:roots.append(list(r))
# q = E8 root - (e1+e7), in doubled 7-dimensional coordinates.
sphere={tuple([r[0]-2]+r[1:6]+[r[6]-2])for r in roots}
assert len(roots)==56 and sphere=={tuple(p)for p in V}
R=D["physical"]["rows"]; I=D["physical"]["vector_labels"]; n=len(I)
assert n==len(R)==945
assert all(len(set(r))==3 for r in R)and len({tuple(sorted(r))for r in R})==945
de=collections.Counter(i for r in R for i in r)
assert len(de)==945 and set(de.values())=={3}
reach={0}
while True:
    z=reach|{v for r in R if set(r)&reach for v in r}
    if z==reach:break
    reach=z
assert len(reach)==945
ell0=[(V[j][1]-V[j][6])/2 for j in range(56)]
assert all(x.q==1 for x in ell0)
for r in R:
    assert sum((V[I[j]]for j in r),S.zeros(7,1))==P1
    assert sum(ell0[I[j]]for j in r)==1
assert sum((V[j]for j in I),S.zeros(7,1))==(n//3)*P1
print("56 Delaunay dictionary complete; physical",n,"rows proper distinct connected cubic; integer particular exact and pseudo row-vector sums exact")
print("PASS")
