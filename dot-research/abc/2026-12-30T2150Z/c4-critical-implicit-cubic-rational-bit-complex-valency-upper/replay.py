#!/usr/bin/env python3
from fractions import Fraction as F
import sympy as S
from itertools import combinations
from math import comb
x=S.symbols('x')
def pairdist2(a,b):return (a[0]-b[0])**2+(a[1]-b[1])**2
def primitive(poly):
    q=S.Poly(poly,x,domain=S.QQ)
    return q.clear_denoms()[1].primitive()[1]
total=[0,0,0]
for k in [3,8,16,32]:
    d=F(1,2**k)
    roots=[(F(0),F(0)),(d,F(0)),(F(1),F(0)),(F(1)+d,F(0)),
           (F(1,2),d),(F(1,2),-d)]
    fac=x*(x-S.Rational(d))*(x-1)*(x-S.Rational(1+d))*((x-S.Rational(1,2))**2+S.Rational(d*d))
    Q=primitive(fac*(x-S.Rational(d))**2)
    sf=primitive(Q.sqf_part().as_expr());D=sf.degree();A=abs(int(sf.LC()));H=max(abs(int(c)) for c in Q.all_coeffs());M=H+1
    disc=abs(int(sf.discriminant()));assert disc>=1
    # Universal exact separation formula from the nonzero integer discriminant.
    rho=F(1,A**(D-1)*(2*M)**(comb(D,2)-1))
    pairs=list(combinations(roots,2))
    prod=F(A**(2*D-2))
    for a,b in pairs:
        dd=pairdist2(a,b)
        assert dd>=rho*rho
        prod*=dd;total[0]+=1
    assert prod==disc
    # Intervals with rational endpoints, including roots as endpoints and nearby-but-not-root endpoints.
    for left,right in [(F(0),F(1)),(d/2,F(1)),(F(0),1-d/2)]:
        den=max(left.denominator,right.denominator)
        Hsf=max(abs(int(c)) for c in sf.all_coeffs())
        K=max(F(M),abs(left),abs(right),F(1))
        endpoint=F(1,den**D*D*D*Hsf*K**D)
        theta=min(F(1),rho/2,endpoint)
        ins=[]
        for u,v in roots:
            if v!=0:assert abs(v)>=theta
            elif u<left:assert left-u>=theta
            elif u>right:assert u-right>=theta
            else:ins.append(u)
            total[1]+=1
        ins=sorted(ins)
        gaps=[]
        prev=left
        for u in ins:
            l=max(left,u-theta/10);r=min(right,u+theta/10);assert l<r
            if prev<l:gaps.append((prev,l))
            prev=r
            mid=(l+r)/2
            assert abs(mid-u)+(r-l)<theta/3
            assert all(pairdist2((u,F(0)),z)>=theta*theta for z in roots if z!=(u,F(0)))
        if prev<right:gaps.append((prev,right))
        for l,r in gaps:
            for u,v in roots:
                off=l-u if u<l else u-r if u>r else F(0)
                assert off*off+v*v>=theta*theta/100
                total[2]+=1
    print("root separation exponent",k,"squarefree degree",D,"real exceptional fills checked")
print("TOTAL pairwise discriminant / root or endpoint / remaining interval inequalities",total)
