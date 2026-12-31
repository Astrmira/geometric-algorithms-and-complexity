#!/usr/bin/env python3
"""Independent numerical Gaussian controls and exact finite wrap probability identities.
Neither sampled quadrature nor finite stock entropy is used in the theorem proof."""
import math
from fractions import Fraction
import random

def B(p):
    pp=p/(p-1)
    return math.exp(math.log(p)/(2*p)-math.log(abs(pp))/(2*pp))

def periodized_gaussian(a,s,x):
    return sum(math.exp(-a*((x+m)/s)**2) for m in range(-2,3))

N=8192
points=[(i+.5)/N-.5 for i in range(N)]
def norm(a,s,p):
    return (sum(periodized_gaussian(a,s,x)**p for x in points)/N)**(1/p)
def entropy(a,s):
    u=[periodized_gaussian(a,s,x) for x in points]
    Z=sum(u)/N
    return -sum((v/Z)*math.log(v/Z) for v in u if v>0)/N
yg=0
for p,q in [(4/3,4/3),(1.5,1.2),(1.8,1.4),(.6666666666667,.6666666666667),(.72,.9),(.8,.54)]:
    r=1/(1/p+1/q-1)
    a,b=abs(p/(p-1)),abs(q/(q-1))
    target=B(p)*B(q)/B(r)
    for s in [.05,.025,.0125]:
        ratio=s*math.sqrt(math.pi/(a+b))*norm(a*b/(a+b),s,r)/(norm(a,s,p)*norm(b,s,q))
        assert abs(ratio-target)<2e-9,(p,q,r,s,ratio,target)
        yg+=1
ec=0
for a,b in [(1,1),(1,3),(.6,2),(4,9)]:
    for s in [.05,.025,.0125]:
        ef,eg,eh=(entropy(a,s),entropy(b,s),entropy(a*b/(a+b),s))
        ratio=math.exp(2*eh)/(math.exp(2*ef)+math.exp(2*eg))
        assert abs(ratio-1)<2e-6,(a,b,s,ratio)
        ec+=1

# Finite-grid independent X,Y. Verify the split identity by exact integer mass
# and exact formal coefficients of logarithms; no continuous EPI conclusion.
rng=random.Random(502391)
count=nodes=0
for n in (8,10,16,20,24,32):
    for _ in range(80):
        f=[rng.randrange(11) for i in range(n)]
        g=[rng.randrange(11) for i in range(n)]
        if not sum(f) or not sum(g): continue
        real={}
        for i,fi in enumerate(f):
            for j,gj in enumerate(g):
                if fi*gj:
                    t=(i-n//2)+(j-n//2)
                    real[t]=real.get(t,0)+fi*gj
        mod={}
        for t,v in real.items():
            z=(t+n//2)%n-n//2
            mod[z]=mod.get(z,0)+v
        total=sum(f)*sum(g)
        assert sum(real.values())==sum(mod.values())==total
        def formal_add(d,key,v):
            d[key]=d.get(key,0)+v
        hr={}; hz={}; hkz={}
        formal_add(hr,total,1); formal_add(hz,total,1)
        for t,v in real.items():
            formal_add(hr,v,-Fraction(v,total))
            formal_add(hkz,v,-Fraction(v,total))
            z=(t+n//2)%n-n//2
            formal_add(hkz,mod[z],Fraction(v,total))
            nodes+=1
        for v in mod.values(): formal_add(hz,v,-Fraction(v,total))
        for v,c in hr.items(): formal_add(hz,v,-c)
        for v,c in hkz.items(): formal_add(hz,v,c)
        assert all(v==0 for v in hz.values())
        count+=1
print(f"Gaussian sharp Young ratios={yg}, entropy ratios={ec}; finite exact wrap identities={count}, nonzero real sum bins={nodes}; MATCH")
