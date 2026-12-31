#!/usr/bin/env python3
from math import gcd,isqrt
from fractions import Fraction as F
from collections import Counter
def enum(m):
    mask=(1<<m)-1;inv2=(m+1)//2
    pre=[[tuple(1<<(z%m) for z in (y,x+y,x-y,x+2*y,2*x+y)) for y in range(m)] for x in range(m)]
    DD=sorted([(i*i+i*j+j*j,i,j) for i in range(-m,m+1) for j in range(m+1) if gcd(i,j)==1 and (j>0 or i>0) and i*i+i*j+j*j<m*m])
    P=[0]+[-1]*(m-1);counts=Counter();fail=Counter()
    shifts=[(x%m,(-x)%m,(-inv2*x)%m,(-2*x)%m) for x in range(m)]
    def rol(v,k):return ((v<<k)|(v>>(m-k)))&mask
    def perm(v,f):
        z=0
        while v:
            w=v&-v;i=w.bit_length()-1;z|=1<<f[i];v^=w
        return z
    R=[(-i)%m for i in range(m)];H=[(i*inv2)%m for i in range(m)]

    for x in range(m):
        a,b,c,d=shifts[x]
        for r in range(m):
            one=1<<r
            assert rol(one,b)==1<<((r-x)%m)
            assert rol(perm(one,R),a)==1<<((x-r)%m)
            assert rol(perm(one,H),c)==1<<((r-x)*inv2%m)
            assert rol(one,d)==1<<((r-2*x)%m)
    delta=F(1,1000*m);W=10**15
    u=F(1,2)-delta/4;h=F(isqrt(3*W*W//4)+1,W)*(1+delta/2)
    assert h*h>F(3,4) and h*h< F(3,4)*(1+delta)**2 and u*u+h*h>=1
    def physical(P,i,j,g):
        pts=[(F(x,m)+((x%3)-1)*delta if x else F(0),F(P[x],m)+((P[x]%3)-1)*delta if x else F(0)) for x in range(m)]
        assert len(set(pts))==m
        z=sorted(set((i*y-j*x)%1 for x,y in pts))
        gap=max([b-a for a,b in zip(z,z[1:])]+[1+z[0]-z[-1]])
        assert gap>=F(g,m)-4*delta*(abs(i)+abs(j))
        l2=(i+j*u)**2+(j*h)**2;eff=m*m*h*gap*gap/(4*l2)
        assert eff*eff>F(3,64)*(1+delta)**2
    def rec(xs,uy,up,um,uh,ud):
        counts['nodes']+=1
        if not xs:
            counts['all']+=1
            counts['aff']+=all(P[x]==P[1]*x%m for x in range(m))
            for l2,i,j in DD:
                z=sorted(set((i*P[x]-j*x)%m for x in range(m)))
                g=max([b-a for a,b in zip(z,z[1:])]+[m+z[0]-z[-1]])
                lower=g-F(abs(i)+abs(j),250)
                if lower>0 and lower*lower>l2*(1+F(11,1000*m))**2:
                    fail[l2]+=1;physical(P,i,j,g);counts['physical']+=1;break
            else:raise AssertionError((m,P))
            return True
        ru=perm(um,R);hu=perm(uh,H)
        best=None;xw=0;bits=xs
        while bits:
            q=bits&-bits;x=q.bit_length()-1;bits^=q
            a,b,c,d=shifts[x]
            avail=mask^(uy|rol(up,b)|rol(ru,a)|rol(hu,c)|rol(ud,d))
            n=avail.bit_count()
            if n==0:return True
            if best is None or n<best:
                best=n;xw=x;vs=avail
                # Do not break at n=1: another domain may be empty.
        x=xw
        while vs:
            q=vs&-vs;y=q.bit_length()-1;vs^=q
            assert all(not(a&b) for a,b in zip((uy,up,um,uh,ud),pre[x][y]))
            P[x]=y;v=pre[x][y]
            if not rec(xs^(1<<x),uy|v[0],up|v[1],um|v[2],uh|v[3],ud|v[4]):return False
        P[x]=-1
        return True
    done=rec(mask^1,1,1,1,1,1)

    bank={7:(13,2,2,{7:2}),11:(71,6,6,{7:6}),13:(421,34,8,{7:32,13:2}),17:(2853,12,12,{7:6,13:6}),19:(18665,128,14,{7:120,13:6,19:2}),23:(788053,18,18,{7:6,13:6,19:6})}
    n,a,b,f=bank[m]
    assert done and counts['nodes']==n and counts['all']==a and counts['aff']==b and dict(fail)==f and counts['physical']==a
    print(m,'done',done,counts,'failure norms',fail,flush=True)


import sympy as s
x,y=s.symbols('x y')
assert s.expand((x+y)**2+(x-y)**2-2*x*x-2*y*y)==0
assert s.expand(-9*(x+y)**4+(x-y)**4+(x+2*y)**4+(2*x+y)**4-9*x**4-9*y**4)==0
for m in range(2,601):
    S1=sum(range(m));S2=sum(i*i for i in range(m));S4=sum(i**4 for i in range(m))
    if m%2==0:assert S1%m
    if m%3==0:assert (2*S2)%m
    if m%5==0:assert (24*S4)%m
print('exact integer power identities and modular obstructions for all factors 2,3,5 in m<=600 checked',flush=True)
for m in (7,11,13,17,19,23):enum(m)
