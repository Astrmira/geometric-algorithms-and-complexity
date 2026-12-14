"""Exact controls for the chain decomposition and finite crossover charge."""
from fractions import Fraction as F
from itertools import combinations,product
from math import prod
V=[(1,j,j*j) for j in range(1,10)]
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
D=10**9
tests=prefix=0
for i,j,k in combinations(range(9),3):
    a,b,c=[V[l] for l in (i,j,k)]
    assert sum(a[q]*(b[q-2]*c[q-1]-b[q-1]*c[q-2]) for q in range(3))==(j-i)*(k-i)*(k-j)
for n in product(range(-3,4),repeat=3):
    if not any(n):continue
    z=[dot(n,v) for v in V]
    assert z.count(0)<=2
    for l in range(9):
        for r in range(l,9):
            m=(l+r)//2
            for group in (list(range(m,-1,-1)),list(range(m+1,9))):
                if not group: continue
                end=max([j for j,a in enumerate(group) if l<=a<=r],default=-1)
                for j,a in enumerate(group):
                    assert (2*z[a]*1024**end > 1024**j if end>=0 else False)==(l<=a<=r and z[a]>0)
                    prefix+=1
    for q in range(9):
        for h in (-601,-1,0,1,601):
            t=h*D**q
            exceptional=cmp=0
            for j,x in enumerate(z):
                s=D**(8-j)
                if abs(t)*2<s:
                    if not x: exceptional+=1;continue
                    pred=x>0
                elif abs(t)>500*s:pred=t<0
                else:cmp+=1;continue
                for e in (-1,1):
                    assert (s*(4*x+e)>4*t)==pred
                tests+=1
            assert exceptional<=2 and cmp<=1
edges=0
for p in range(1,101):
    for w in range(1,p+1):
        for H in (1,3,20,1000):
            # ln(1+x)<=x bounds not used: finite multiplicative interval controls.
            assert min(p,2*H*w)/F(w)<=min(F(p,w),2*H)
            edges+=1
print('Vandermonde triples',84,'interval signs',prefix,'chain sign tests',tests,'edge windows',edges)
