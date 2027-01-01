"""Exact rational generic near-critical cover counterexamples."""
import math,random,json
from fractions import Fraction as F
from itertools import combinations
rng=random.Random(61405)
def unit(theta):
    t=F(math.tan(theta/2)).limit_denominator(10**6)
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def sign_at(H,s):return H[0]*s[0]+H[1]*s[1]-H[2]
def gen(m,den):
    # δ=1/den, rotate normals off vertical. Scale radius to make each
    # individual outward facet witness strictly outside baseline overlap.
    U=[unit(2*math.pi*j/m+.417) for j in range(m)];assert all(a for a,b in U)
    R=max(10,math.ceil(max(2/abs(a) for a,b in U)))
    maxcos=max(a*c+b*d for (a,b),(c,d) in combinations(U,2));assert maxcos<1
    eps=min(F(1),F(R)*(1-maxcos)/4)
    W=[(F(-2),F(0)),(F(2),F(0))]+[((R+eps)*a,(R+eps)*b) for a,b in U]
    # Tiny independent coefficient perturbations, actual integer geometry.
    L=10**11
    H=[(-L+rng.randrange(-10000,10001),rng.randrange(-10000,10001),-L+rng.randrange(-10000,10001)),
       (L+rng.randrange(-10000,10001),rng.randrange(-10000,10001),-L+rng.randrange(-10000,10001))]
    for a,b in U:H.append((round(L*a)+rng.randrange(-10000,10001),round(L*b)+rng.randrange(-10000,10001),L*R+rng.randrange(-10000,10001)))
    weights=[den,den]+[1]*m
    for i,s in enumerate(W):
        V=[sign_at(h,s) for h in H];assert all(V) and V[i]>0
        assert sum(w for w,z in zip(weights,V) if z>0)==(den if i<2 else den+1)
    mincov=sum(weights);verts=0;signs=0
    for i,j in combinations(range(len(H)),2):
        a,b,c=H[i];d,e,f=H[j];D=a*e-b*d
        assert D;X=c*e-b*f;Y=a*f-c*d
        cov=0
        for t,(u,v,w) in enumerate(H):
            if t in (i,j):continue
            z=u*X+v*Y-w*D;assert z;signs+=1
            if z*D>0:cov+=weights[t]
        mincov=min(mincov,cov);verts+=1
    assert mincov==den
    return dict(m=m,den=den,ratio=str(F(sum(weights),den)),near_ratio=str(F(den+1,den)),radius=R,vertices=verts,signs=signs,witnesses=len(W))
A=[gen(m,den) for m,den in [(20,4),(60,10),(100,20),(120,4)]]
print(json.dumps(A,sort_keys=True))
