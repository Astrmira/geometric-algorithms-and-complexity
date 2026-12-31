#!/usr/bin/env python3
"""Exact nonellipse controls for SPD rank-one selectors and dual-form ranks.
Curve: radial r(theta)=1+epsilon cos(3theta), epsilon=1/100, positive curvature
since (1-eps)^2 - 9 eps (1+eps)>0. Rational tangent-half-angle points.
This supplements the universal analytic geometry/probability proof.
"""
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
import random
rng=random.Random(20261231);stats=Counter()
class Jet:
    def __init__(self,a,b=0,c=0):
        self.v=(F(a),F(b),F(c))
    @staticmethod
    def cast(z):return z if isinstance(z,Jet) else Jet(z)
    def __add__(self,o):
        o=Jet.cast(o);return Jet(*(a+b for a,b in zip(self.v,o.v)))
    __radd__=__add__
    def __neg__(self):return Jet(*(-a for a in self.v))
    def __sub__(self,o):return self+-Jet.cast(o)
    def __rsub__(self,o):return Jet.cast(o)+-self
    def __mul__(self,o):
        o=Jet.cast(o);a,b,c=self.v;u,v,w=o.v
        return Jet(a*u,a*v+b*u,a*w+b*v+c*u)
    __rmul__=__mul__
    def __truediv__(self,o):
        a,b,c=Jet.cast(o).v
        return self*Jet(1/a,-b/a**2,b*b/a**3-c/a**2)
    def __rtruediv__(self,o):return Jet.cast(o)/self
    def __pow__(self,n):
        z=Jet(1)
        for i in range(n):z=z*self
        return z
