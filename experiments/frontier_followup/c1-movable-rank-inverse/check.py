"""Elementary exact checks, not a substitute for the asymptotic proof."""
from math import comb
from fractions import Fraction as Q
from itertools import product

for h in (14,25):
    S=[1]
    for k in range(1,h+1):
        S=[0]+[S[j-1]+(j*S[j] if j<len(S) else 0) for j in range(1,k+1)]
    for n in (h,h+3,35,51):
        for M in range(h,n+1):
            p=Q(1,M)
            assert (1-p)**(M-h)>=Q(1,4)
            moment=sum(comb(n,j)*p**j*(1-p)**(n-j)*(1+j)**(h-1) for j in range(n+1))
            rhs=0
            f=1
            for j in range(h):
                rhs+=S[j+1]*f
                f*=p*(n-j)
            assert moment==rhs
    print('verified isolation and Stirling identity for h =',h)

def row(p):
    x,y,z=p
    q=x*x+y*y+z*z
    return list(map(Q,[1,x,y,z,x*x,x*y,x*z,y*y,y*z,z*z,x*q,y*q,z*q,q*q]))
def rank(rows):
    echelon={}
    for r in rows:
        a=r.copy()
        for i in range(len(a)):
            if not a[i]:continue
            if i not in echelon:
                echelon[i]=[v/a[i] for v in a]
                break
            a=[u-a[i]*v for u,v in zip(a,echelon[i])]
    return len(echelon)
pts=list(product(range(4),range(4),[Q(-1,1024),0,Q(1,1024)]))
flat=[(x,y,0) for x,y,z in pts]
assert rank(list(map(row,pts)))==14
assert rank(list(map(row,flat)))==9
e=Q(1,512)
assert all(abs(z)<e for x,y,z in pts)
print('48 labels, actual rank 14, simultaneous proxy rank 9, radius 1/512')
