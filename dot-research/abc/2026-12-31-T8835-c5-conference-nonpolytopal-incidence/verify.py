#!/usr/bin/env python3
"""Exact Q(sqrt(3)) and physical sign replay, plus nonpolytopality certificate."""
import itertools as it,json,hashlib,sys,collections
from pathlib import Path
C=it.combinations
H=((0,1,1,1),(-1,0,-1,1),(-1,1,0,-1),(-1,-1,1,0))
A=[];B=[]
for i in range(4):
    for s in (-1,1):
        A.append(tuple(s if i==j else 0 for j in range(4)));B.append(tuple(s*x for x in H[i]))
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
assert all(dot(H[i],H[j])==3*(i==j) for i in range(4) for j in range(4))
inc=[{j+8 for j,b in enumerate(B) if dot(a,b)>=0} for a in A]
assert all(len(S)==5 for S in inc)
rev=[{i for i in range(8) if j+8 in inc[i]} for j in range(8)]
assert all(len(S)==5 for S in rev)
stars=[];facets=[]
for i,j in C(range(8),2):
    if i//2==j//2:continue
    S=tuple(sorted(inc[i]&inc[j]));T=tuple(sorted(rev[i]&rev[j]))
    assert len(S)==len(T)==3
    stars.extend([((i,j),S),((i+8,j+8),T)])
    facets.extend((i,j)+f for f in C(S,2))
assert len(stars)==48 and len(facets)==len(set(facets))==72
ridges=collections.Counter(g for f in facets for g in C(f,3));assert set(ridges.values())=={2}
occ=collections.Counter(tuple(sorted(R+T)) for R,S in stars for T in C(S,2))
assert set(occ)==set(facets) and set(occ.values())=={2}
actual_cross={e for f in facets for e in C(f,2) if e[0]<8<=e[1]}
assert actual_cross=={(i,j) for i,S in enumerate(inc) for j in S}
# Field Q(sqrt(3)), exact integer coefficients after a common sqrt(3) scale.
# Independent recursive Laplace determinant; no floating point.
X=[((1,0),)+tuple((0,x) for x in a) for a in A]+[((1,0),)+tuple((x,0) for x in b) for b in B]
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def neg(a):return (-a[0],-a[1])
def mul(a,b):return (a[0]*b[0]+3*a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def sg(a):
    x,y=a
    if not x:return (y>0)-(y<0)
    if not y:return (x>0)-(x<0)
    if (x>0)==(y>0):return 1 if x>0 else -1
    assert x*x!=3*y*y
    return (1 if x>0 else -1) if x*x>3*y*y else (1 if y>0 else -1)
def df(M):
    if len(M)==1:return M[0][0]
    z=(0,0)
    for j,a in enumerate(M[0]):
        if a==(0,0):continue
        r=mul(a,df([b[:j]+b[j+1:] for b in M[1:]]))
        z=add(z,neg(r) if j&1 else r)
    return z
def ori(I):return df([X[i] for i in I])
checks=equalOne=greater=0
for R,S in stars:
    W=R+S;D=ori(W);assert sg(D)
    for k in range(16):
        if k in W:continue
        for j in range(5):
            V=ori(W[:j]+(k,)+W[j+1:]);assert sg(V)*sg(D)==(-1 if j<2 else 1)
            Q=neg(V) if j<2 else V
            a=sg(add(Q,neg(D)))*sg(D);assert a>=0
            equalOne+=a==0;greater+=a>0;checks+=1
field=dict(stars=len(stars),facets=len(facets),checks=checks,equalOne=equalOne,marginPositive=greater)
# Reconstructed CW cells: 2 tetrahedra for each B label, all distinct.
# This also proves the non-polytopality incidence contradiction directly.
cells=set()
for i in range(4):
    assert rev[2*i]&rev[2*i+1]=={2*i,2*i+1}
    assert inc[2*i]&inc[2*i+1]=={2*i+8,2*i+9}
    for j in (2*i,2*i+1):
        E=rev[j]-{2*i,2*i+1}
        assert len(E)==3
        for a in (2*i,2*i+1):
            t=tuple(sorted(E|{a}));assert t not in cells;cells.add(t)
assert cells=={tuple(2*i+s for i,s in enumerate(w)) for w in it.product((0,1),repeat=4)}
nonpoly=dict(oppositeFacetPairs=4,intersectionVertices=2,commonFacets=2,cwCells=8,cwTetrahedra=len(cells))
def det(A):
    X=[list(r) for r in A];n=len(X);sg=1;last=1
    for j in range(n-1):
        p=next((i for i in range(j,n) if X[i][j]),None)
        if p is None:return 0
        if p!=j:X[p],X[j]=X[j],X[p];sg=-sg
        a=X[j][j]
        for i in range(j+1,n):
            b=X[i][j]
            for k in range(j+1,n):
                q,r=divmod(a*X[i][k]-b*X[j][k],last);assert not r;X[i][k]=q
            X[i][j]=0
        last=a
    return sg*X[-1][-1]
def physical(P):
    # Last homogeneous row is the north stereographic pole. Its addition
    # permits exact classification of ordinary inside-ball triples.
    Y=[(1,*p,sum(x*x for x in p)) for p in P]+[(0,0,0,0,1)]
    D={I:det([Y[i] for i in I]) for I in C(range(17),5)};assert all(D.values())
    def sg(I):return (D[tuple(sorted(I))]>0)^bool(sum(a>b for a,b in C(I,2))%2)
    FF={tuple(f) for f in C(range(16),4) if len({sg(f+(i,)) for i in range(16) if i not in f})==1};assert FF==set(facets)
    checks=0
    for R,S in stars:
        W=R+S;D0=sg(W)
        for k in range(16):
            if k in W:continue
            for j in range(5):assert (sg(W[:j]+(k,)+W[j+1:])==D0)==(j>=2);checks+=1
    def classify(n):
        T={t:True for t in C(range(16),3)}
        for I in C(range(n),6):
            a=tuple(x for j,x in enumerate(I) if ((-1)**j)*D[I[:j]+I[j+1:]]>0);b=tuple(x for x in I if x not in a)
            assert 2<=len(a)<=4
            for S,R in ((a,b),(b,a)):
                if len(S)>3 or 16 in S:continue
                if len(S)==3:T[S]=False
                else:
                    for x in range(16):
                        if x not in I:T[tuple(sorted(S+(x,)))]=False
        safe=[W for W in C(range(16),5) if not any(T[t] for t in C(W,3))]
        return dict(cap3=sum(T.values()),safe5=len(safe),safeExample=list(safe[0]),safePureA=sum(all(x<8 for x in t) for t in safe),safePureB=sum(all(x>=8 for x in t) for t in safe))
    return dict(affine4=sum(16 in I for I in D),lift5=sum(16 not in I for I in D),fullGP=len(D),fullFacets=len(FF),baryChecks=checks,general=classify(16),ordinary=classify(17))
def main():
    path=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json");man=json.loads(path.read_text());raw=(path.parent/man["raw_file"]).read_bytes()
    assert len(raw)==man["raw_bytes"] and hashlib.sha256(raw).hexdigest()==man["raw_sha256"]
    out=dict(field=field,physical=physical(json.loads(raw)["points"]),nonpolytopal=nonpoly)
    rep=(json.dumps(out,separators=(",",":"))+"\n").encode()
    assert len(rep)==man["replay_bytes"] and hashlib.sha256(rep).hexdigest()==man["replay_sha256"]
    print(rep.decode(),end="")
if __name__=="__main__":main()
