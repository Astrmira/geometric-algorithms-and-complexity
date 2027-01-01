#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from math import isqrt,ceil
from random import Random
rng=Random(20270101)
def ev(p,x): return sum(c*x**i for i,c in enumerate(p))
def nearest(x):
    y=x+F(1,2); return y.numerator//y.denominator
def sqrt_near(r):
    n=isqrt(r.numerator//r.denominator)
    assert n*n<=r<(n+1)**2
    return n+int((n+F(1,2))**2<=r)
def patch(rows,polys,t,u):
    pts=[]; es=[]
    for x,y in rows:
        z=t*x; d=1+z*z
        pts.append(((1+2*z-z*z)/d,(1-2*z-z*z)/d+u*t**3*y))
    for c0,c1,c2,c3 in polys:
        H0=t**3*c0+t*c2/2+c3/8
        Hx=t*t*c1/4-t*c2/4+c3/8
        Hy=-t*t*c1/4-t*c2/4-c3/8
        A=1+u*c3/4; h=u*Hx/A; k=u*Hy
        K=2+2*u*H0+A*h*h+k*k
        assert A>0 and K>0
        es.append((h,k,A,K))
    return pts,es
def table():
    X=sorted(F(x,13) for x in rng.sample(range(1,12),6))
    P=[(F(rng.randrange(-3,4),5),F(rng.randrange(-5,6),7),F(rng.randrange(-4,5),5),-F(j+1)) for j in range(4)]
    rows=[]
    for x in X:
        y=ev(rng.choice(P),x)+F(rng.choice((-1,1)),19)
        while any(y==ev(p,x) for p in P): y+=F(1,361)
        rows.append((x,y))
    m=max(10,ceil(max(abs(c) for p in P for c in p)),ceil(max(max(abs(x),abs(y)) for x,y in rows)),
          ceil(1/min(abs(y-ev(p,x)) for x,y in rows for p in P)),
          ceil(1/min(abs(x-xx) for i,(x,y) in enumerate(rows) for xx,yy in rows[i+1:])))
    return rows,P,m
def sign(e,p):
    h,k,a,b=e; x,y=p
    return b*b*(x-h)**2+a*a*(y-k)**2-a*a*b*b
counts=dict(banks=0,copies=0,points=0,ellipses=0,local_signs=0,cross_signs=0,box_checks=0)
for _ in range(5):
    rows,P,m=table(); truth=[[y<ev(p,x) for p in P] for x,y in rows]
    for J in (1,10**4,10**12):
      # One base box side depends on width and original hard-table
      # precision, not on the number of copies.
      w=F(1,J); L=2*J*m**64
      t=F(1,m**12); u=w/m**12; lam=F(L,4)
      pts,es=patch(rows,P,t,u)
      ip=[(nearest(lam*x),nearest(lam*y)) for x,y in pts]
      iq=[(nearest(lam*h),nearest(lam*k),sqrt_near(lam*lam*K/A),sqrt_near(lam*lam*K)) for h,k,A,K in es]
      assert len(set(ip))==len(ip)
      assert all(max(abs(x),abs(y))<L for x,y in ip)
      assert all(max(abs(h)+a,abs(k)+b)<L and 0<b<a<=L and F(a,b)<1+w for h,k,a,b in iq)
      for copies in (1,5,13,37):
        q=isqrt(copies-1)+1
        # All translations have coordinates bounded by 3L(q-1),
        # and the base boxes are strictly inside [-L,L]^2.
        M=4*L*q
        T=[(3*L*(j%q),3*L*(j//q)) for j in range(copies)]
        pbank=[(j,x+tx,y+ty) for j,(tx,ty) in enumerate(T) for x,y in ip]
        ebank=[(j,h+tx,k+ty,a,b) for j,(tx,ty) in enumerate(T) for h,k,a,b in iq]
        assert len({(x,y) for _,x,y in pbank})==len(pbank)
        assert len({(h,k,a,b) for _,h,k,a,b in ebank})==len(ebank)
        for j,x,y in pbank:
            assert max(abs(x),abs(y))<=M
            counts["box_checks"]+=1
        for j,h,k,a,b in ebank:
            assert max(abs(h),abs(k),a,b)<=M and F(a,b)<1+w
            counts["box_checks"]+=1
        for ii,(j,x,y) in enumerate(pbank):
          for ei,(l,h,k,a,b) in enumerate(ebank):
            sig=sign((h,k,a,b),(x,y))
            if j==l:
                assert sig!=0 and (sig<0)==truth[ii%len(ip)][ei%len(iq)]
                counts["local_signs"]+=1
            else:
                assert sig>0
                counts["cross_signs"]+=1
        assert F(M,L)==4*q and q*q>=copies
        counts["banks"]+=1;counts["copies"]+=copies
        counts["points"]+=len(pbank);counts["ellipses"]+=len(ebank)
print("square-root full-coordinate budget MATCH")
for k,v in counts.items(): print(k,v)
