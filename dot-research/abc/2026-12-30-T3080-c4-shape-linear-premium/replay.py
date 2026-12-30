from fractions import Fraction as Q
from itertools import product
from math import gcd,isqrt

def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def n2(p):return dot(p,p)
def perp(v):return -v[1],v[0]
def vect(e,f,m,l):return add(mul(m,e),mul(l,f))
def nearest(x):return (x+Q(1,2)).__floor__()
def circgap(xs,H):
    xs=sorted(set(x%H for x in xs));return max((b-a,a,b) for a,b in zip(xs,xs[1:]+[xs[0]+H]))
def sqrtlo(x):S=10**9;return Q(isqrt((x*S*S).__floor__()),S)
def sqrthi(x):
    r=sqrtlo(x);return r if r*r==x else r+Q(1,10**9)

def trianglehit(p,c,v,L):
    z=sub(p,c);t=dot(v,z);y=cross(v,z);v2=n2(v);B2=Q(L*L,L*L-1)
    if t<0 or t*t>L*L*v2:return False
    A=v2+Q(t*t,L*L)-y*y/B2
    return A>=0 and A*A>=Q(4*t*t*v2,L*L)

identities=0
for L in [2,3,5,12,20,40,100,500]:
    B2=Q(L*L,L*L-1)
    assert L*L+B2==L*L*B2
    assert 4*B2*L*L/(L*L+B2)==4 and L*L>=4
    assert L*L*B2>=4*B2 and B2<Q(9,4)
    assert (1+Q(1,L*L))**2>=B2;identities+=4

banks=[((3,0),(0,4),[(0,0),(1,2)]),((2,0),(0,4),[(0,0),(1,2)]),((4,0),(0,3),[(0,0),(2,1)]),((2,0),(0,2),[(0,0)]),((3,0),(1,4),[(0,0),(Q(3,2),2)]),((4,0),(1,3),[(0,0),(Q(1,2),Q(3,2)),(2,1)]),((4,0),(0,4),[(0,0),(2,2),(2,0),(0,2)])]
rows=0;gapcenters=0;misses=0;physical_powers=0;phase_checks=0
for e,f,offs in banks:
    D=cross(e,f);n=len(offs)
    for m,l in product(range(-4,5),repeat=2):
        if gcd(abs(m),abs(l))!=1:continue
        v=vect(e,f,m,l);v2=n2(v)
        if D*D<v2:continue # H<1 automatic
        rr,ss=next((r,s) for r,s in product(range(-10,11),repeat=2) if m*s-l*r==1)
        w=vect(e,f,rr,ss);assert cross(v,w)==D
        G,lo,hi=circgap([Q(cross(v,p)) for p in offs],Q(D));d0=(lo+hi)/2
        for L in [12,20,30,48]:
            B2=Q(L*L,L*L-1);eligible=[]
            for q in offs:
                j0=Q(d0-cross(v,q),D).__floor__()
                for j in range(j0-3,j0+4):
                    p=add(q,mul(j,w));d=cross(v,p)-d0
                    if d*d<=B2*v2:
                        assert d*d>=G*G/4;eligible.append(p)
            assert len(eligible)<=3*n;rows+=len(eligible);gapcenters+=1
            if not eligible: continue
            gap,al,ar=circgap([Q(dot(v,p)) for p in eligible],Q(v2));assert gap>=Q(v2,3*n);phase_checks+=1
            # True accessible dot-coordinate width upper, with rational sqrt enclosures.
            T_hi=L*(sqrthi(Q(v2))-(G/2)*sqrtlo(1/B2))
            if T_hi>=gap/2:continue
            T0=al+gap/4;c=mul(Q(1,v2),add(mul(T0,v),mul(d0,perp(v))))
            assert dot(v,c)==T0 and cross(v,c)==d0
            # Direct complete candidate enumeration: triangle lies in radius L+2 of the base center.
            alpha=Q(cross(c,f),D);beta=Q(cross(e,c),D)
            aa=Q((L+2)*(abs(f[0])+abs(f[1])),D).__ceil__()+2
            bb=Q((L+2)*(abs(e[0])+abs(e[1])),D).__ceil__()+2
            for i,j in product(range(alpha.__floor__()-aa,alpha.__floor__()+aa+2),range(beta.__floor__()-bb,beta.__floor__()+bb+2)):
                for p in offs:
                    pt=add(p,vect(e,f,i,j));assert not trianglehit(pt,c,v,L)
                    physical_powers+=1
            misses+=1
# Actual bounded row witnesses for N=2 optimizer and strictly contracted real tapered shapes.
E=(3,0);F0=(0,4);D=12;offs=[(0,0),(1,2)]
vs=[(vect(E,F0,m,l),m,l) for m,l in product(range(-4,5),range(-3,4)) if gcd(abs(m),abs(l))==1]
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
actual_witnesses=0;true_triangles=0
for u in [(Q(1),Q(0)),(Q(0),Q(1))]+[unit(Q(i,j)) for i in range(-7,8) for j in [1,3,8]]:
    fit=[(v,m,l) for v,m,l in vs if abs(dot(u,v))<=D and abs(cross(u,v))<=1]
    assert fit
    v,m,l=min(fit,key=lambda a:n2(a[0]));v2=n2(v)
    rr,ss=next((r,s) for r,s in product(range(-8,9),repeat=2) if m*s-l*r==1)
    w=vect(E,F0,rr,ss)
    for R in [100,160,300]:
      L=2*R;delta=Q(70,R);lam=1-delta-Q(1,10*R);assert 0<lam<1
      assert (delta*L/2)**2>=146 and 70*70>=32*146
      B2=Q(L*L,L*L-1)
      for c0 in [(Q(0),Q(0)),(Q(4,3),Q(3,2)),(Q(-7,5),Q(2,3))]:
        # c0 is real triangle base center; rectangle center offset along the true major axis.
        rc=add(c0,mul(delta*L/2,u));cc=mul(1/lam,rc);opts=[]
        for q in offs:
            j=nearest(Q(-cross(v,sub(q,cc)),D));p=add(q,mul(j,w));opts.append((abs(cross(v,sub(p,cc))),p))
        _,p=min(opts);z=sub(p,cc);assert cross(v,z)**2<=v2
        t=Q(dot(v,z),v2).__floor__();valid=[]
        for j in [-t,-t-1]:
            pp=add(p,mul(j,v));zz=sub(pp,cc);assert abs(dot(v,zz))<=v2 and n2(zz)<=146
            if abs(cross(u,zz))<=1:valid.append(pp)
        assert valid;pp=valid[0];actual_witnesses+=1
        # Actual contracted stock point and literal oriented triangle slice.
        P=mul(lam,pp);z=sub(P,c0);x=dot(u,z);y=cross(u,z)
        assert 0<x<delta*L and abs(y)<=lam
        assert y*y < B2*(1-x/L)**2
        true_triangles+=1
print('exact triangle altitude/diameter identities',identities,'actual joint row-gap centers',gapcenters,'eligible rows',rows,'axial phase controls',phase_checks)
print('actual finite empty tapered triangles',misses,'direct rational membership tests',physical_powers)
print('actual bounded strip witnesses',actual_witnesses,'literal finite triangle hits after common rectangle contraction',true_triangles,'ALL PASS')
