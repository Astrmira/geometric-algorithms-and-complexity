#!/usr/bin/env python3
"""Exact maximal tangent placement and positive-root slice controls."""
from fractions import Fraction as F
from itertools import product
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def mul(a,b,D):
    x,y=a;z,w=b
    return (x*z+y*w*D,x*w+y*z)
def sc(c,a):return tuple(c*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sign(a,D):
    x,y=a
    if x==0:return (y>0)-(y<0)
    if y==0:return (x>0)-(x<0)
    if x*y>0:return (x>0)-(x<0)
    v=x*x-y*y*D
    if v==0:return 0
    return ((x>0)-(x<0))*((v>0)-(v<0))

ps=(F(8,7),F(3,2),F(5,3),F(7,4),F(19,10),F(63,32))
normals=sorted(set(circle(F(i,16)) for i in range(0,17)))
U=sorted(set(circle(F(i,16)) for i in range(-20,21))|{(F(-1),F(0))})
fits=fail=tipfail=actual=roots=0
for p in ps:
    q=p-1; m=p.numerator; n=p.denominator
    for r in (F(1001,1000),F(11,10),F(3,2),F(2),F(3)):
        L=r**(2*m);H=r**(2*(m-n))
        assert L>H>1
        a=H**4/L**2;b=H**2
        assert 0<a<1<b
        # Positive root encoded by w, rather than approximating its d.
        w=(b-1)/(b-a);eps=1-w
        assert q<w<1
        assert w*a+eps*b==1
        # At the true shared tangent, normal squared components n_x²,n_y².
        nx2=w*a;ny2=eps*b
        assert nx2+ny2==1 and nx2<q
        assert -(3-(2*p-1))*nx2+((2*p-1)-1)*ny2>0
        # In normalized smaller coordinates p_y^2==n_y^2, center y=0.
        assert H*H*eps==ny2
        cx2=w*(L-H*H/L)**2
        # In original larger coordinates center is x0*(1-H²/L²)
        # and H²/L²=r^(-4*n) (d=n log r).
        assert cx2/L**2==w*(1-r**(-4*n))**2
        roots+=1
        for x,y in normals:
            w=x*x
            P=(L*x,H*y);Q=(x/L,y/H)
            D=Q[0]**2+Q[1]**2
            ok=H**4*D>=1
            assert ok==(w*a+(1-w)*b>=1)
            if ok:
                fits+=1
                for u,v in U:
                    X=(P[0]+u,-Q[0]/D);Y=(P[1]+v,-Q[1]/D)
                    power=add(sc(1/L**2,mul(X,X,D)),sc(1/H**2,mul(Y,Y,D)))
                    assert sign(add(power,(F(-1),F(0))),D)<=0;actual+=1
            elif y:
                # Reflected ellipse contact lies inside tangent unit disk:
                # p'_x−center_x = n_x; p'_y−center_y = -2p_y+n_y.
                X=(F(0),Q[0]/D);Y=(-2*P[1],Q[1]/D)
                dist=add(mul(X,X,D),mul(Y,Y,D))
                assert sign(add(dist,(F(-1),F(0))),D)<0
                fail+=1
            else:
                assert H**2/L<1
                tipfail+=1
print("Exact positive-root slices",roots,"fitting contacts",fits,
      "strict reflected-point violations",fail,"tip curvature violations",tipfail,
      "physical tangent-disk boundary checks",actual)
print("All exact tangent-inscribed affine ellipse controls passed.")
