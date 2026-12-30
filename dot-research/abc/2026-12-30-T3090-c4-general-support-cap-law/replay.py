from fractions import Fraction as Q
from itertools import product
from math import gcd

def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def n2(p):return dot(p,p)
def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def nearest(x):return (x+Q(1,2)).__floor__()
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))

def profiles(name,x):
    if name=='triangle':
        lo=Q(-1);hi=1-(Q(-4,5)*x if x<0 else Q(4,3)*x)
    elif name=='quad':lo=-1+x*x/2;hi=1-x*x/4
    elif name=='mixed':lo=-1+x**4/4;hi=1-x*x/4
    elif name=='flatbottom':lo=Q(-1);hi=1-x*x/4
    else:raise ValueError(name)
    return lo,hi

def contains(name,p,L):
    x,y=p;lo,hi=profiles(name,x/L);return lo<=y<=hi

# Genuine body shape constants and cap overlap rectangles. For triangle top cap widths rational;
# for other actual profiles choose square/rational depth t²/4, making top cap [-t,t].
cap_controls=0;rectangles=0;disk_controls=0
for name in ['triangle','quad','mixed','flatbottom']:
    for t in [Q(1,16),Q(1,10),Q(1,8),Q(1,5),Q(1,4)]:
        s=t if name=='triangle' else t*t/4
        left,right=(-5*s/4,3*s/4) if name=='triangle' else (-t,t)
        # Actual upper cap endpoints (top profile drops exactly s at both).
        for x in [left,right]:
            lo,hi=profiles(name,x);assert hi==1-s and lo<=-1+s or name=='quad'
            # quadratic bottom is narrower; common overlap choose half-width t/2.
            assert hi==1-s
            cap_controls+=1
        if name=='triangle':l0,r0=left,right
        elif name=='quad':l0,r0=-t/2,t/2
        else:l0,r0=left,right
        for x,y in product([l0,r0],[-1+s,1-s]):
            assert contains(name,(x,y),1);rectangles+=1
    if name!='triangle':
        for x in [Q(i,40) for i in range(-40,41)]:
            lo,hi=profiles(name,x);assert lo<=0<=hi
            assert lo*lo>=1-x*x and hi*hi>=1-x*x;disk_controls+=2
# Actual vertical minwidth of asymmetric triangle: base longest, corresponding altitude exactly two.
V=[(Q(0),Q(1)),(Q(-5,2),Q(-1)),(Q(3,2),Q(-1))]
lengths=[n2(sub(v,w)) for v,w in zip(V,V[1:]+V[:1])];area2=abs(cross(sub(V[1],V[0]),sub(V[2],V[0])))
assert max(lengths)==16 and area2**2/16==4

# Real undercontracted two-coset stocks with a deliberately missed one-sided cap body.
misses=0;candidate_tests=0;bottom_excluded=0;top_rows=0
for name in ['triangle','quad','mixed','flatbottom']:
  alpha=1 if name=='triangle' else 2
  for L in [3,6,12,25,50]:
    eps=Q(1,100*L**alpha);lam=1-eps
    E=(3*lam,Q(0));F0=(Q(0),4*lam);off=[(Q(0),Q(0)),(lam,2*lam)]
    # Lower row strictly below -1, next row at 1-3 eps; choose center axial in its true largest phase gap.
    c=(Q(5,2)*lam,1+eps)
    assert -c[1]<-1 and 2*lam-c[1]==1-3*eps;bottom_excluded+=1
    assert 3*lam>1 and 3*lam/2>1
    nx=Q(3*L,lam).__ceil__()+5
    for i,j in product(range(-nx,nx+1),range(-3,4)):
      for p in off:
        P=add(p,vect(E,F0,i,j));z=sub(P,c)
        if -1<=z[1]<=1:
            assert z[1]==1-3*eps and abs(z[0])>=3*lam/2
            top_rows+=1
        assert not contains(name,z,L);candidate_tests+=1
    misses+=1
# Independent actual bounded strip witnesses, mapped into safe rectangles of the genuine nonsymmetric profiles.
E=(3,0);F0=(0,4);D=12;off=[(0,0),(1,2)]
vs=[(vect(E,F0,m,l),m,l) for m,l in product(range(-4,5),range(-3,4)) if gcd(abs(m),abs(l))==1]
dirs=[(Q(1),Q(0)),(Q(0),Q(1))]+[unit(Q(i,j)) for i in range(-5,6) for j in [1,3,7]]
actual_witness=0;shape_hits=0
for u in dirs:
    fit=[(v,m,l) for v,m,l in vs if abs(dot(u,v))<=D and abs(cross(u,v))<=1];assert fit
    v,m,l=min(fit,key=lambda a:n2(a[0]));v2=n2(v)
    rr,ss=next((r,s) for r,s in product(range(-8,9),repeat=2) if m*s-l*r==1)
    w=vect(E,F0,rr,ss);assert cross(v,w)==D
    for c0 in [(Q(0),Q(0)),(Q(4,5),Q(9,11))]:
        cand=[]
        for p in off:
            j=nearest(Q(-cross(v,sub(p,c0)),D));pp=add(p,mul(j,w));cand.append((abs(cross(v,sub(pp,c0))),pp))
        _,p=min(cand);z=sub(p,c0);assert cross(v,z)**2<=v2
        t=Q(dot(v,z),v2).__floor__();valid=[]
        for j in [-t,-t-1]:
            pp=add(p,mul(j,v));zz=sub(pp,c0);assert n2(zz)<=146
            if abs(cross(u,zz))<=1:valid.append(zz)
        assert valid;z=valid[0];actual_witness+=1
        for L in [40,80,160]:
            for name in ['triangle','quad','mixed','flatbottom']:
                # Conservative symmetric rectangle around x=0: half-length 13, halfwidth 1-s.
                # This is allowed even though the triangle's two cap sides have different slopes.
                s=Q(4*13,3*L) if name=='triangle' else Q(13*13,2*L*L)
                lam=1-s
                assert 0<lam<1
                zz=mul(lam,z);x=dot(u,zz);y=cross(u,zz)
                assert abs(x)<13
                lo,hi=profiles(name,x/L)
                assert lo<y<hi;shape_hits+=1
print('actual asymmetric cap support controls',cap_controls,'true overlap rectangle corners',rectangles,'unit disk rational containment controls',disk_controls)
print('actual one-sided missed stretched bodies',misses,'direct rational memberships',candidate_tests,'lower-side exclusions',bottom_excluded,'actual eligible top row points',top_rows)
print('actual bounded strip witnesses',actual_witness,'true strict stretched-profile hits',shape_hits,'ALL PASS')
