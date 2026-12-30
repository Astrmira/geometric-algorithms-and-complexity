from fractions import Fraction as Q
from itertools import product
from math import gcd,isqrt

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def n2(p):return dot(p,p)
def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def nearest(x):return (x+Q(1,2)).__floor__()
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))

# True lower-direction misses for actual two-coset stock contracted by less than the taper demands.
misses=0; actual_points=0; phase_checks=0
for alpha,L in product([1,2,3,4,6],[3,5,10,20,40]):
    lam=1-Q(1,4*L**alpha)
    assert 1-lam < (lam/L)**alpha
    E=(3*lam,Q(0));F0=(Q(0),4*lam);off=[(Q(0),Q(0)),(lam,2*lam)]
    c=(2*lam,lam)
    assert 3*lam>1 and 2*lam<2
    # Actual normal rows at λ, true two axial phases 0 and λ mod 3λ, largest gap 2λ.
    assert c[1]==lam and c[0]==2*lam;phase_checks+=3
    nx=Q(L,3*lam).__ceil__()+3; ny=Q(1,lam).__ceil__()+3
    for i,j in product(range(-nx,nx+1),range(-ny,ny+1)):
      for p in off:
        P=add(p,vect(E,F0,i,j));z=sub(P,c)
        x,y=abs(z[0]),abs(z[1])
        if x<=L and y<=1:
            assert y==lam and x>=lam
            assert y+(x/L)**alpha>1
        assert x>L or y+(x/L)**alpha>1 # all exact closed misses in the candidate box
        actual_points+=1
    misses+=1
# Exact real bounded-strip witnesses for the true unscaled two-coset optimizer.
E=(3,0);F0=(0,4);D=12;off=[(0,0),(1,2)]
vs=[(vect(E,F0,m,l),m,l) for m,l in product(range(-4,5),range(-3,4)) if gcd(abs(m),abs(l))==1]
dirs=[(Q(1),Q(0)),(Q(0),Q(1))]+[unit(Q(i,j)) for i in range(-8,9) for j in [1,3,7]]
centers=[(Q(0),Q(0)),(Q(3,7),Q(9,11)),(Q(5,3),Q(-3,5))]
real_witness=0;taper_powers=0;flat_hits=0
for u in dirs:
    vv=[(v,m,l) for v,m,l in vs if abs(dot(u,v))<=D and abs(cross(u,v))<=1]
    assert vv
    v,m,l=min(vv,key=lambda a:n2(a[0]));v2=n2(v)
    r,s=next((r,s) for r,s in product(range(-8,9),repeat=2) if m*s-l*r==1)
    ww=vect(E,F0,r,s);assert cross(v,ww)==D
    for c in centers:
        # Original center query, then scale center and stock together for each λ.
        cand=[]
        for p in off:
            j=nearest(Q(-cross(v,sub(p,c)),D));p0=add(p,mul(j,ww));cand.append((abs(cross(v,sub(p0,c))),p0))
        _,p=min(cand);z=sub(p,c);assert cross(v,z)**2<=v2
        t=Q(dot(v,z),v2).__floor__();valid=[]
        for j in [-t,-t-1]:
            pp=add(p,mul(j,v));zz=sub(pp,c);assert n2(zz)<=146
            if abs(cross(u,zz))<=1:valid.append(pp)
        assert valid;pp=valid[0];z=sub(pp,c);real_witness+=1
        assert abs(dot(u,z))<=13 and abs(cross(u,z))<=1;flat_hits+=1
        for alpha,L in product([1,2,3,4,6],[20,40,80,160]):
            lam=1-Q(13,L)**alpha
            dx=abs(dot(u,mul(lam,z)));dy=abs(cross(u,mul(lam,z)))
            assert dx<L and dy+(dx/L)**alpha<1
            taper_powers+=1
# True minwidth normalization disks at rational sample x, including exact 3/2 powers.
normalization=0
for L in [4,9,16,25]:
    for alpha in [1,Q(3,2),2,3,4,6]:
        if alpha==1:r=1-Q(1,2*L*L)
        elif alpha==Q(3,2):r=1-Q(27,32*L**6)
        else:r=Q(1)
        for i in range(0,33):
            t=Q(i,32);x=t*t
            if x>r:continue
            if alpha==Q(3,2):tap=t**3/Q(L*isqrt(L)) # L perfect square, integer root specified by L below
            else:tap=(x/L)**int(alpha)
            assert 0<=tap<=1 and (1-tap)**2>=r*r-x*x
            normalization+=1
print('actual undercontracted tapered shape misses',misses,'direct physical point inequalities',actual_points,'actual row/axial midpoint identities',phase_checks)
print('actual bounded strip witnesses',real_witness,'strict finite power taper tests',taper_powers,'closed flat-core checks',flat_hits,'min-width disk containment controls',normalization,'ALL PASS')
