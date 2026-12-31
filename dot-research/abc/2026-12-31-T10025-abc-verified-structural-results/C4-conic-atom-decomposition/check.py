from fractions import Fraction as F
from itertools import product,combinations
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def rot(a):return -a[1],a[0]
def mat(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def rank1(a):return a[0]**2,a[0]*a[1],a[1]**2
def conv(P):
    assert all(det(sub(P[(i+1)%len(P)],P[i]),sub(P[(i+2)%len(P)],P[(i+1)%len(P)]))>0 for i in range(len(P)))
    # Each edge is strictly supporting for all other vertices.
    assert all(det(sub(P[(i+1)%len(P)],P[i]),sub(w,P[i]))>0 for i in range(len(P)) for j,w in enumerate(P) if j not in (i,(i+1)%len(P)))
def extrema(Q,a,b,P):
    c=sub(b,a);z=rot(c);den=dot(c,c)
    cc,cz,zz=mat(Q,c,c),mat(Q,c,z),mat(Q,z,z)
    hi=[];lo=[]
    for w in P:
        if w in (a,b):continue
        d=(w[0]-(a[0]+b[0])/2,w[1]-(a[1]+b[1])/2)
        X,Y=dot(d,c),dot(d,z);assert Y
        D=-zz*Y-2*cz*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(D)
    return max(hi),min(lo)
windows=0;extended=0;outside=0;full_signs=0;convex=0
for kind in ("parabola","hyperbola"):
    for h in (F(1,200),F(1,500),F(1,1000)):
        if kind=="parabola":
            f=lambda t:(t,t*t)
            p,q=F(-1,3),F(1,4)
            far=[F(-1),F(-3,4),F(0),F(3,4),F(1)]
            extras=[(F(13,10),F(2)),(F(0),F(3)),(F(-13,10),F(2))]
        else:
            f=lambda t:(t,1/t)
            p,q=F(5,4),F(7,4)
            far=[F(1),F(11,10),F(3,2),F(19,10),F(2)]
            extras=[(F(23,10),F(3,2)),(F(7,5),F(2)),(F(7,10),F(9,5))]
        guards=[p-h,p+h,q-h,q+h]
        P=[f(t) for t in sorted(set(far+guards+[p,q]))]
        full=P+extras
        conv(full);convex+=1
        a,b=f(p),f(q); G=[f(t) for t in guards]
        if kind=="parabola":
            inds=[p+q+h*F(i,4) for i in range(-5,6)]
            qs=[(rank1((-I,F(1))), abs(I-p-q)<h) for I in inds]
        else:
            zs=[p*q*(1+h*F(i,8)) for i in range(-12,13)]
            qs=[(rank1((F(1),z)),(p-h)*p*(q-h)*q<z*z<(p+h)*p*(q+h)*q) for z in zs]
        for Q,inside in qs:
            u,l=extrema(Q,a,b,P)
            assert (u<l)==inside
            windows+=1
            if not inside:
                outside+=1;continue
            Uf,Lf=extrema(Q,a,b,full);Ug,Lg=extrema(Q,a,b,G)
            assert (Uf,Lf)==(Ug,Lg)==(u,l) and Uf<Lf
            extended+=1;full_signs+=len(full)-2
def circle(t):
    if t is None:return (F(-1),F(0))
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
for h in (F(1,200),F(1,500),F(1,1000)):
    p,q=F(-1,3),F(1,2)
    guards=[p-h,p+h,q-h,q+h]
    ts=sorted(set([F(-3),F(-1),F(0),F(1),F(3),p,q]+guards))+[None]
    P=[circle(t) for t in ts]
    full=[]
    for t in ts:
        w=circle(t)
        if t in (F(-3),F(3)):
            k=1+h*h;w=(k*w[0],k*w[1])
        full.append(w)
    conv(full);convex+=1
    a,b=circle(p),circle(q);c=sub(b,a);n=rot(c);G=[circle(t) for t in guards]
    for k in range(-12,13):
        s=F(k,16)*h
        axis=(n[0]+s*c[0],n[1]+s*c[1]);Q=rank1(axis)
        u,l=extrema(Q,a,b,P);windows+=1
        if not u<l:outside+=1;continue
        Uf,Lf=extrema(Q,a,b,full);Ug,Lg=extrema(Q,a,b,G)
        assert (Uf,Lf)==(Ug,Lg)==(u,l) and Uf<Lf
        extended+=1;full_signs+=len(full)-2
# Hyperbola opposite branch is strictly outside every correct inward tangent at positive branch.
branch=0
for p,q in product((F(1,2),F(1),F(2),F(5)),(F(-1,2),F(-1),F(-2),F(-5))):
    tangent_y=2/p-q/(p*p)
    assert 1/q<tangent_y
    branch+=1
print("MATCH",windows,extended,outside,full_signs,convex,branch)
