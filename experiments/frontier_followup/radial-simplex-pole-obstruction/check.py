"""Exact radial geometry and convex-decomposition identities; not a search."""
from fractions import Fraction as Q
from itertools import product
unit=[(Q(1),Q(0),Q(0),Q(0))]+[(Q(-11,43),*(Q(24*t,43) for t in z)) for z in product((-1,1),repeat=3) if z[0]*z[1]*z[2]==1]
def mul(a,x):return tuple(a*v for v in x)
def add(*x):return tuple(map(sum,zip(*x)))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mix(coef):return add(*(mul(u,v) for u,v in zip(coef,unit)))
checked=0
for lambraw in ((1,2,3,4,5),(15,3,6,7,8),(1,1,1,1,1)):
    lm=tuple(Q(v,sum(lambraw)) for v in lambraw)
    q=mix(lm)
    for i,v in enumerate(unit):
        ray=add(q,mul(-1,v))
        t=-2*dot(v,ray)/dot(ray,ray)-1
        c=1+1/t
        a=add(q,mul(t,ray))
        assert dot(v,v)==dot(a,a)==1
        assert t>lm[i]/(1-lm[i]) and 1<c<1/lm[i]
        assert a==mul(1/(c-1),add(mul(c,q),mul(-1,v)))
        for x in (Q(1,100),Q(1,200),Q(1,500)):
            d=x*lm[i]*(c-1)/(1-lm[i]*c)
            er=[Q(0) if j==i else (1-d)/4 for j in range(5)]
            assert sum(er)==1-d>0
            w=[Q(0) if j==i else er[j]+x*lm[j]/(1-lm[i]*c) for j in range(5)]
            u=[wj-x*lj for wj,lj in zip(w,lm)]
            assert sum(u)==1 and mix(u)==add(mul(d,a),mix(er))
            assert dot(mix(u),mix(u))<1
            checked+=1
print(f"{checked} exact rational decomposition checks across 3 differently centered radial constructions.")
