"""Exact arithmetic regression checks for uniform-middle.md."""
from fractions import Fraction as Q
from itertools import product


def scales():
    graph=ruled=large_h=0
    for g in range(4,17):
        r=Q(1,2**g)
        gamma=r*r
        delta=r**5
        for i in range(1,g):
            s=Q(1,2**i)
            for j in range(i+1,2*g):
                u=Q(1,2**j)
                for k in range(j,2*g):
                    m=Q(1,2**k)
                    M=min(s*s,m)
                    for e in {u/s,Q(1),min(4*u/s,Q(1))}:
                        A=delta*(1/s**4+1/(s*s*m)+e/m**2)
                        h2=A/(e*e)
                        assert M*M*h2<=3*delta/u
                        if u>=r or e==1:
                            assert M*M*h2<=3*gamma**2
                            graph+=1
                        else:
                            assert u*A/e<=3*gamma
                            ruled+=1
                            large_h+=h2>=1
    assert min(graph,ruled,large_h)>0
    print(f"scale tests: graph={graph} ruled={ruled} ruled-with-h>=1={large_h}")


def implicit():
    # X0=X1=1, X2=L. Equations
    # L=1+r^2(w^2+d^2), (L if rev else 1)d - B + e w^2 = c,
    # B=w for S, otherwise 1 if reversed and L if not reversed.
    # Choose the constant c at each site. Differentiate the two
    # implicit equations, verifying both exact residuals and scale.
    n=0
    for rev,scroll in product((0,1),repeat=2):
        for i in range(5,17):
            r=Q(1,2**i)
            for e,w in product((r,4*r),map(Q,(-1,0,1,2))):
                d=(w if scroll else 1)-e*w*w
                L=1+r*r*(w*w+d*d)
                a=d if rev else scroll-1
                b=L if rev else 1
                det=b+2*r*r*d*a
                assert det>Q(1,2)
                d1=(scroll-2*e*w-2*r*r*w*a)/det
                L1=2*r*r*(w+d*d1)
                assert a*L1+b*d1-scroll+2*e*w==0
                d2=(-2*rev*L1*d1-2*e-2*r*r*(1+d1*d1)*a)/det
                L2=2*r*r*(1+d1*d1+d*d2)
                assert a*L2+b*d2+2*rev*L1*d1+2*e==0
                assert abs(d2)<=10*e and abs(L2)<=20*r*e
                n+=1
    print("implicit derivative checks, C/S and reversals:",n)


def tangent():
    # Physical image on a deformed scroll with w as its free coordinate.
    n=0
    for i in range(2,11):
        s=Q(1,2**i)
        for j in range(i+2,i+9):
            u=Q(1,2**j)
            e=u/s
            def values(w):
                p=(s,u*w,u*(w-e*w*w))
                dp=(0,u,u*(1-2*e*w))
                L=sum(x*x for x in p)
                dL=2*sum(x*y for x,y in zip(p,dp))
                X=tuple(2*x/(1+L) for x in p)+((1-L)/(1+L),)
                DX=tuple((2*y*(1+L)-2*x*dL)/(1+L)**2
                         for x,y in zip(p,dp))+(-2*dL/(1+L)**2,)
                return X,DX
            for w0,step in product((Q(0),Q(1,2),Q(-1,3)),
                                  (Q(1),Q(-1,2),Q(1,2**j))):
                X0,DX=values(w0)
                X,_=values(w0+step)
                err=sum((x-y-step*z)**2 for x,y,z in zip(X,X0,DX))
                assert err<=(10*u*e*step**2)**2
                n+=1
    print("spherical tangent remainders:",n)


if __name__=="__main__":
    scales()
    implicit()
    tangent()
