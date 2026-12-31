# Exact Markov cylinder and weighted-sum pressure block consistency controls.
from fractions import Fraction as F
from itertools import product
from collections import defaultdict

models=[
 ((0,1),(F(2,3),F(1,3)),((F(9,10),F(1,10)),(F(1,5),F(4,5))),8),
 ((0,1),(F(1,2),F(1,2)),((F(19,20),F(1,20)),(F(1,20),F(19,20))),8),
 ((0,1,3),(F(1,3),F(1,3),F(1,3)),
  ((F(1,2),F(1,3),F(1,6)),(F(1,6),F(1,2),F(1,3)),(F(1,3),F(1,6),F(1,2))),5)
]
pairs=checks=0
for D,pi,T,maxk in models:
    m=len(D);idx={a:i for i,a in enumerate(D)}
    assert all(sum(row)==1 for row in T)
    assert all(sum(pi[i]*T[i][j] for i in range(m))==pi[j] for j in range(m))
    C=max([F(1)]+[f for i in range(m) for j in range(m) for f in (T[i][j]/pi[j],pi[j]/T[i][j])])
    def p(w):
        r=pi[idx[w[0]]]
        for a,b in zip(w,w[1:]):r*=T[idx[a]][idx[b]]
        return r
    W={}
    for k in range(1,maxk+1):
        words=list(product(D,repeat=k));mass={w:p(w) for w in words};d=defaultdict(F)
        assert sum(mass.values())==1
        for u,v in product(words,repeat=2):
            s=tuple(a+b for a,b in zip(u,v))
            d[s]+=(mass[u]*mass[v])**3
            pairs+=1
        W[k]=d
        lo,hi=F(1,6),F(1,3);lf=float(lo);hf=float(hi)
        for _ in range(60):
            q=(lf+hf)/2
            if sum(float(w)**q for w in d.values())>1:lf=q
            else:hf=q
        if k in [1,2,maxk]:
            print("D",D,"block",k,"alpha",round(3*(lf+hf),12))
    for k in W:
        for l in W:
            if k+l>maxk:continue
            for s,t in product(W[k],W[l]):
                ratio=W[k+l][s+t]/(W[k][s]*W[l][t])
                assert C**(-6)<=ratio<=C**6
                checks+=1
print("Exact Markov prefix representation summands:",pairs)
print("Exact concatenated pressure-weight comparability checks:",checks)
