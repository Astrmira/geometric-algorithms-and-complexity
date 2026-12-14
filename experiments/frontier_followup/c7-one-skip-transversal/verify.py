"""Finite controls of the symbolic ordered composition, standard Python."""
from itertools import product
from fractions import Fraction as F

def join(L,M,R):
    # The selected index here is globally labeled.
    if L is None and R is None: return None
    if L is not None and R is not None: return M
    return L if L is not None else R

def compose(w,offset=1):
    if len(w)==1: return offset if w[0]==0 else None
    k=len(w)//3
    return join(*(compose(w[i:i+k],offset+i)for i in (0,k,2*k)))

def control(q,n):
    sites=list(product(range(q),repeat=n))
    A={w:compose(w)for w in sites}
    good=sum(x is not None for x in A.values())
    p=F(1,q);depth=1
    while depth<n:
        p=2*p*(1-p)+p**3;depth*=3
    assert good==q**n*p
    C={w:({h}if h is not None else {0,n+1})for w,h in A.items()}
    assert all(c.intersection(range(1,n+1))or c=={0,n+1}for c in C.values())
    for w in sites:
        for j in range(n):
            for b in range(q):
                if w[j]==b:continue
                v=w[:j]+(b,)+w[j+1:]
                assert min(C[w])<j+1 or max(C[v])>j+1
    print('q,n,good,marks:',q,n,good,sum(map(len,C.values())))

for q in (2,3,4,5):control(q,3)
for q in (2,3):control(q,9)
# Exact failure recursion for a multi-pair outer operation.
e=F(2,3);n=1
for j in range(1,4):
    m=-(-j*e.denominator//e.numerator)
    z=e/(2-e)
    e=z+(e-z)*(1-e)**(2*m)
    n*=2*m+1
    print('q=3, stage, length, floor(10^6 failure):',j,n,int(10**6*e))
