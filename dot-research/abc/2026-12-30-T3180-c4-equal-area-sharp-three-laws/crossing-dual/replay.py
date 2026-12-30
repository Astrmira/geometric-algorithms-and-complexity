from fractions import Fraction as Q
from itertools import product

def unit(q):
    return (1-q*q)/(1+q*q), 2*q/(1+q*q)
def add(p,q):return tuple(x+y for x,y in zip(p,q))
def sub(p,q):return tuple(x-y for x,y in zip(p,q))
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def point(a,b,q):
    c,s=unit(q);return a*c,b*s
def tangent(a,b,q):
    c,s=unit(q);return -a*s,b*c
def rot_for(a,b,q):
    v=tangent(a,b,-q);w=tangent(a,b,q)
    V=dot(v,v)
    c=dot(v,w)/V;s=(v[0]*w[1]-v[1]*w[0])/V
    assert c*c+s*s==1
    return c,s
def rot(p,cs):
    c,s=cs;x,y=p;return c*x-s*y,s*x+c*y
def unrot(p,cs):
    c,s=cs;return rot(p,(c,-s))
def val(a,b,cs,center,q):
    x,y=unrot(sub(point(a,b,q),center),cs)
    return x*x/(a*a)+y*y/(b*b)-1

def poly(a,b,cs,z):
    # numerator under parameter q, squared common denominator 1+q^2.
    c,s=cs
    P=[a-z[0],Q(0),-a-z[0]]
    R=[-z[1],2*b,-z[1]]
    u=[c*x+s*y for x,y in zip(P,R)]
    v=[-s*x+c*y for x,y in zip(P,R)]
    out=[Q(0)]*5
    for i,j in product(range(3),repeat=2):
        out[i+j]+=u[i]*u[j]/(a*a)+v[i]*v[j]/(b*b)
    out[0]-=1;out[2]-=2;out[4]-=1
    return out
def shift(p,q):
    from math import comb
    return [sum(p[j]*comb(j,i)*q**(j-i) for j in range(i,len(p))) for i in range(len(p))]
local=jets=actual=0
for a,b in [(Q(2),Q(1)),(Q(5,3),Q(1)),(Q(17,5),Q(7,4))]:
 for q in [Q(1,3),Q(1,5),Q(2,3)]:
    cs=rot_for(a,b,q)
    c0=sub(point(a,b,q),rot(point(a,b,-q),cs))
    j=shift(poly(a,b,cs,c0),q)
    assert j[:3]==[0]*3 and j[3]!=0
    jets+=1
    for d in [3,5,8,11]:
        h=Q(1,10**d)
        found=None
        for v in [Q(1,10000),Q(1,1000),Q(1,100),Q(1,10),Q(1),Q(10),Q(100)]:
         for sign in [1,-1]:
            delta=sign*v*h*h
            z=sub(point(a,b,q),rot(point(a,b,-q+delta),cs))
            xx=[q-h,q-h/100,q+h/100,q+h]
            vv=[val(a,b,cs,z,t) for t in xx]
            if all(x*y<0 for x,y in zip(vv,vv[1:])):
                found=(v,sign)
                assert val(a,b,cs,z,q)==0
                assert shift(poly(a,b,cs,z),q)[1]!=0
                local+=3
                break
         if found:break
        assert found
        actual+=1

# Independently sample actual unequal-shape equal-area ellipses against the unit circle.
# For q-circle roots isolate all real roots by exact rational Sturm intervals.
import sympy as sp
from random import Random
u=sp.symbols('u')
rand=Random(57291)
stocks=isolated=quadruples=pair_controls=0
for lam in [Q(101,100),Q(5,4),Q(2),Q(4),Q(9),Q(16)]:
    for k in range(36):
        # Rational squared semiaxes 1/lam, lam; area pi.
        dx=Q(rand.randrange(-10,11),rand.choice([13,23,37]))
        dy=Q(rand.randrange(-10,11),rand.choice([13,23,37]))
        P=[1-dx,Q(0),-1-dx]
        R=[-dy,Q(2),-dy]
        coeff=[Q(0)]*5
        for i,j in product(range(3),repeat=2):
            coeff[i+j]+=lam*P[i]*P[j]+R[i]*R[j]/lam
        coeff[0]-=1;coeff[2]-=2;coeff[4]-=1
        p=sp.Poly(sum(sp.Rational(c.numerator,c.denominator)*u**j for j,c in enumerate(coeff)),u)
        assert p.degree()<=4
        if p.degree()!=4 or sp.gcd(p,p.diff()).degree()>0:continue
        boxes=p.intervals(eps=sp.Rational(1,100000))
        assert all(m==1 for (x,y),m in boxes)
        stocks+=1;isolated+=len(boxes)
        if len(boxes)!=4:continue
        quadruples+=1
        pts=[]
        for (x,y),m in boxes:
            X,Y=Q(x),Q(y)
            mid=(X+Y)/2
            pts.append((unit(mid),Y-X)) # point error <= 2*(Y-X)/2 due ||p'(q)||<=2
        # kappa=lam is a valid original cap; use arc span 1/kappa.
        # A pair of midpoint chord length > 1/kappa + both errors excludes clustered arc.
        ok=False
        for i,j in product(range(4),repeat=2):
            p,e=pts[i];r,f=pts[j]
            chord2=dot(sub(p,r),sub(p,r))
            if chord2>(1/lam+e+f)**2:ok=True
            pair_controls+=1
        assert ok

# Bound proof arithmetic, no approximate angles.
algebra=0
for L in [Q(101,100),Q(2),Q(3),Q(16),Q(10**10)]:
    q=(L-1/L)/2;t=(L+1/L)/2
    assert 3*q-(t-1+4*q*q/L)==1-L**-3
    assert (1-L**-3)/q>2/L
    for z in [Q(0),Q(1,100),Q(1),Q(9,4)]:
        assert z/2+z**3/288<2
        algebra+=1

# Actual loss of area equality: positive conic with four intersections arbitrarily
# close to (1,0), same bounded aspect sqrt(2), but strictly smaller area.
counter=0
for n in [2,5,10,20]:
    eta=Q(1,10**n)
    A=B=Q(2)
    d=A*(2-3*eta)/2
    c=A*(1-3*eta+2*eta*eta)-B
    minimum=c-d*d/(A+B)
    assert minimum<0
    scale=-1/minimum
    # Q physical diag(scale*(A+B),scale*B).
    assert (scale*(A+B))/(scale*B)==2
    assert scale*scale*(A+B)*B!=1
    # x0 and x1 each give two distinct +/-sqrt(1-x^2).
    for x in [1-eta,1-2*eta]:
        y2=1-x*x
        assert y2>0 and (A+B)*x*x+B*y2-2*d*x+c==0
        assert 2*(1-x)<=4*eta
        counter+=2
print('actual third-contact jets',jets,'arbitrarily-small 3-crossing pairs',actual,'sign-certified local crossings',local)
print('actual regular equal-area stocks',stocks,'exact isolated real circle roots',isolated,'four-root geometric stocks',quadruples,'certified chord control pairs',pair_controls)
print('exact area-bound arithmetic controls',algebra,'actual unequal-area clustered intersections',counter,'ALL PASS')
