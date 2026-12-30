from fractions import Fraction as Q
from itertools import product
import sympy as sp

def unit(z):return (1-z*z)/(1+z*z),2*z/(1+z*z)
def cmul(p,q):return p[0]*q[0]-p[1]*q[1],p[0]*q[1]+p[1]*q[0]
def cpow(p,n):
    a=(Q(1),Q(0))
    for i in range(n):a=cmul(a,p)
    return a
def add(p,q):return p[0]+q[0],p[1]+q[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def mul(P,R):
    out=[Q(0)]*(len(P)+len(R)-1)
    for i,j in product(range(len(P)),range(len(R))):out[i+j]+=P[i]*R[j]
    return out
def poladd(P,R,a=Q(1),b=Q(1)):
    z=[Q(0)]*max(len(P),len(R))
    for i,p in enumerate(P):z[i]+=a*p
    for i,p in enumerate(R):z[i]+=b*p
    return z
def polpow(P,n):
    R=[Q(1)]
    for _ in range(n):R=mul(R,P)
    return R
def cpolmul(P,R):
    x,y=P;u,v=R
    return poladd(mul(x,u),mul(y,v),1,-1),poladd(mul(x,v),mul(y,u))
def cpowpoly(P,n):
    R=([Q(1)],[Q(0)])
    for _ in range(n):R=cpolmul(R,P)
    return R
z=sp.symbols('z')
X=[Q(1),Q(0),Q(-1)];Y=[Q(0),Q(2),Q(0)];D=[Q(1),Q(0),Q(1)]
def hpoint(n,m,e):
    c,s=n;re,im=cpow(n,m)
    h=1+e*re;hp=-m*e*im;rad=1-(m*m-1)*e*re
    p=(h*c-hp*s,h*s+hp*c)
    assert dot(p,n)==h and rad>0
    return p,hp
def gap_at(n,p,t,rot,m,e):
    c,s=rot;z0=cmul((c,-s),n)
    return 1+e*cpow(z0,m)[0]+dot((t[0]-p[0],t[1]-p[1]),n)
def gap_poly(p,t,rot,m,e):
    c,s=rot
    XR=poladd(X,Y,c,s);YR=poladd(X,Y,-s,c)
    Pm=cpowpoly((XR,YR),m)[0]
    Lin=poladd(X,Y,t[0]-p[0],t[1]-p[1])
    N=poladd(poladd(polpow(D,m),Pm,1,e),mul(Lin,polpow(D,m-1)))
    return sp.Poly(sum(sp.Rational(x.numerator,x.denominator)*z**i for i,x in enumerate(N)),z)

banks=positive=negative=tests=near=area_controls=geom=0
for m in [3,4,5]:
    e=Q(1,4*(m*m-1))
    assert 1-(m*m-1)*e>0
    # Exact area = pi*[1-(m^2-1)eps^2/2]; positive true smooth convex body.
    af=1-Q(m*m-1,2)*e*e
    assert af>0
    area_controls+=1
    N=[unit(Q(i,7)) for i in range(-35,36,2)]+[(Q(-1),Q(0))]
    for v,omega in [((Q(1),Q(0)),Q(0)),((Q(0),Q(0)),Q(1)),((Q(1,3),Q(-2,5)),Q(3,7)),((Q(-4,9),Q(1,5)),Q(-5,6))]:
        assert v!=(0,0) or omega!=0
        tests0=[]
        for n in N:
            p,hp=hpoint(n,m,e);geom+=1
            g=dot(v,n)-omega*hp
            if g:tests0.append((n,p,g))
        assert any(g>0 for n,p,g in tests0) and any(g<0 for n,p,g in tests0)
        for j in [3,6,10]:
            u=Q(1,10**j);t=tuple(u*x for x in v);R=unit(u*omega/2)
            # Refine u if needed per finite stock; actual support checks not only tangent sign.
            for refine in range(20):
                ok=True;pos=neg=0
                for n,p,g in tests0:
                    if g<0:
                        if gap_at(n,p,t,R,m,e)>=0:ok=False;break
                        neg+=1
                    else:
                        P=gap_poly(p,t,R,m,e)
                        # strict positive support gap in every direction => true interior point
                        if gap_at((-1,0),p,t,R,m,e)<=0 or P.eval(0)<=0 or P.count_roots(-sp.oo,sp.oo)!=0:
                            ok=False;break
                        pos+=1
                if ok:break
                u/=10;t=tuple(u*x for x in v);R=unit(u*omega/2)
            else:raise AssertionError('actual strict support sign')
            positive+=pos;negative+=neg;tests+=pos+neg;near+=1
        banks+=1
        # Fourier constant of the area first variation g*(h+h'') is zero:
        # modes g = v_x cosθ + v_y sinθ + omega*m*e*sin(mθ),
        # R=1-(m²-1)e*cos(mθ). Use rational complex Fourier coefficients.
        G={1:(v[0]/2,-v[1]/2),-1:(v[0]/2,v[1]/2),
           m:(Q(0),-omega*m*e/2),-m:(Q(0),omega*m*e/2)}
        Rad={0:(Q(1),Q(0)),m:(-(m*m-1)*e/2,Q(0)),-m:(-(m*m-1)*e/2,Q(0))}
        sm=(Q(0),Q(0))
        for k,a in G.items():
            if -k in Rad:sm=add(sm,cmul(a,Rad[-k]))
        assert sm==(0,0);area_controls+=1
print('actual smooth nonellipse support motion banks',banks,'small-motion stocks',near,'true inside via Sturm support positivity',positive,'true outside via support witness',negative,'all physical comparisons',tests)
print('exact support contact/curvature radius controls',geom,'area Fourier controls',area_controls,'ALL PASS')
