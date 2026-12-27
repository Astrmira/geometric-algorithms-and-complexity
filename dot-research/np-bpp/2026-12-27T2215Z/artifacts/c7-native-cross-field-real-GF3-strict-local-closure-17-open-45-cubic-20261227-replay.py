#!/usr/bin/env python3
"""Exact fixed physical verification, no search. Python 3.10+, sympy."""
import itertools, collections, json, pathlib
from fractions import Fraction as F
import sympy as S
D=json.loads(pathlib.Path(__file__).with_name("c7-native-cross-field-real-GF3-strict-local-closure-17-open-45-cubic-20261227-data.json").read_text())
def dep(rows,p=0):
    k=len(rows); d=len(rows[0]); z=0
    mod=lambda x:x%p if p else F(x)
    M=[[mod(a) for a in r]+[mod(int(i==j)) for j in range(k)] for i,r in enumerate(rows)]
    for t in range(d):
        v=next((i for i in range(z,k) if M[i][t]),None)
        if v is None:continue
        M[v],M[z]=M[z],M[v]; a=pow(M[z][t],-1,p) if p else 1/M[z][t]
        M[z]=[mod(a*b) for b in M[z]]
        for i in range(z+1,k):
            a=M[i][t]
            if a:M[i]=[mod(b-a*c) for b,c in zip(M[i],M[z])]
        z+=1
        if z==k:break
    return z,[m[d:] for m in M[z:]]
def aff(n,R,extra=()):
    A=S.Matrix([[int(i in r) for i in range(n)]+[1] for r in R]+[list(a)+[b] for a,b in extra]); A,P=A.rref()
    assert n not in P
    C=[i for i in range(n) if i not in P]; x=[F(0)]*n; B=[[F(0)]*len(C) for i in range(n)]
    for j,i in enumerate(C):B[i][j]=F(1)
    for j,i in enumerate(P):x[i]=F(A[j,n]); B[i]=[-F(A[j,k]) for k in C]
    return x,B,C
for key in ["open","full"]:
    d=D[key]; n=d["n"]; rows=d["rows"]; ports=tuple(d["ports"])
    assert all(len(set(r))==3 for r in rows) and len({tuple(sorted(r)) for r in rows})==len(rows)
    degrees=collections.Counter(v for r in rows for v in r)
    assert len(degrees)==n
    assert all(degrees[v]==(1 if key=="open" and v in ports else 3) for v in range(n))
    V={0}
    while True:
        W=V|{v for r in rows if set(r)&V for v in r}
        if W==V:break
        V=W
    assert len(V)==n
    x,B,C=aff(n,rows); assert len(C)==d["real_dimension"]
    assert dep([B[i] for i in ports])[0]==3
    H=collections.Counter()
    for k in range(1,4):
        for I in itertools.combinations(range(n),k):
            rank,K=dep([B[i] for i in I])
            P=[q for q in itertools.product(range(2),repeat=k) if all(sum(a*(b-x[i]) for a,b,i in zip(r,q,I))==0 for r in K)]
            assert P
            diffs=[tuple(b-a for a,b in zip(P[0],q)) for q in P]
            h=dep(diffs)[0]
            assert h==rank
            H[(k,rank,len(P),h)]+=1
    assert [list(k)+[v] for k,v in sorted(H.items())]==d["hist"]
    cols=[[int(i in r) for i in range(n)]+[1] for r in rows]; rk=dep(cols,3)[0]; coeff_rk=dep([r[:-1] for r in cols],3)[0]
    assert rk==coeff_rk==d["gf3_rank"]
    # Exact mod3 identity from one physical 15-row module.
    assert all(sum(int(i in r) for r in rows[:15])%3==int(i in ports) for i in range(n))
    assert 15%3==0
    A=[(tuple(int(i==ports[0])-int(i==j) for i in range(n)),0) for j in ports[1:]]
    assert len(aff(n,rows,A)[2])==d["real_dimension_after_aliases"]
    sols=[]
    for p in itertools.product((0,1),repeat=len(C)):
        v=[a+sum(b*c for b,c in zip(r,p)) for a,r in zip(x,B)]
        if all(a in (0,1) for a in v):
            assert all(sum(v[i] for i in r)==1 for r in rows)
            sols.append("".join(str(int(a)) for a in v))
    profiles=sorted({"".join(w[i] for i in ports) for w in sols})
    assert profiles==["000","111"]
    if key=="open":assert sorted(sols)==sorted(d["true_words"])
    else:assert len(sols)==d["true_word_count"]
    print(key, "variables",n,"rows",len(rows),"proper distinct connected",True,
          "real dimension",len(C),"port rank",3,"local hull dimension losses",0,
          "GF3 rank",rk,"real dimension after GF3 aliases",d["real_dimension_after_aliases"],
          "true words",len(sols),"profiles",profiles,"histogram", sorted(H.items()))
print("PASS")
