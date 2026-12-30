#!/usr/bin/env python3
"""Standalone exact control for the common-origin ray obstruction."""
from fractions import Fraction as F
from itertools import product
import random, json
def fm(rows,n):
    # strict inequalities a dot x > b; eliminate last variable.
    if n==0: return all(b<0 for a,b in rows)
    z=[]; p=[]; m=[]
    for a,b in rows:
        c=a[-1]
        if c==0: z.append((a[:-1],b))
        elif c>0: p.append((tuple(i/c for i in a[:-1]),b/c))
        else: m.append((tuple(i/(-c) for i in a[:-1]),b/(-c)))
    for a,b in p:
        for d,e in m:
            z.append((tuple(i+j for i,j in zip(a,d)),b+e))
    return fm(z,n-1)
def pair_possible(A,B,i,j):
    rows=[]
    for col,X,t in [(0,A,i),(1,B,j)]:
        for h,x in enumerate(X):
            # power x^2-2 c_col*x+S, -power>0 on member
            a=[F(0)]*3
            a[col]=F(-2*x); a[2]=F(1)
            k=-1 if h==t else 1
            rows.append((tuple(k*v for v in a),F(-k*x*x)))
    return fm(rows,3)
def intervals(X):
    ans={}
    for sign in [-1,1]:
        seq=sorted((abs(x),i) for i,x in enumerate(X) if x*sign>0)
        for h,(x,i) in enumerate(seq):
            lo=x*seq[h-1][0] if h else 0
            hi=x*seq[h+1][0] if h+1<len(seq) else None
            ans[i]=(lo,hi)
    return ans
def intersection(a,b):
    lo=max(a[0],b[0]); H=[h for h in [a[1],b[1]] if h is not None]
    hi=min(H) if H else None
    return None if hi is not None and hi<=lo else (F(lo+hi,2) if hi is not None else F(lo+1))
def center(X,i,S):
    if X[i]==0: raise AssertionError
    sign=1 if X[i]>0 else -1
    vals=[(F(x*x)+S)/(2*abs(x)) for x in X if x*sign>0 and x!=X[i]]
    lo=(F(X[i]*X[i])+S)/(2*abs(X[i])); hi=min(vals) if vals else lo+1
    assert hi>lo
    return sign*(lo+hi)/2
rng=random.Random(807501)
out=dict(sharp_stocks=0,random_stocks=0,elimination_pairs=0,explicit_witnesses=0,physical_power_signs=0,stable_error_checks=0,zero_origin_stocks=0)
def test(A,B,sharp):
    IA,IB=intervals(A),intervals(B)
    expected={}
    for i,a in IA.items():
        for j,b in IB.items():
            S=intersection(a,b)
            if S is not None: expected[i,j]=S
    if 0 in A:
        u=A.index(0)
        for j,(lo,hi) in IB.items():
            if lo==0: expected[u,j]=None
    if 0 in B:
        v=B.index(0)
        for i,(lo,hi) in IA.items():
            if lo==0: expected[i,v]=None
    actual=set()
    for i,j in product(range(len(A)),range(len(B))):
        out["elimination_pairs"]+=1
        if pair_possible(A,B,i,j): actual.add((i,j))
    assert actual==set(expected),(A,B,actual,set(expected))
    assert len(actual)<=2*(len(A)+len(B))-4
    if sharp:
        assert len(actual)==2*(len(A)+len(B))-4
        out["sharp_stocks"]+=1
    else: out["random_stocks"]+=1
    if 0 in A or 0 in B: out["zero_origin_stocks"]+=1
    for (i,j),S in expected.items():
        if S is None: continue
        c=(center(A,i,S),center(B,j,S),F(0)); rr=sum(x*x for x in c)-S
        assert rr>0
        for col,X,t in [(0,A,i),(1,B,j)]:
            for h,x in enumerate(X):
                q=tuple(F(x if k==col else 0) for k in range(3))
                power=sum((u-v)**2 for u,v in zip(q,c))-rr
                assert (power<0 if h==t else power>0)
                out["physical_power_signs"]+=1
                # Exact squared-norm control using conservative l1 bound
                eps=F(1,1000)
                delta=tuple(eps*rng.choice([-1,0,1])/3 for k in range(3))
                pp=tuple(u+v for u,v in zip(q,delta))
                newpower=sum((u-v)**2 for u,v in zip(pp,c))-rr
                D=eps; C=sum(abs(u) for u in c); P=abs(x)
                assert abs(newpower-power)<=2*(C+P)*D+D*D
                out["stable_error_checks"]+=1
        out["explicit_witnesses"]+=1
for m in range(2,8):
    for n in range(2,8):
        for a in range(1,m):
            for b in range(1,n):
                A=[-2**i for i in range(1,a+1)]+[2**i for i in range(1,m-a+1)]
                B=[-3**i for i in range(1,b+1)]+[3**i for i in range(1,n-b+1)]
                test(A,B,True)
for z in range(180):
    m=rng.randrange(2,9); n=rng.randrange(2,9)
    A=rng.sample(list(range(-20,0))+list(range(1,21)),m)
    B=rng.sample(list(range(-20,0))+list(range(1,21)),n)
    if z%3==0: A[0]=0
    if z%3==1: B[0]=0
    test(A,B,False)
print(json.dumps(out,indent=2,sort_keys=True))
