from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import comb,factorial

def mean_L(n,c,p):
    u=n-c
    return sum(F(comb(c,j)*comb(u,3-j),comb(n,3)) *
               (1+((1-p)/p)**j*(-1)**(3-j))
               for j in range(4))

def product_ratio(E,labels,p):
    value=F(1)
    for i in E:
        value*=(labels[i]-p)/p
    return value

for p in (F(51,100),F(13,25),F(3,5),F(3,4)):
    k=(1-p)/p
    for n in range(3,21):
        weights=[comb(n,c)*p**c*(1-p)**(n-c) for c in range(n+1)]
        means=[mean_L(n,c,p) for c in range(n+1)]
        assert sum(w*v for w,v in zip(weights,means))==1
        assert sum(w*(v-1)**2 for w,v in zip(weights,means))==k**3/comb(n,3)
    n=7
    for labels in product((0,1),repeat=n):
        L=lambda E: 1+product_ratio(E,labels,p)
        assert sum(L(E) for E in combinations(range(n),3))/comb(n,3)==mean_L(n,sum(labels),p)
# Auxiliary source-polynomial product, defined before the check above via function scope.
p=F(13,25)
assert tuple(int(2197*(1+((1-p)/p)**j*(-1)**(3-j))) for j in range(4))==(0,4225,325,3925)
assert all(2197*(1+((1-p)/p)**j*(-1)**(3-j))==w
           for j,w in enumerate((0,4225,325,3925)))
print('pure cubic weight vector 0,4225,325,3925; 72 exact label-mean variance identities')
probs=(F(1,2),F(1,3),F(1,6))
m=5
def mass(word):
    w=F(1)
    for i in word:w*=probs[i]
    return w
for k in range(m+1):
    L=defaultdict(F)
    for word in product(range(3),repeat=m):
        for subset in combinations(range(m),k):
            L[tuple(word[j] for j in subset)]+=mass(word)/comb(m,k)
    assert L=={s:mass(s) for s in product(range(3),repeat=k)}
weights=[m**k*factorial(m)//factorial(k) for k in range(m+1)]
assert ([F(v,sum(weights)) for v in weights]==
        [F(m**k,factorial(k))/sum(F(m**j,factorial(j)) for j in range(m+1)) for k in range(m+1)])
print('unordered subsampling checked for all 6 possible truncated counts; exact Poisson count weights',weights)
