from itertools import product, combinations
from fractions import Fraction as F
# Exact arc exclusion and rational monotone trimming, separated local chart
Z=[F(i,1024) for i in range(17)]
P=[(z,1+z*z,z**3) for z in Z]
def dist(a,b): return sum((x-y)**2 for x,y in zip(a,b))
trim=0
for i,z in enumerate(Z):
    n=(-2*z/(1+z*z),(1-z*z)/(1+z*z),0)
    c=tuple(x-y for x,y in zip(P[i],n))
    assert dist(c,P[i])==1 and all(dist(c,p)>1 for p in P if p!=P[i])
    hits=[]
    for p in P:
        lo,hi=F(0),F(1,32)
        for _ in range(40):
            m=(lo+hi)/2
            if dist((c[0],c[1]+m,c[2]),p)<1: hi=m
            else:lo=m
        hits.append((hi,p))
    hits.sort()
    for j,(h,_) in enumerate(hits,1):
        assert sum(dist((c[0],c[1]+h,c[2]),p)<1 for p in P)==j
        trim+=1
# Exhaustive residual greedy cut argument for one interval, one exception
cases=0
for W in product(range(1,4),repeat=6):
    for a,b in combinations(range(7),2):
        for ex in range(6):
            actual=set(range(a,b))^{ex}
            if sum(W[i] for i in actual)<9:continue
            bought=set()
            for _ in range(2):
                mass=0
                for i,x in enumerate(W):
                    if i in bought:continue
                    mass+=x
                    if mass>=3:
                        bought.add(i);mass=0
            assert bought&actual
            cases+=1
# bit arithmetic across variable intermediate depths
n=0
for D in [2**j+37 for j in range(13,23)]:
    w=D.bit_length()-1
    for t in range(D//2,D//2+D//20,w):
        v=t+2*w;s=(v**6-1).bit_length();q=v//(8*s);u=v-s*(8*q-1)
        assert q>0 and 0<=u<=9*s and v<D
        for x in (t,t+w):
            l=2**(v-x)
            assert D//2<=l<=v**4 and (l<<(D-v))==1<<(D-x)
            n+=1
print('arc prefixes',trim,'exception controls',cases,'cell endpoints',n)
