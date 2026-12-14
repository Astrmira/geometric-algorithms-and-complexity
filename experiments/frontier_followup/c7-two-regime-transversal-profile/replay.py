"""Finite gate tests and independent all-query replay for small instances."""
from itertools import product
from math import sqrt
from fractions import Fraction

def case(q,t,H):
    n=t+2
    words=list(product(range(q), repeat=t))
    if q==2:
        K=max(0,t-H+1)
    else:
        K=min(H*q//(q-2), (t-H)*q//2) if H<t else 0
        F=H-(K*(q-2)+q-1)//q
    G=set()
    for w in words:
        if H==0: continue
        if q==2:
            F=H-1
            parity=sum(w)%2
            if parity: G.add((0,w))
            for i in range(t):
                if i>=K or not ((parity+i)%2): G.add((i+1,w))
            if not ((parity+K)%2): G.add((t+1,w))
        elif H>=t:
            for i in range(H): G.add((i,w))
        else:
            for i in range(F): G.add((i+1,w))
            for i in range(F,F+K):
                z=sum(bool(j) for j in w[F:i])+w[i+1:F+K].count(0)-K//q
                if w[i] and 0<=z<H-F: G.add((i+1,w))
    best=0
    for a in words:
        for b in words:
            labels=[(i+1,a[:i]+b[i:]) for i in range(t) if a[i]==b[i]]
            if all(k in G for k in labels):
                best=max(best,len(labels)+((0,b) in G)+((t+1,a) in G))
    assert best<=H
    S=Fraction(len(G),len(words))
    if q>2:
        U=min(Fraction((q-1)*H,q-2),Fraction(n+H,2))
        assert U-4-2*sqrt(K)<=S<=U
    elif H: assert n+H-1<=2*S<=n+H
    else: assert S==0
    return len(words)**2

if __name__=='__main__':
    count=0
    for q in range(2,7):
        for x in product(range(4),repeat=q):
            for a in product(range(2),repeat=q):
                y=[max(max(x[:j]+x[j+1:]),x[j]+1 if good else -1) for j,good in enumerate(a)]
                gain=sum(y)-sum(x)
                assert 2*sum(a)<=q+gain and (q-2)*sum(a)<=(q-1)*gain
                count+=1
    print('gates',count)
    for q,tmax in [(2,8),(3,5),(4,4),(5,3),(7,3)]:
        print('q',q,'t=0..',tmax,'query pairs (all H, endpoint choices optimized)',sum(case(q,t,H) for t in range(tmax+1) for H in range(t+2)))
