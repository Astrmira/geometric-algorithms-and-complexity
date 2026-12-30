from fractions import Fraction as Q
from itertools import product
from math import gcd

def gap(xs):
    a=sorted(set(x%1 for x in xs));assert a
    return max(y-x for x,y in zip(a,a[1:]+[a[0]+1]))
def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def mul(t,p):return t*p[0],t*p[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def n2(p):return p[0]*p[0]+p[1]*p[1]
def nearest(x):return (x+Q(1,2)).__floor__()
programs=[([(Q(0),Q(0))],Q(2),Q(2)), ([(Q(0),Q(0)),(Q(1,4),Q(1,2))],Q(8,3),Q(4)), ([(Q(0),Q(0)),(Q(1,2),Q(1,3)),(Q(1,2),Q(2,3))],Q(3),Q(6))]
for p in [2,3,5,7,11,17,31]:
    off=[(Q(0),Q(j,p)) for j in range(p)]+[(Q(j,p),Q(2*j+1,2*p)) for j in range(p)]
    programs.append((off,Q(2*p),Q(4*p)))
phases=0;auto=0;grids=0;rows=0;witnesses=0;horizontal=0
for off,s,T in programs:
    n=len(off);assert len(set(off))==n and s<=2*n and T<=2*n
    assert T*gap([q[1] for q in off])<=2
    Dphi=Q(n,s*T)
    dirs={(m,l) for m,l in product(range(-min(14,2*n+2),min(14,2*n+2)+1),repeat=2) if gcd(abs(m),abs(l))==1}
    dirs|={(n*m+1,n*l) for m,l in [(2,1),(-3,1),(5,1),(7,1)] if gcd(abs(n*m+1),abs(n*l))==1}
    for m,l in dirs:
        if l==0:continue
        ph=[(m*b-l*a)%1 for a,b in off];g=gap(ph)
        assert s*g<=2*abs(l);phases+=1
        if abs(l)>=n:auto+=1
        if n>=4:
            p=n//2
            assert len(set(ph[:p]))==p or len(set(ph[p:]))==p
            assert g<=Q(1,p);grids+=1
    for H in [Q(1),Q(7,5),Q(6),Q(50),Q(1000)]:
      e=(s,Q(0));f=(Q(0),T*H);D=s*T*H;pp=[add(mul(a,e),mul(b,f)) for a,b in off]
      assert Q(n,D)*H==Dphi
      for m,l in dirs:
        v=add(mul(m,e),mul(l,f));g=gap([Q(cross(v,p),D) for p in pp])
        assert (D*g)**2 <=(4*H*H if l==0 else 4)*n2(v);rows+=1
      for m,l in [(1,0),(1,1),(0,1),(2,-1),(3,2)]:
        v=add(mul(m,e),mul(l,f));rr,ss=next((r,s) for r,s in product(range(-8,9),repeat=2) if m*s-l*r==1)
        w=add(mul(rr,e),mul(ss,f));assert cross(v,w)==D
        for c in [(Q(0),Q(0)),(Q(3,7),Q(5,9)),(Q(s,3),Q(T*H,5))]:
            opts=[]
            for p in pp:
                j=nearest(Q(-cross(v,sub(p,c)),D));z=add(p,mul(j,w));opts.append((abs(cross(v,sub(z,c))),z))
            dd,z=min(opts);assert dd*dd<=(H*H if l==0 else 1)*n2(v)
            a=Q(cross(z,f),D)%1;b=Q(cross(e,z),D)%1;assert (a,b) in off
            witnesses+=1;horizontal+=l==0
relations=0
for q0 in [2,3,5,7]:
    aa=[1,2,-3,0];bb=[0,1,2%q0,1%q0]
    for l in [1,2,3]:
        for m in range(-15,16):
            if gcd(abs(m),l)!=1:continue
            for B in [Q(1,5),Q(7,11),Q(23,37)]:
                beta=[(a*B+Q(b,q0))%1 for a,b in zip(aa,bb)]
                target=[(a*(m*B%1)+Q(m*b,q0))%1 for a,b in zip(aa,bb)]
                assert [(m*v)%1 for v in beta]==target
                assert (m+l*q0)%l==m%l and (m+l*q0)%q0==m%q0
                relations+=1
print('actual torus phase constraints',phases,'automatic higher vertical coefficients',auto,'two-line complete-grid checks',grids)
print('actual Euclidean rectangular mixed row bounds',rows,'true reconstructed strip witnesses',witnesses,'horizontal witnesses',horizontal,'rational orbit relation controls',relations,'ALL PASS')
