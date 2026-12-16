from fractions import Fraction as Q
from itertools import combinations,groupby
from pathlib import Path
import json

def gcd_degree(p,q):
    p=list(map(Q,reversed(p)));q=list(map(Q,reversed(q)))
    while q:
        while p and len(p)>=len(q):
            r=p[-1]/q[-1]; i=len(p)-len(q)
            for j in range(len(q)):p[i+j]-=r*q[j]
            while p and not p[-1]:p.pop()
        p,q=q,p
    return len(p)-1

def discriminant(a,b,c,d):
    return b*b*c*c-4*a*c*c*c-4*b*b*b*d-27*a*a*d*d+18*a*b*c*d

def vec(a,b):
    return tuple(x-y for x,y in zip(a,b))

cases=json.loads(Path(__file__).with_name('WITNESSES.json').read_text())['cases']
for W in cases:
    n=W['n'];word=W['word'];t=W['times'];f=W['coefficients']
    T,S=W['time_den'],W['coef_scale']
    assert T>0 and S>0 and len(f)==n and all(len(r)==4 for r in f)
    A=[ord(q)-65 for q in word]
    assert set(A)==set(range(n))
    assert len(t)==len(word)==W['abstract_max'] and all(x<y for x,y in zip(t,t[1:]))
    assert all(a!=b for a,b in zip(A,A[1:]))
    for i,j in combinations(range(n),2):
        projection=[c for c in A if c in (i,j)]
        assert len(list(groupby(projection)))<=4
    leads=[r[0] for r in f]
    assert len(set(leads))==n and leads[A[0]]==min(leads) and leads[A[-1]]==max(leads)
    minimum=None;comparison_count=0
    for x,a in zip(t,A):
        val=[((c3*x+c2*T)*x+c1*T*T)*x+c0*T**3 for c3,c2,c1,c0 in f]
        for b in range(n):
            if b==a:continue
            dif=val[a]-val[b]
            assert dif>0,(n,x,a,b,dif)
            minimum=dif if minimum is None else min(dif,minimum)
            comparison_count+=1
    for i,j in combinations(range(n),2):
        assert discriminant(*vec(f[i],f[j]))!=0
    for i,j,k in combinations(range(n),3):
        assert gcd_degree(vec(f[i],f[j]),vec(f[i],f[k]))==0
    print(f"{n} labels ({word}): {len(word)} ordered exact winners, {comparison_count} strict comparisons; T={T}, S={S}, min gap {Q(minimum,S*T**3)}")
    print(f"  {n*(n-1)//2} cubic differences with simple roots, {n*(n-1)*(n-2)//6} triple common-root checks; strict leading tails")