def val(z):return z.v[0] if isinstance(z,Jet) else z
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def rot(a):return (-a[1],a[0])
def matq(q,a,b):return q[0]*a[0]*b[0]+q[1]*(a[0]*b[1]+a[1]*b[0])+q[2]*a[1]*b[1]
def det(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def curve(t,eps=F(1,100),affine=False):
    C=(1-t*t)/(1+t*t);S=2*t/(1+t*t)
    r=1+eps*(C**3-3*C*S*S);rp=-3*eps*(3*C*C*S-S**3)
    p=(r*C,r*S);T=(rp*C-r*S,rp*S+r*C)
    if affine:
        p=(2*p[0]+p[1]/3,p[1]);T=(2*T[0]+T[1]/3,T[1])
    return p,T
def Lform(t,u,eps=F(1,100),affine=False):
    p,Tp=curve(t,eps,affine);q,Tq=curve(u,eps,affine)
    c=sub(q,p);d=rot(c);L2=dot(c,c)
    s=dot(Tp,c)/dot(Tp,d)+dot(Tq,c)/dot(Tq,d)
    return tuple((s*c[i]*c[j]+c[i]*d[j]+d[i]*c[j])/L2 for i,j in [(0,0),(0,1),(1,1)])
def ranks(t,u,eps=F(1,100),affine=False):
    a=Lform(Jet(t,1),Jet(u),eps,affine)
    b=Lform(Jet(t),Jet(u,1),eps,affine)
    L=tuple(z.v[0] for z in a);P=tuple(z.v[1] for z in a);PP=tuple(2*z.v[2] for z in a)
    U=tuple(z.v[1] for z in b);UU=tuple(2*z.v[2] for z in b)
    assert L==tuple(z.v[0] for z in b)
    return (det(L,P,U),det(L,P,PP),det(L,U,UU)),(L,P,U,PP,UU)
ts=[F(-3),F(-2),F(-1),F(-1,2),F(0),F(1,3),F(1),F(2),F(3)]
chosen=None
for t,u in combinations(ts,2):
    for aff in [False,True]:
        D,_=ranks(t,u,F(0),aff)
        assert D==(0,0,0)
        stats['circle_affine_ellipse_exact_rank_controls']+=1
    D,rows=ranks(t,u)
    if all(D) and chosen is None:chosen=(t,u,D)
    if all(D):stats['nonellipse_all_three_rank_nonzero']+=1
    p,Tp=curve(Jet(t,1));q,Tq=curve(Jet(u));c=sub(p,q)
    for Q in [(F(1),F(0),F(1)),(F(1),F(99,100),F(1)),(F(1),F(2),F(-1))]:
        H=matq(Q,c,c)/cross(Tq,c)
        cp=tuple(z.v[0] for z in c);pt=tuple(z.v[1] for z in p);qt=tuple(z.v[0] for z in Tq)
        Rf=Lform(t,u);f=Q[0]*Rf[0]+2*Q[1]*Rf[1]+Q[2]*Rf[2]
        rhs= -dot(pt,rot(cp))*dot(qt,rot(cp))*f/cross(qt,cp)**2
        assert H.v[1]==rhs
        stats['exact_invariant_ratio_derivative_controls']+=1
assert chosen is not None
print("Witness nonellipse t,u:",chosen[0],chosen[1])
# Physical pair selectors in scaled chord coordinates. x,y are both L times
# the Euclidean orthonormal chord coordinates; feasibility is invariant.
def coords(P,i,j):
    p,q=P[i],P[j];c=sub(q,p);d=rot(c);L2=dot(c,c)
    mid=tuple((a+b)/2 for a,b in zip(p,q))
    XY=[(dot(sub(w,mid),c),dot(sub(w,mid),d)) for k,w in enumerate(P) if k not in [i,j]]
    assert all(y for x,y in XY)
    return c,d,L2,XY
def feas(data,Q):
    c,d,L2,XY=data
    A,B,C=Q
    pos=[];neg=[]
    for x,y in XY:
        z=-C*y-2*B*x-A*(x*x-L2*L2/4)/y
        (pos if y>0 else neg).append(z)
    return not pos or not neg or max(pos)<min(neg)
def gap(a,b):return max(abs(x-y) for x,y in zip(a,b))
def world_to_scaled(Q,data):
    c,d,L2,XY=data
    return (matq(Q,c,c)/L2**2,matq(Q,c,d)/L2**2,matq(Q,d,d)/L2**2)
for _ in range(35):
    vals=sorted(F(x,12) for x in rng.sample(range(-80,81),rng.randrange(6,12)))
    P=[curve(t)[0] for t in vals];n=len(P)
    bank={}
    for i,j in combinations(range(n),2):
        data=coords(P,i,j);bank[i,j]=data
        L=gap(P[i],P[j]);gip=gap(P[i],P[(i-1)%n]);gin=gap(P[i],P[(i+1)%n])
        gjp=gap(P[j],P[(j-1)%n]);gjn=gap(P[j],P[(j+1)%n])
        # For convex CCW radial curve, CCW i->j arc is lower in chord frame.
        for t in [F(0),min(L,gip+gjp)/10000,-min(L,gin+gjn)/10000]:
            rank=(t*t,t,F(1))
            assert feas(data,rank)
            e=F(1,100)
            while not feas(data,(rank[0]+e,rank[1],rank[2]+e)):
                e/=2;stats['necessary_spd_shrink_steps']+=1
            assert (rank[0]+e)*(rank[2]+e)-rank[1]**2>0
            stats['actual_rank_one_strict_pair_controls']+=1
    # A common fixed world direction and one common SPD perturbation must
    # preserve every rank-one feasible actual pair, not separately rotate.
    for i,j in list(bank)[:4]:
        c=bank[i,j][0];d=rot(c);R=(d[0]**2,d[0]*d[1],d[1]**2)
        good=[data for data in bank.values() if feas(data,world_to_scaled(R,data))]
        assert bank[i,j] in good
        e=F(1,100)
        while not all(feas(data,world_to_scaled((R[0]+e,R[1],R[2]+e),data)) for data in good):e/=2
        assert all(feas(data,world_to_scaled((R[0]+e,R[1],R[2]+e),data)) for data in good)
        stats['shared_world_spd_controls']+=1
        stats['shared_world_spd_actual_pairs']+=len(good)
# Close two-sided neighbor macro-pairs and normalized SPD necessity, including
# eccentricity tending to infinity. Baseline identities are exact; the
# universal O(h) error bound is supplied by the analytic proof.
for t,u in [(F(-1),F(1)),(F(-2),F(1,3)),(F(-1,2),F(2)),(F(-3),F(-1,2))]:
    for delta in [F(1,64),F(1,256),F(1,1024),F(1,4096)]:
        vals=sorted(set([t-delta,t,t+delta,u-delta,u,u+delta,F(-5),F(4)]))
        P=[curve(v)[0] for v in vals];i=vals.index(t);j=vals.index(u)
        data=coords(P,i,j);c,d,L2,XY=data
        p,Tp=curve(t);q,Tq=curve(u)
        ep=-L2/2;eq=L2/2
        Rp=2*ep*dot(Tp,c)/dot(Tp,d);Rq=2*eq*dot(Tq,c)/dot(Tq,d)
        world_dir=rot(c);R=(world_dir[0]**2,world_dir[0]*world_dir[1],world_dir[1]**2)
        Qs=[(F(1,2),v,F(1,2)) for v in [F(0),F(49,100),F(-49,100),F(4999,10000)]]
        for e in [F(1,10**m) for m in [2,4,8,12]]:
            Qs.append((R[0]+e,R[1],R[2]+e))
        Pmid=tuple((a+b)/2 for a,b in zip(p,q))
        for w0 in Qs:
            tr=w0[0]+w0[2];wQ=tuple(a/tr for a in w0)
            assert wQ[0]*wQ[2]-wQ[1]**2>0
            A,B,C=world_to_scaled(wQ,data)
            Bp=L2*B-A*Rp;Bq=-L2*B-A*Rq
            Lf=Lform(t,u);f=wQ[0]*Lf[0]+2*wQ[1]*Lf[1]+wQ[2]*Lf[2]
            assert Bp-Bq==f
            errors=[]
            for v,baseline in [(t-delta,Bp),(t+delta,Bp),(u-delta,Bq),(u+delta,Bq)]:
                w=curve(v)[0];x=dot(sub(w,Pmid),c);y=dot(sub(w,Pmid),d)
                D=-C*y-2*B*x-A*(x*x-L2*L2/4)/y
                errors.append(abs(D-baseline))
                assert errors[-1]<=100*delta
                stats['normalized_spd_endpoint_expansion_controls']+=1
            if feas(data,(A,B,C)):
                assert abs(f)<=2*max(errors)
                stats['actual_spd_necessary_strip_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
