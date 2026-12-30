from fractions import Fraction as Q
from itertools import product,combinations
import random

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def perp(p):return -p[1],p[0]
def n2(p):return dot(p,p)

def hull(pts):
    a=sorted(set(pts))
    if len(a)<3:return a
    def half(s):
        h=[]
        for q in s:
            while len(h)>=2 and cross(sub(h[-1],h[-2]),sub(q,h[-1]))<=0:h.pop()
            h.append(q)
        return h[:-1]
    return half(a)+half(a[::-1])

def width(H,v):
    xs=[dot(v,p) for p in H]
    return Q((max(xs)-min(xs))**2,n2(v))

def inside(poly,x,strict=False):
    vals=[cross(sub(b,a),sub(x,a)) for a,b in zip(poly,poly[1:]+poly[:1])]
    return min(vals)>0 if strict else min(vals)>=0

def from_coord(T,N,e):return mul(Q(1,n2(e)),add(mul(T,e),mul(N,perp(e))))

def interp_support(face,t,e):
    low=min(face,key=lambda p:dot(e,p));high=max(face,key=lambda p:dot(e,p))
    A=dot(e,low);B=dot(e,high);assert A<=t<=B
    if A==B:return low
    w=Q(t-A,B-A);return add(mul(1-w,low),mul(w,high))

rg=random.Random(927041)
banks=[[(0,0),(10,0),(2,3)],[(0,0),(3,8),(18,-1)],[(0,0),(200,0),(3,2)],[(0,0),(30,0),(31,2),(1,2)],[(0,0),(3,0),(3,4),(0,4)],[(0,0),(8,2),(14,3),(16,4),(7,7),(-4,3)]]
for z in range(360):
    pts=[]
    for j in range(4+z%14):
        x,y=rg.randrange(-40,41),rg.randrange(-20,21)
        # independent rational affine shears and long scales, genuine polygons.
        x,y=x*(1+z%41)+2*y,Q(y+(z%5)*x,1+z%7)
        pts.append((Q(x),Q(y)))
    banks.append(pts)
dirs=[(Q(1)-Q(i,j)**2,2*Q(i,j)) for i in range(-9,10) for j in [1,2,5,8]]
hulls=0;supports=0;normal_controls=0;diam_controls=0;corners=0;ellipse_points=0;strict=0;nontriv=0
for pts in banks:
    H=hull(pts)
    if len(H)<3:continue
    edges=[sub(b,a) for a,b in zip(H,H[1:]+H[:1])]; E=min(edges,key=lambda e:width(H,perp(e)))
    w2=width(H,perp(E));assert w2>0
    for e in edges:assert width(H,perp(e))>=w2;normal_controls+=1
    for v in dirs:assert width(H,v)>=w2;normal_controls+=1
    ss=n2(E);Ts=[dot(E,p) for p in H];Ns=[cross(E,p) for p in H]
    lo,hi=min(Ns),max(Ns); B=Q(hi-lo,2);mid=Q(hi+lo,2)
    lowface=[p for p,N in zip(H,Ns) if N==lo];highface=[p for p,N in zip(H,Ns) if N==hi]
    tl=max(min(dot(E,p) for p in lowface), min(dot(E,p) for p in highface));th=min(max(dot(E,p) for p in lowface),max(dot(E,p) for p in highface))
    assert tl<=th
    t0=Q(tl+th,2)
    p0=interp_support(lowface,t0,E);p1=interp_support(highface,t0,E)
    assert p0==from_coord(t0,lo,E) and p1==from_coord(t0,hi,E)
    assert dot(E,sub(p1,p0))==0 and n2(sub(p1,p0))==w2
    assert inside(H,p0) and inside(H,p1);supports+=2
    d2,aa,bb=max((n2(sub(a,b)),a,b) for a,b in combinations(H,2))
    ax=dot(E,aa)-t0;bx=dot(E,bb)-t0
    assert (ax-bx)**2>=ss*d2-4*B*B
    a=aa if abs(ax)>=abs(bx) else bb
    sign=1 if dot(E,a)>=t0 else -1
    X=abs(dot(E,a)-t0);z=cross(E,a)-mid
    assert X*X>=Q(ss*d2,4)-B*B and -B<=z<=B;diam_controls+=3
    if X==0:continue
    tri=[(Q(0),-B),(X,z),(Q(0),B)]
    assert cross(sub(tri[1],tri[0]),sub(tri[2],tri[0]))>0
    assert inside(H,a)
    for delta in [Q(1,7),Q(1,4),Q(1,3),Q(1,2)]:
        A=delta*X/4;bb=(1-delta)*B;assert A>0 and bb>0
        # True rectangle corners in the exact orthonormal-frame coordinates scaled by |E|.
        for xx,yy in product([Q(0),2*A],[-bb,bb]):
            v=(xx,yy);assert inside(tri,v)
            p=from_coord(t0+sign*xx,mid+yy,E);assert inside(H,p)
            corners+=1
            if inside(tri,v,True):strict+=1
        for ii,jj in product(range(-3,4),repeat=2):
            uu,vv=Q(ii,4),Q(jj,4)
            if uu*uu+vv*vv>=1:continue
            xx=A*(1+uu); yy=bb*vv
            assert 0<xx<2*A and -bb<yy<bb
            p=from_coord(t0+sign*xx,mid+yy,E)
            assert inside(tri,(xx,yy),True) and inside(H,p,True)
            ellipse_points+=1
        if A>=bb:nontriv+=1
    hulls+=1
print('actual rational hulls',hulls,'minimum-width and arbitrary normal comparisons',normal_controls,'actual support chord endpoints',supports,'diameter tangent inequalities',diam_controls)
print('actual contained rectangle corners',corners,'strict triangle corners',strict,'open ellipse strictly interior real points',ellipse_points,'long-axis ellipse cases',nontriv,'ALL PASS')
