#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
import random,json
R=random.Random(603312)
def det(A):
    A=[[F(x) for x in a] for a in A]; n=len(A); d=F(1)
    for i in range(n):
        k=next((j for j in range(i,n) if A[j][i]),None)
        if k is None:return F(0)
        if k!=i:A[k],A[i]=A[i],A[k];d=-d
        a=A[i][i];d*=a
        for j in range(i+1,n):
            if A[j][i]:
                x=A[j][i]/a
                for k in range(i+1,n): A[j][k]-=x*A[i][k]
    return d
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def row(x):
    s=norm(x)
    return tuple(2*j for j in x)+(s-1,s+1)
def solve(A,b):
    A=[[F(x) for x in a]+[F(y)] for a,y in zip(A,b)]; n=len(A)
    for i in range(n):
        k=next((j for j in range(i,n) if A[j][i]),None)
        if k is None:return None
        A[k],A[i]=A[i],A[k]
        a=A[i][i];A[i]=[x/a for x in A[i]]
        for j in range(n):
            if j!=i and A[j][i]:
                a=A[j][i];A[j]=[x-a*y for x,y in zip(A[j],A[i])]
    return tuple(a[-1] for a in A)
out=dict(banks=0,physical_sites=0,rays=0,literal_four_rows=0,literal_support_signs=0,facets=0,interior=0,exterior=0,plane=0,nonsimplex=0,negative_power=0,zero_power=0,origin_contacts=0,simultaneous_breakpoints=0,snapshot_banks=0,snapshot_linear_solves=0,snapshot_halfspace_signs=0,snapshot_vertices=0,charged_faces=0,endpoint_checks=0)
def actual_facets(rows):
    n=len(rows); d={}
    for ids in combinations(range(n),4):
        out["literal_four_rows"]+=1
        sub=[rows[i] for i in ids]
        v=tuple((-1)**k*det([[a[j] for j in range(5) if j!=k] for a in sub]) for k in range(5))
        if not any(v): continue
        signs=[dot(v,a) for a in rows];out["literal_support_signs"]+=len(rows)
        if not any(signs):continue
        if min(signs)<0 and max(signs)>0:continue
        if max(signs)<=0:v=tuple(-x for x in v);signs=[-x for x in signs]
        ids=tuple(i for i,s in enumerate(signs) if not s)
        h=next(abs(x) for x in v if x)
        v=tuple(x/h for x in v)
        if ids in d: assert d[ids]==v
        d[ids]=v
    return d
def snapshot_vertices(X,ids):
    vv={}
    for T in combinations(ids,4):
        out["snapshot_linear_solves"]+=1
        c=solve([tuple(2*y for y in X[i])+(-1,) for i in T],[norm(X[i]) for i in T])
        if c is None:continue
        powers=[norm(X[i])-2*dot(X[i],c[:3])+c[3] for i in ids]
        out["snapshot_halfspace_signs"]+=len(ids)
        if min(powers)>=0:
            vv[c]=tuple(i for i,s in zip(ids,powers) if s==0)
    return vv
def bank(dirs,ts,origin,pole):
    X=[]; L={}; U={}; endpoints=set()
    for u,t in zip(dirs,ts):
        a=norm(u); t=sorted(map(F,t)); start=len(X)
        for k,v in enumerate(t):
            i=len(X);X.append(tuple(v*y for y in u))
            L[i]=a*t[k-1]*v if k else F(0)
            U[i]=a*t[k+1]*v if k+1<len(t) else None
        endpoints.update([start,len(X)-1])
    O=None
    if origin:O=len(X);X.append((F(0),F(0),F(0)));L[O]=F(0);U[O]=None;endpoints.add(O)
    n=len(X);q=len(dirs);rows=[row(x) for x in X]
    if pole:rows.append((F(0),F(0),F(0),F(1),F(1)))
    assert any(det([rows[i] for i in I]) for I in combinations(range(len(rows)),5))
    facets=actual_facets(rows);out["banks"]+=1;out["physical_sites"]+=n;out["rays"]+=q;out["facets"]+=len(facets)
    assert len(facets)<=16*q*n
    snapshots={}; charged={}
    for ids,v in facets.items():
        a=v[3]+v[4]; b=tuple(2*z for z in v[:3]); d=v[4]-v[3]
        out["nonsimplex"]+=len(ids)>4
        if a>0:
            out["interior"]+=1; S=d/a; c=tuple(-z/(2*a) for z in b)
            assert n not in ids
            out["negative_power"]+=S<0;out["zero_power"]+=S==0;out["origin_contacts"]+=O in ids
            assert norm(c)-S>0
            for i in ids:
                if S<0: assert L[i]==0 and i!=O
                elif i==O:assert S==0
                else:assert L[i]<=S and (U[i] is None or S<=U[i])
            u=max(ids,key=lambda i:(L[i],-i));s=L[u]
            snap=tuple(i for i in range(n) if L[i]<=s and (U[i] is None or s<=U[i]))
            assert len(snap)<=2*q+1 and set(ids)<=set(snap)
            out["simultaneous_breakpoints"]+=len(snap)>q+int(origin)+1
            if s not in snapshots:
                snapshots[s]=snapshot_vertices(X,snap);out["snapshot_banks"]+=1;out["snapshot_vertices"]+=len(snapshots[s])
            V=snapshots[s];assert c+(S,) in V and set(ids)<=set(V[c+(S,)])
            charged.setdefault(u,set()).add(c+(S,))
        elif a<0:
            out["exterior"]+=1;assert not pole and set(ids)<=endpoints;out["endpoint_checks"]+=len(ids)
        else:
            out["plane"]+=1
            J=tuple(i for i in ids if i<n)
            assert len(J)>=3
            assert any(any(det([[X[j][k]-X[i][k],X[j][l]-X[i][l]],[X[h][k]-X[i][k],X[h][l]-X[i][l]]]) for k,l in combinations(range(3),2)) for i,j,h in combinations(J,3))
    for i,C in charged.items():
        V=snapshots[L[i]];W={c for c,I in V.items() if i in I}
        assert C<=W and len(W)<=4*q+4;out["charged_faces"]+=1
dirs0=[(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1),(3,4,0),(0,3,4)]
for z in range(12):
    q=4+z%4
    # First four form tetrahedral stock around center, others arbitrary.
    ds=[(1,0,0),(0,1,0),(0,0,1),(-1,-1,-1)]+dirs0[1:1+q-4]
    # fix possible duplicate directions
    ds=list(dict.fromkeys(ds));q=len(ds)
    ts=[sorted(R.sample(range(1,10),1+int((i+z)%3==0))) for i in range(q)]
    bank(ds,ts,z%3==0,z%2==0)
# Exact tied products across six unit axes; degenerate crosspolytope shells.
ds=dirs0[:6]
for origin in [False,True]:
    for pole in [False,True]:
        bank(ds,[[1,2] for _ in ds],origin,pole)
# Five or more co-spherical contacts in an exact empty shell, plus outer sites.
for pole in [False,True]:
    bank(dirs0,[[1,3] if i<6 else [F(1,5)] for i in range(8)],False,pole)
# Highly uneven radial geometry.
for pole in [False,True]:
    bank([(1,2,0),(0,1,2),(2,0,1),(-1,-1,1),(1,-3,-2)],
         [[F(1,1000),F(1,10),1,100],[1,10],[F(1,8),8],[F(2,3),3],[3]],True,pole)
print(json.dumps(out,indent=2,sort_keys=True))
