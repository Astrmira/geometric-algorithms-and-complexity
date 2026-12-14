from itertools import product, permutations, combinations
from collections import Counter
from math import exp, expm1, log, factorial, prod, comb
from fractions import Fraction as F
# Plant two independent blocks with n=3, equiprobable (1,2),(2,1)
# Compute all marginal densities directly and via thinning.
m=6
dist=Counter()
for a,b in product((1,2),repeat=2):
    dist.update(permutations([0]*a+[1]*(3-a)+[2]*b+[3]*(3-b)))
def coeff(u,v):
    return F(comb(1,u)*comb(2,v)+comb(2,u)*comb(1,v),2)
D=[]
for r in range(7):
    counts=Counter()
    for w,f in dist.items():counts[w[:r]]+=f
    entropy=0
    for w,k in counts.items():
        v=[w.count(i) for i in range(4)]
        density=F(k*4**r,sum(dist.values()))
        predicted=F(4**r,factorial(r)*comb(m,r))*prod(map(factorial,v))*coeff(*v[:2])*coeff(*v[2:])
        assert predicted==density
        entropy+=k/sum(dist.values())*log(density)
    D.append(entropy)
assert all(u<=r*D[-1]/m+1e-10 for r,u in enumerate(D))
print('marginal KL',*[round(u,6) for u in D])
# Exhaustive two-order union check, B=3 K=2
def gaps(w,S):
    g=[set()]
    for i in w:
        if i in S:g.append(set())
        else:g[-1].add(i)
    return g
A=Counter()
for w in permutations(range(6)):
    def costs(S):
        G=[gaps(v,S) for v in (range(6),w)]
        return (max(len(a|b) for a,b in product(*G))<4,
                all(max(map(len,g))<2 for g in G))
    opts=[7,7]
    for h in range(7):
        for S in combinations(range(6),h):
            for i,c in enumerate(costs(S)):
                if c:opts[i]=min(h,opts[i])
    assert opts[0]<=opts[1]
    A[tuple(opts)]+=1
print('F vs all intervals',sorted(A.items()))
def root(fn,a,b):
    assert fn(a)*fn(b)<=0
    for _ in range(75):
        t=(a+b)/2
        if fn(a)*fn(t)<=0:b=t
        else:a=t
    return (a+b)/2
def f(x):
    def mean(s):
        return .5-s/12 if abs(s)<1e-5 else 1/s-1/expm1(s)
    s=root(lambda s:mean(s)-1/x,-500,500)
    return 1-log(x)-s/x-log(-expm1(-s)/s if s else 1)
def a(x):
    z=root(lambda z:-z/expm1(-z)-x,1e-12,50)
    return 1+log(z/x)-log(expm1(z))/x
for c in (.5,1,2,4,10):
    print(c,1 if c<=1 else round(root(lambda x:a(x)-1/c,1.000001,20),7),round(root(lambda x:f(x)-1/c,1.01,20),7))
