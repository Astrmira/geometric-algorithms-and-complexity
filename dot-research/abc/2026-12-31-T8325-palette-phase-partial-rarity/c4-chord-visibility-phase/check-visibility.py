# Rational local transversality check for two concentric circles.
from fractions import Fraction as F
from itertools import product
def dot(a,b): return a[0]*b[0]+a[1]*b[1]
def sub(a,b): return (a[0]-b[0],a[1]-b[1])
def det(a,b): return a[0]*b[1]-a[1]*b[0]
def circle(t,r=F(1)):
    # Stereographic point and parameter derivative.
    den=1+t*t
    return ((r*(1-t*t)/den,2*r*t/den),
            (-4*r*t/(den*den),2*r*(1-t*t)/(den*den)))
def left(t):
    p,T=circle(t)
    return tuple(-v for v in p),tuple(-v for v in T)
grid=[F(i,200) for i in range(-4,5)]
checks=0
for a,b,c in product(grid,repeat=3):
    p,Tp=left(a); q,Tq=circle(b); z,Tz=circle(c,F(1,4))
    v=sub(q,p); w=sub(z,p)
    L2=dot(v,v)
    assert L2>0
    # Guard around the interior 5/8 of the chord, endpoints both transverse.
    assert F(1,3)*L2<dot(v,w)<F(2,3)*L2
    assert abs(det(v,Tp))>F(3)
    assert abs(det(v,Tq))>F(3)
    assert abs(det(v,Tz))>F(1,2)
    # Numerator of derivative in q parameter of det(v,z-p)/|v|.
    der=det(Tq,w)*L2-det(v,w)*dot(v,Tq)
    assert abs(der)>F(5)
    checks+=1
print("Exact transverse three-arc configurations:",checks)
