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
    a=Q(2*n);norm=dot(w,w)
    def inner(p,q):
        return (Q(dot(p,w)*dot(q,w),a*a)+Q(det(w,p)*det(w,q),b*b))/norm
    u,v=(1,0),(0,1)
    while True:
        if inner(v,v)<inner(u,u):u,v=v,u
        v=sub(v,sc(floor(inner(u,v)/inner(u,u)+Q(1,2)),u))
        if inner(v,v)>=inner(u,u):break
    assert abs(det(u,v))==1 and abs(inner(u,v))<=inner(u,u)/2
    assert inner(u,u)*inner(v,v)-inner(u,v)**2==1/(a*b)**2
    rr=random.Random(seed)
    P=[z for z in product(range(1,n+1),repeat=2) if rr.randrange(2)]
    checked=0;long=0
    for t in range(8):
        c=(Q(n//2+rr.randrange(-3,4)),Q(n//2+rr.randrange(-3,4)))
        Z=[z for z in P if inner(sub(z,c),sub(z,c))<=1]
        if len(Z)<=8*a*b:continue
        assert inner(v,v)>Q(1,16)
        D=det(u,v);rows={}
        for z in Z:
            i,j=det(z,v)//D,det(u,z)//D
            rows.setdefault(j,[]).append(i)
        assert len(rows)<=13
        j,I=max(rows.items(),key=lambda p:len(p[1]));l,h=min(I),max(I)
        assert h-l+1>=Q(len(Z),13)
        q=2**max(0,(h-l+1).bit_length()-1)
        k=0 if u[0]%2 else 1
        assert u[k]%2
        x0=j*v[k]
        i0=(-x0*pow(u[k],-1,q))%q if q>1 else 0
        i=l+(i0-l)%q
        assert i<=h
        z=add(sc(i,u),sc(j,v))
        assert z[k]%q==0 and all(1<=x<=n for x in z)
        assert inner(sub(z,c),sub(z,c))<=1
        checked+=1;long+=q>1
    print("n",n,"direction",w,"b",b,"normalized reduced second norm²",inner(v,v),"heavy thin controls",checked,"nontrivial congruence",long)
for w,b in (((1,3),Q(1,1000)),((2,5),Q(1,1000)),((5,7),Q(1,600)),((0,1),Q(1,1000)),((1,1),Q(1,40)),((3,2),Q(1,300))):
    bank(50,w,b,791+sum(w))
print("PASS: exact reduced-lattice thin-row count and actual residue hit.")
