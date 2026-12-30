from fractions import Fraction as Q
from itertools import product
from math import floor
import random

def det(p,q):return p[0]*q[1]-p[1]*q[0]
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def sub(p,q):return tuple(x-y for x,y in zip(p,q))
def add(p,q):return tuple(x+y for x,y in zip(p,q))
def sc(a,p):return tuple(a*x for x in p)

def bank(n,w,b,seed):
    a=Q(2*n);norm=dot(w,w);delta=b/(8*a*a);lam=1+delta/b
    def inner(p,q):
        return (Q(dot(p,w)*dot(q,w),a*a)+Q(det(w,p)*det(w,q),b*b))/norm
    u,v=(1,0),(0,1)
    while True:
        if inner(v,v)<inner(u,u):u,v=v,u
        v=sub(v,sc(floor(inner(u,v)/inner(u,u)+Q(1,2)),u))
        if inner(v,v)>=inner(u,u):break
    rr=random.Random(seed)
    P=[z for z in product(range(1,n+1),repeat=2) if rr.randrange(2)]
    X=[add(z,(delta*Q(rr.randrange(-10,11),20),delta*Q(rr.randrange(-10,11),20))) for z in P]
    checked=outside=0
    for t in range(8):
        c=(Q(n//2+rr.randrange(-3,4)),Q(n//2+rr.randrange(-3,4)))
        Z=[p for p,z in zip(P,X) if inner(sub(z,c),sub(z,c))<=1]
        if len(Z)<=8*lam*lam*a*b or len(Z)<39:continue
        assert all(inner(sub(p,c),sub(p,c))<=lam*lam for p in Z)
        outside+=sum(inner(sub(p,c),sub(p,c))>1 for p in Z)
        assert inner(v,v)>lam*lam/16
        D=det(u,v);rows={}
        for z in Z:
            i,j=det(z,v)//D,det(u,z)//D;rows.setdefault(j,[]).append(i)
        assert len(rows)<=13
        j,I=max(rows.items(),key=lambda p:len(p[1]));l,h=min(I),max(I)
        assert h-l>=2
        q=2**max(0,(len(Z)//52).bit_length()-1)
        assert h-l-1>=q
        k=0 if u[0]%2 else 1
        i0=(-j*v[k]*pow(u[k],-1,q))%q if q>1 else 0
        i=l+1+(i0-l-1)%q
        assert l<i<h
        z=add(sc(i,u),sc(j,v));assert z[k]%q==0
        p0=add(sc(l,u),sc(j,v));p1=add(sc(h,u),sc(j,v));t=Q(i-l,h-l)
        f=inner(sub(z,c),sub(z,c))
        assert f==(1-t)*inner(sub(p0,c),sub(p0,c))+t*inner(sub(p1,c),sub(p1,c))-t*(1-t)*inner(sub(p1,p0),sub(p1,p0))
        assert f<=lam*lam-1/(a*a)<1
        checked+=1
    print("n",n,"dir",w,"perturbed strict hits",checked,"original labels initially outside",outside)

# Explicit true boundary crossing: one original endpoint outside E, its moved
# copy inside; an original lattice AP interior residue remains strict inside E.
n=200;a=Q(400);b=Q(1,100000);delta=b/(8*a*a);lam=1+delta/b
c=(Q(-40),Q(100)-Q(4,5)*b-delta/4)
def f(p):return ((p[0]-c[0])/a)**2+((p[1]-c[1])/b)**2
p,q=(1,100),(200,100);shift=(Q(0),-delta/2)
assert f(q)>1 and f(add(q,shift))<1 and all(f(add((i,100),shift))<1 for i in range(1,201))
z=(2,100);t=Q(1,199)
assert f(z)==(1-t)*f(p)+t*f(q)-t*(1-t)*Q(199**2,a*a)
assert f(z)<=lam*lam-1/(a*a)<1 and z[0]%2==0
print("explicit boundary crossing and robust interior residue",z,"PASS")
for w in ((1,1),(1,2),(2,1),(0,1),(1,0)):
    bank(180,w,Q(1,10000),392+sum(w))
print("PASS: exact robust-hit squared-norm identity and genuine perturbation.")
