from fractions import Fraction as Q
from itertools import product
from random import Random

def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
def rot(p,r):
    c,s=r;x,y=p;return c*x-s*y,s*x+c*y
def unrot(p,r):return rot(p,(r[0],-r[1]))
def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(p,x):return p[0]*x,p[1]*x

def inside(p,kind):
    x,y=map(abs,p)
    if kind==4:return x**4+y**4<1
    # p=3/2: sqrt(|x|^3)+sqrt(|y|^3)<1, no floating point.
    U,V=x**3,y**3
    return U+V<1 and (1-U-V)**2>4*U*V
def contains(p,E,kind):return inside(unrot(sub(p,E[0]),E[1]),kind)

# At axes of |x|^(3/2)+|y|^(3/2)<=1 no positive-radius interior
# tangent disk exists; exact point on each candidate tangent circle
# strictly outside the body. Circle parametrization is fully rational.
bad_disks=0
for rad in [Q(1),Q(1,10),Q(1,1000),Q(1,10**6),Q(1,10**12)]:
    # tangent circle centered (0,1-r), point generated from top direction
    for k in range(2,120):
        c,s=unit(Q(1,10**k))
        P=(rad*s,1-rad+rad*c)
        x,y=P
        U,V=abs(x)**3,abs(y)**3
        if U+V>1 or 4*U*V>(1-U-V)**2:
            assert x*x+(y-1+rad)**2==rad*rad
            assert not inside(P,Q(3,2))
            break
    else:raise AssertionError('tangent disk countercontrol')
    bad_disks+=1

# Yet two such C1 bodies at a common axis contact with outward normals
# making angle <=pi/2 always admit an actual interior square elsewhere.
# All rotations, centers and square vertices are rational.
contact=vertices=0
p0=(Q(0),Q(1));n0=(Q(0),Q(1));E0=((Q(0),Q(0)),(Q(1),Q(0)))
for q in [Q(-1),Q(-3,4),Q(-1,3),Q(1,1000),Q(1,10),Q(1,2),Q(4,5),Q(1)]:
    R=unit(q);n1=rot(n0,R)
    assert n1[1]>=0 # outward-normal angle <= pi/2
    E1=(sub(p0,rot(p0,R)),R)
    assert unrot(sub(p0,E1[0]),R)==p0
    for k in range(3,300):
        t=Q(1,2**k)
        center=sub(p0,mul(add(n0,n1),t))
        h=t/8
        P=[add(center,(x*h,y*h)) for x,y in product([-1,1],repeat=2)]
        if all(contains(p,E,0) for p in P for E in [E0,E1]):break
    else:raise AssertionError('actual common interior disk')
    contact+=1;vertices+=8

# Exact common-chart coverage for C1 strict body with unbounded curvature
# and smooth quartic with zero curvature; actual nearby rigid poses.
rng=Random(923851)
directions=[unit(Q(i,40)) for i in range(-40,41)]
directions += [(-x,-y) for x,y in directions]
ell=Q(1,8)
banks=rows=cols=cover_checks=mark=graph_samples=0
for kind in [0,4]:
 for bank in range(5):
    E=[((Q(rng.randrange(-10,11),512),Q(rng.randrange(-10,11),512)),unit(Q(rng.randrange(-100,101),51))) for j in range(8)]
    P=list(dict.fromkeys((Q(rng.randrange(-101,102),101),Q(rng.randrange(-111,112),111)) for j in range(160)))
    G=[[i for i,p in enumerate(P) if unrot(p,r)[1]>=0 and abs(unrot(p,r)[0])<=ell] for r in directions]
    union=set(i for g in G for i in g)
    for e in E:
        C={i for i,p in enumerate(P) if contains(p,e,kind)}
        assert C<=union
        best=max(len(C.intersection(g)) for g in G)
        assert len(G)*best>=len(C)
        cover_checks+=len(C);mark+=best;cols+=1
    # Every chosen chart's points at y= +/- r/4 over the whole strip are
    # inside each actual body via exact endpoint tests and convexity.
    r=Q(1,2)
    for R in directions[::19]:
        for e in E:
            for x,y in product([-ell,ell],[-r/4,r/4]):
                assert contains(rot((x,y),R),e,kind)
                graph_samples+=1
    rows+=len(P);banks+=1
print('actual no-positive-tangent-disk axis witnesses',bad_disks,'common interior contact squares',contact,'exact convex-corner membership tests',vertices)
print('weak-regular actual chart banks',banks,'real row points',rows,'pose columns',cols,'chart cover tests',cover_checks,'best-window marks',mark,'true upper/lower slice control points',graph_samples,'ALL PASS')
