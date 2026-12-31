#!/usr/bin/env python3
"""Exact arithmetic controls for supercritical cluster scaling and interval packing."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random

# Scaling exponents and first intensity coefficient with Gamma(p)/2^p factored.
for a in range(1,40):
    for b in range(a+1,41):
        g=Q(a,b)
        if g<=Q(1,3): continue
        alpha=(1+3*g)/(1+2*g)
        z=(1-alpha)/g
        assert 3-2*alpha+z == 0
        assert z-g**-1*(1-alpha)==0
        assert z+alpha+3*(1-alpha)==0
        assert alpha*(2+1/g)==3+1/g
        assert z==-1/(1+2*g)
        p=3-1/g
        assert 0<p<2 and 3-p==1/g
        # Rescaled length coefficient: divide out p Gamma(p) and 2^(-p).
        # theta=gamma*p/2 gives factor 8/[(2-p)(3-p)] -> 4/3.
        theta=g*p/2
        assert theta*Q(16)/(g*p*(2-p)*(3-p)) == 8/((2-p)*(3-p))
        assert (2+1/g)*g==1+2*g
        assert (3*g)/(1+2*g)<1
# gamma=1/2: p=1, Gamma(1)=1, exact intensity 8 ell^2.
g=Q(1,2);p=3-1/g
K=Q(16)/(g*2**int(p)*(2-p)*(3-p))
assert K==8
assert K/((1+1/g)*(2+1/g))==Q(2,3)

# Independent finite exact interval geometry controls.
def intervals(points,a,b):
    return [((points[i-1]+points[i])/2-a,(points[i]+points[i+1])/2+b)
            for i in range(1,len(points)-1)]
def contained(A,s,t):
    return [I for I in A if s<=I[0] and I[1]<=t]
def greedy(A):
    stop=None;ans=0
    for l,r in sorted(A,key=lambda x:x[1]):
        if stop is None or l>=stop:
            ans+=1;stop=r
    return ans
def brute(A):
    # Distinct actual requests are retained even if interval endpoints match.
    best=0
    for k in range(len(A)+1):
        for S in combinations(A,k):
            ordered=sorted(S)
            if all(ordered[i][1]<=ordered[i+1][0] for i in range(k-1)):
                best=k;break
    return best

rng=Random(190431)
checks=0; multi=0
for k in range(180):
    A=[]
    for j in range(1+k%3):
        P=sorted(Q(x,10) for x in rng.sample(range(-25,86),4+(k+j)%3))
        a,b=Q(rng.randint(1,8),10),Q(rng.randint(1,8),10)
        J=intervals(P,a,b)
        if greedy(J)>=2:multi+=1
        for i in range(len(J)-1):
            assert J[i][1]-J[i+1][0] == a+b
        A.extend(J)
    A=contained(A,Q(0),Q(6))
    g=greedy(A)
    assert g==brute(A)
    for cut in (Q(1),Q(2),Q(7,2),Q(5)):
        left=greedy(contained(A,Q(0),cut));right=greedy(contained(A,cut,Q(6)))
        assert left+right<=g<=left+right+1
        r=Q(5,3)
        assert greedy([(r*l,r*v) for l,v in A])==g
        checks+=1
assert multi>0
print("PASS",checks,"exact finite packing/cut/scale checks; multi-emitting disjoint components",multi)
print("PASS rational exponent identities; gamma=1/2 first intensity 8*ell^2, triangle 2/3*L^4")
