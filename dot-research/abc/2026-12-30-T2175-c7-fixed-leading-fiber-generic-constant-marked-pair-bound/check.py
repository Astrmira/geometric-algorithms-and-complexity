#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from random import Random
from collections import Counter
import math,json

def signatures(P):
    out={}
    for i,j in combinations(range(len(P)),2):
        A,B,C=[x-y for x,y in zip(P[j],P[i])]
        if not A:continue
        b,c=F(B,A),F(C,A)
        out[i,j]=(b,2*b*b/3-2*c,c)
    return out

def bad(P):
    S=signatures(P);good=set();global_coll=0
    for e,(b,nu,c)in S.items():
        if nu and all(b!=b1 and nu!=nu1 and nu!=3*nu1 and nu1!=3*nu
                      for e1,(b1,nu1,c1)in S.items()if e1!=e and set(e)&set(e1)):
            good.add(e)
    for (e,(b,n,c)),(f,(d,m,g))in combinations(S.items(),2):
        if b==d or n==m:global_coll+=1
    return S,good,global_coll
def main():
    st=Counter()
    P=[(0,0,0),(1,1,3),(3,4,2),(4,5,5)]
    S,G,C=bad(P)
    assert len(G)==6 and C>0
    st["explicit_star_good_global_collision"]=C
    rng=Random(12836)
    for N in range(4,15):
        for rep in range(10):
            A=rng.sample(range(-100,101),N)
            P=[(a,rng.randrange(-100,101),rng.randrange(-100,101))for a in A]
            S,G,C=bad(P);st["banks"]+=1;st["comparison_colors"]+=len(S);st["good_colors"]+=len(G)
            for e,(b,nu,c)in S.items():
                # Discriminant of monic cubic as a quadratic in its constant term.
                l=18*b*c-4*b**3;d=b*b*c*c-4*c**3
                z=l*l+108*d
                assert z==16*(b*b-3*c)**3 and (z==0)==(nu==0)
                st["critical_divisor_discriminants"]+=1
            vec={e:tuple((1 if k==e[0] else -1 if k==e[1] else 0)for k in range(N))for e in S}
            for e,f in combinations(S,2):
                a,b=vec[e],vec[f]
                assert any(a[i]*b[j]-a[j]*b[i] for i,j in combinations(range(N),2))
                st["private_divisor_linearity"]+=1
    for rep in range(300):
        a,b,c=sorted(rng.sample(range(-100,101),3));mu=F(a+b+c,3)
        nu=sum((z-mu)**2 for z in (a,b,c))
        assert (a-b)**2+(b-c)**2+(c-a)**2==3*nu
        for i,j in combinations([a,b,c],2):
            m=F(i+j,2);w=j-i
            assert nu==6*(m-mu)**2+F(w*w,2)
            reflected=[2*mu-z for z in (a,b,c)]
            q=2*mu-m
            f=lambda z:math.prod(z-v for v in (a,b,c))
            g=lambda z:math.prod(z-v for v in reflected)
            assert f(m)==-g(q)
            st["moment_and_reflection"]+=1
        st["cyclic_gap_norm"]+=1
    lines=[{(1,0),(2,0)},{(0,1),(0,2)},{(1,1),(2,2)},{(1,2),(2,1)}]
    for ma,mb in product(range(1,4),repeat=2):
        a={x for k,x in enumerate(sorted(lines[0]))if ma>>k&1}
        b={x for k,x in enumerate(sorted(lines[1]))if mb>>k&1}
        for i,j in product(range(4),repeat=2):
            if a|b<=lines[i]|lines[j]:assert {i,j}=={0,1}
            st["cyclic_character_axes"]+=1
    for n in range(1,51):
        assert sum(math.comb(n,k)*27**k*2**(n-k)for k in range(n+1))==29**n
        st["sample_degree_budgets"]+=1
    print(json.dumps(dict(st),indent=2,sort_keys=True))
if __name__=="__main__":main()
