#!/usr/bin/env python3
"""Exact circular shell aggregation, phase algebra, mixed sum covariance."""
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter,defaultdict
import random,math
rng=random.Random(20261231);stats=Counter()
def shell(i,h,M):
    d=min((F(i)+F(1,2))*h,1-(F(i)+F(1,2))*h)
    z=h
    while 2*z<=d:z*=2
    return z
def vor(P):
    return [(P[(i+1)%len(P)]-P[(i-1)%len(P)])%1/2 for i in range(len(P))]
for _ in range(100):
    M=2**rng.randrange(4,9);h=F(1,M)
    numer=set(rng.randrange(1,16*M)**2%(16*M)**2 for _ in range(45))
    P=sorted(F(a,(16*M)**2) for a in numer)
    V=vor(P);n=len(P)
    B=defaultdict(set)
    for i,x in enumerate(P):
        if V[i]<2*h:
            cell=x//h;B[shell(cell,h,M)].add(cell)
    agg=defaultdict(set)
    for i,j in combinations(range(n),2):
        if (j-i)%n in [1,n-1] or V[i]+V[j]>=2*h:continue
        u,v=P[i]//h,P[j]//h
        z=max(shell(u,h,M),shell(v,h,M))
        agg[z].add(((P[i]+P[j])%1)//h)
        assert u in B[shell(u,h,M)] and v in B[shell(v,h,M)]
        stats['actual_eligible_pair_shell_checks']+=1
    for z,C in agg.items():
        assert len(C)<=16*z/h
        assert len(C)<=3*len(B[z])*sum(len(v) for w,v in B.items() if w<=z)
        stats['actual_shell_aggregation_controls']+=1
# Exact finite unequal-probability matching and Efron--Stein bounds.
for M in range(12,23):
    near=list(range(1,4));far=list(range(5,10));targets=list(range(8,11))
    # All i=s-j lie in far; each s has matching disjoint endpoints.
    assert all((s-j)%M in far for s in targets for j in near)
    pn={j:F(1,j+1) for j in near};pf={i:F(1,4+(i%3)) for i in far}
    ps=pn|pf;ids=near+far;mean=F(0);second=F(0)
    for mask in range(1<<len(ids)):
        active={v for i,v in enumerate(ids) if mask>>i&1}
        U=sum(any(j in active and (s-j)%M in active for j in near) for s in targets)
        prob=math.prod(ps[i] if i in active else 1-ps[i] for i in ids)
        mean+=prob*U;second+=prob*U*U
    expected=sum(1-math.prod(1-pn[j]*pf[(s-j)%M] for j in near) for s in targets)
    assert mean==expected
    q1=sum(pf.values());q2=sum(pn.values())
    k1=q1*q1+sum(p*(1-p) for p in pf.values())
    k2=q2*q2+sum(p*(1-p) for p in pn.values())
    assert 0<=second-mean*mean<=sum(p*(1-p) for p in pf.values())*k2+sum(p*(1-p) for p in pn.values())*k1
    stats['exact_nonidentical_sum_matching_and_variance']+=1
# Power optimization without floats: h=n^-a, shell z=n^-s.
for gamma in [F(1,5),F(1,4),F(1,3),F(2,5),F(1,2),F(2,3),F(3,4),F(9,10)]:
    goal=max(F(6,5),(1+3*gamma)/(1+2*gamma))
    for a in [F(i,40) for i in range(40,121)]+[goal]:
        S=[F(i,40) for i in range(math.floor(40*a)+1)]+[a]
        z0=(a-1)/gamma
        if 0<=z0<=a:S.append(z0)
        S=sorted(set(S))
        def b(s):return a-s+min(F(0),3*(1-a+gamma*s))
        B=max(F(0),max(b(t) for t in S))
        for s in S:
            # Use global active-cell upper (with nonnegative exponent cap).
            upper=min(a-s,max(F(0),b(s))+B)
            assert upper<=goal
            stats['exact_power_saddle_upper_controls']+=1
    if gamma>F(1,3):
        a=goal;z0=(a-1)/gamma;mu2=a-z0
        pfar=3*(1-a)
        assert pfar+mu2==0 and 0<mu2<a
    else:
        a=F(6,5);assert a+6*(1-a)==0
    stats['exact_branch_saddles']+=1
# h=n^-6/5 L^-1/5: vector exponents n,log n.
h=(F(-6,5),F(-1,5));M=tuple(-a for a in h)
balance=(6+4*h[0],1+4*h[1])
assert balance==M
# b=n^3 h^2, p_far=n^3 h^3, p_far*b*L=1.
assert (6+5*h[0],1+5*h[1])==(0,0)
stats['critical_log_balance_controls']+=2
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
