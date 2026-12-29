#!/usr/bin/env python3
"""Explicit adjacent/nonadjacent pair ellipses with a narrow n−2-ratio palette."""
from fractions import Fraction as F
from itertools import combinations,product
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def roots_nonadj(t,i,j):
    s=i+j;m=s//2;delta=(4*m+1)-2*s
    exps=[12*i-4+3*delta,12*i+4+3*delta,12*j-4+3*delta,12*j+4+3*delta]
    assert sorted(set(exps))==exps and delta in (-1,1)
    assert sum(exps)==12*(4*m+1)
    return m,[t**u for u in exps]
def snapped(n,w):
    t=1+w/(2000*n);q=t**12
    P=[(q**i,q**(-i)) for i in range(1,n+1)]
    poly=[];ratios=set()
    for i,j in combinations(range(1,n+1),2):
        if j==i+1:
            m=2;r=t**(-12*(4*m+1))
            l=t**(12*i-4);u=t**(12*j+4)
            roots=[F(-1),-1/(r*l*u),l,u]
        else:
            m,roots=roots_nonadj(t,i,j);r=t**(-12*(4*m+1))
        ratios.add(r)
        p=[r]
        for z in roots:p=mul(p,[-z,F(1)])
        assert p[0]==1 and p[4]==r
        d,e,c=p[1:4]
        h=-c/(2*r);v=-d/2;R=r*h*h+v*v-e
        assert R>0
        poly.append((i,j,r,h,v,R,c,d,e))
    assert len(ratios)==n-2
    assert max(ratios)/min(ratios)<(1+w)**2
    gap=None;Lip=F(0);signs=0
    def test(XY,row):
        i,j,r,h,v,R,c,d,e=row;x,y=XY
        return r*(x-h)**2+(y-v)**2-R
    for row in poly:
        i,j,r,h,v,R,c,d,e=row
        Lip=max(Lip,6*r+6+abs(c)+abs(d))
        for k,p in enumerate(P,1):
            val=test(p,row)
            assert val!=0 and (val<0)==(k==i or k==j)
            gap=abs(val) if gap is None else min(gap,abs(val));signs+=1
    mingap=min(Q[0]-p[0] for p,Q in zip(P,P[1:]))
    B=0
    while F(1,2**B)>=min(gap/(4*Lip),mingap/4):B+=1
    def round_down(x):return F((x*2**B).__floor__(),2**B)
    S=[tuple(round_down(x) for x in p) for p in P]
    assert len(set(S))==n
    true=0
    for row in poly:
        i,j,*_=row
        for k,p in enumerate(S,1):
            val=test(p,row)
            assert val!=0 and (val<0)==(k==i or k==j)
            assert abs(val)>=gap/2
            true+=val<0;signs+=1
    bits=max(max(abs(x.numerator).bit_length(),x.denominator.bit_length()) for p in S for x in p)
    print("n",n,"width",w,"fixed ratios",len(ratios),"exact pre/post physical signs",signs,"after true",true,"rounded bits",bits)
    return signs,true
total=[0,0]
for n,w in product([4,7,16,32],[F(1,8),F(1,65536)]):
    r=snapped(n,w);total=[x+y for x,y in zip(total,r)]
print("TOTAL",total)
