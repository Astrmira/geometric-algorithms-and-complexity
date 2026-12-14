"""Finite exact controls. No approximate singular values."""
from collections import Counter
from math import isqrt
for p in (101,1009,5003,10007):
    assert not any(p%d==0 for d in range(2,isqrt(p)+1))
    L=isqrt(isqrt(p))
    X=[u+L*L*v for v in range(L) for u in range(L)]
    J=range(L*L)
    assert len(set(X))==L*L
    def energy(S):return sum(k*k for k in Counter((u-v)%p for u in S for v in S).values())
    assert energy(X)*4>=len(X)**3 and energy(J)*2>=len(J)**3
    best=0
    for h in range(1,p):
        Z=sorted((x*h)%p for x in X)
        Z+= [x+p for x in Z]
        k=0
        for i in range(len(X)):
            while (Z[k]-Z[i])*len(J)<=p:k+=1
            best=max(best,k-i)
    print('p,L,|X|,max arc load,energies',p,L,len(X),best,energy(X),energy(J))
