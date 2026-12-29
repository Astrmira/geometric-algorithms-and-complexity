#!/usr/bin/env python3
"""Exact independent quartic bound T6,L <= E < (5/3)C at G=231/100."""
from fractions import Fraction as F
from math import comb
import json
G=F(231,100);K=G*G;m=1-1/K;lam=K/(K-1)**2;B=F(5,3)
def add(a,b):return [(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b)))]
def mul(a,b):
    r=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):r[i+j]+=x*y
    return r
def scale(a,k):return [x*k for x in a]
# C in [2,K], B+2-m(C-1)>0.
C=[F(2),K-2];Cm=add(C,[-1]);v=add([B+2],scale(Cm,-m))
assert B+2-m*(K-1)>0
P=add(add(mul(mul(C,C),mul(v,v)),scale(C,-4)),scale(mul(Cm,Cm),4*lam))
bern=[sum(P[i]*F(comb(j,i),comb(4,i)) for i in range(j+1)) for j in range(5)]
def divide(b):
    L=[b[0]];R=[b[-1]]
    while len(b)>1:
        b=[(a+c)/2 for a,c in zip(b,b[1:])];L.append(b[0]);R.append(b[-1])
    return L,R[::-1]
def rec(b,d=0):
    if min(b)>0:return "L",min(b),d,1
    assert d<24
    L,R=divide(b);a=rec(L,d+1);b=rec(R,d+1)
    return [a[0],b[0]],min(a[1],b[1]),max(a[2],b[2]),a[3]+b[3]
tree,minimum,depth,count=rec(bern)
assert 1/(K*B)>F(11,100)
print(json.dumps(dict(G=str(G),bound=str(B),tree=tree,minimum=str(minimum),depth=depth,leaves=count,kappa_lower=str(F(11,100)),gap=str(1/(K*B)-F(11,100))),indent=2))
