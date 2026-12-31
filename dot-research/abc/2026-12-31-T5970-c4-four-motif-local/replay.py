#!/usr/bin/env python3
from fractions import Fraction as F
from math import gcd,isqrt
from itertools import product
class I:
 def __init__(self,a,b=None):
    if isinstance(a,I):assert b is None;self.lo,self.hi=a.lo,a.hi
    else:self.lo,self.hi=F(a),F(a if b is None else b)
    assert self.lo<=self.hi
 def __add__(x,y):
    y=I(y);return I(x.lo+y.lo,x.hi+y.hi)
 __radd__=__add__
 def __neg__(x):return I(-x.hi,-x.lo)
 def __sub__(x,y):return x+-I(y)
 def __rsub__(x,y):return I(y)+-x
 def __mul__(x,y):
    y=I(y);z=[x.lo*y.lo,x.lo*y.hi,x.hi*y.lo,x.hi*y.hi];return I(min(z),max(z))
 __rmul__=__mul__
 def __truediv__(x,y):
    y=I(y);assert y.lo*y.hi>0;return x*I(1/y.hi,1/y.lo)
 def __rtruediv__(x,y):return I(y)/x
 def __pow__(x,n):
    if n<0:return (1/x)**(-n)
    z=I(1)
    for _ in range(n):z=z*x
    return z
 def sqrt(x):
    assert x.lo>=0;W=10**40
    return I(F(isqrt(x.lo.numerator*W*W//x.lo.denominator),W),F(isqrt(x.hi.numerator*W*W//x.hi.denominator)+1,W))
 def floor(x):
    a=x.lo.numerator//x.lo.denominator;b=x.hi.numerator//x.hi.denominator
    assert a==b,('floor',x)
    return a
 def mod(x):return x-x.floor()
 def __repr__(x):return '[%.16g,%.16g]'%(float(x.lo),float(x.hi))
def poly(d):return 136253*d**4-3532*d**3-19950*d*d-500*d+625
d=I(F(361796931770289,10**15),F(361796931770291,10**15))
assert poly(d.lo)<0<poly(d.hi)
assert (4*136253*d**3-3*3532*d*d-2*19950*d-500).lo>0
assert (367*d*d-6*d-25).lo>0
assert (d*(8+17*d)).lo>0 and (25-2*d-23*d*d).lo>0
# Exact algebraic elimination via rational symbolic expansion.
import sympy as s
q=s.symbols('d');b=(1+3*q)/2;c=(1+5*q)/2
assert s.expand(3+6*b*b-2*c*c-(2+q)**2)==0
assert s.expand(-1+2*b*b+2*c*c-q*(8+17*q))==0
assert s.expand(4*(6+3*b*b-2*c*c)-(25-2*q-23*q*q))==0
assert s.expand((367*q*q-6*q-25)**2-4*q*(8+17*q)*(25-2*q-23*q*q)-poly(q))==0
print('exact quartic signs, derivative, radical identities and positive branch checked')
B=(1+3*d)/2;C=(1+5*d)/2;u=(1+B*B-C*C)/2;h=(B*B-u*u).sqrt();t=1/(2+4*d);E=(d*(8+17*d)).sqrt()
cost=h*t*t;G=h*t
assert 0<u.lo<u.hi<F(3,50) and F(26,25)<h.lo<h.hi<F(21,20)
assert B.lo>1 and B.hi<F(21,20) and t.lo>F(1,4) and F(3,10)<G.lo<G.hi<F(31,100)
assert F(8761342,10**8)<cost.lo<cost.hi<F(8761343,10**8)<F(876135,10**7)
print('algebraic physical parameters u,h,t,c,G',u,h,t,cost,G)
def length(i,j):return ((i+j*u)**2+(j*h)**2).sqrt()
active={(1,0):{(0,1),(2,0)},(0,1):{(1,0)},(-1,1):{(0,1)},(1,2):{(0,1)},(-1,2):{(2,0)},(2,1):{(1,2)}}
tot=[0,0,0,0]
for e in (F(0),F(1,100000)):
 M=[(I(0),I(0)),(B*t,t),(t*(1+E)/2,1-t),(I(F(77,100)-e,F(77,100)+e),I(F(17,40)-e,F(17,40)+e))]
 got={}
 for i,j in product(range(-4,5),range(4)):
    if gcd(i,j)!=1 or (j==0 and i<=0):continue
    l=length(i,j)
    if l.lo>4:continue
    assert l.hi<4,(i,j,l)
    tot[0]+=1
    z=sorted([((i*y-j*x).mod(),k) for k,(x,y) in enumerate(M)],key=lambda q:q[0].lo)
    assert z[0][0].lo==z[0][0].hi==0 and z[0][1]==0
    zz=z+[(z[0][0]+1,z[0][1])]
    for (a,k),(b,jj) in zip(zz,zz[1:]):
        g=b-a;assert g.lo>0,(i,j,k,jj,g)
        diff=g-t*l
        if (k,jj) in active.get((i,j),set()):
            assert diff.lo<=0<=diff.hi
            got.setdefault((i,j),set()).add((k,jj));tot[1]+=1
        else:
            assert diff.hi<0,(i,j,k,jj,diff)
            tot[2]+=1
 assert got==active;tot[3]+=1
print('whole actual fourth-site interval neighborhood', 'primitive directions/active identity occurrences/strict gaps/banks',*tot)
def dlength(i,j):
 l=length(i,j);return (l,j*(i+j*u)/l,j*j*h/l)
b,c,d0,e0,f0=[dlength(*z) for z in [(0,1),(-1,1),(1,2),(-1,2),(2,1)]]
def sumv(q,arr):
 return [q+sum(z[0]*z[1][0] for z in arr),sum(z[0]*z[1][1] for z in arr),sum(z[0]*z[1][2] for z in arr)]
SS=[sumv(1,[(1,b),(1,c)]),sumv(0,[(1,d0),(1,c),(3,b)]),sumv(8,[(1,d0),(1,e0),(2,f0)])]
gs=[]
for n,(q,qu,qh) in zip((1,2,5),SS):
 gs.append((-2*n*n*h*qu/q**3,n*n/q**2-2*n*n*h*qh/q**3))
det=[gs[i][0]*gs[(i+1)%3][1]-gs[i][1]*gs[(i+1)%3][0] for i in range(3)]
assert all(z.hi<0 for z in det)
print('shape gradient intervals',gs,'three strict pair determinants',det)
# Independent literal rational stock
u0=F(573075,10**7);h0=F(10411194,10**7)
M=[(F(a,10**7),F(b,10**7)) for a,b in [(0,0),(4732349,7099085),(7716838,4208660),(3024771,2900915)]]
def gap(z):
 z=sorted(set(x%1 for x in z));return max([b-a for a,b in zip(z,z[1:])]+[1+z[0]-z[-1]])
vals=[]
for i,j in product(range(-8,9),repeat=2):
 if gcd(i,j)!=1:continue
 l2=(i+j*u0)**2+(j*h0)**2
 if l2<=16:vals.append(h0*gap([i*y-j*x for x,y in M])**2/l2)
c0=max(vals)
assert c0==F(224274022744639085133,2559812509225220000000) and c0>h0/16 and c0<F(876135,10**7)
assert F(21,20)/7==F(3,20)
assert (F(41,20)*7)**2+F(31,200)**2<225
assert F(876135,10**7)+F(900,400**2)/F(26,25)<F(3,32)
print('independent rational stock exact coefficient',c0,'signed directions',len(vals),'finite K>=400 strict cover constants checked')
