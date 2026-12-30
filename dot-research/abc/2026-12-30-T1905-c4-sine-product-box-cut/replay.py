from itertools import combinations, product
from math import atan2, pi
from random import Random
from fractions import Fraction as F
from sine_product_box_v2 import choose,verify_box,sine_interval,prod

rng=Random(20261230)
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def angle(a,b,c):
    # Angle at b of triangle abc. Sine squared rational, cosine sign integer;
    # numeric angle only for the candidate-selection control.
    u,v=sub(a,b),sub(c,b);D=dot(u,v);K=abs(cross(u,v));assert K>0
    return F(K*K,dot(u,u)*dot(v,v)),(D>0)-(D<0),atan2(K,D)/pi

def cycle(P):
    O=P[0];A=P[1:];N=[];D=[]
    for a,b in zip(A,A[1:]+A[:1]):
        N.append(angle(O,a,b));D.append(angle(O,b,a))
        assert N[-1][0]/D[-1][0]==F(dot(sub(b,O),sub(b,O)),dot(sub(a,O),sub(a,O)))
    assert prod([x[0] for x in N])==prod([x[0] for x in D])
    return N,D

def newstock(k):
    P=[]
    while len(P)<k+1:
        p=(rng.randrange(-1000,1001),rng.randrange(-1000,1001))
        if p not in P and all(cross(sub(b,a),sub(p,a)) for a,b in combinations(P,2)):P.append(p)
    return P

def box_from_arrays(n,d):
    z=choose(n,d);assert z is not None
    swap,L,U,fold,score=z;L=list(map(F,L));U=list(map(F,U));lo,hi=verify_box(L,U)
    if swap:n,d=d,n
    assert all(float(l)<min(a,1-a) for l,a in zip(L,n));assert all(u==F(1,2) or (a>1-float(u) if f else a<float(u)) for u,a,f in zip(U,d,fold))
    return swap,L,U,fold

def row_holds(N,D,box):
    swap,L,U,fold=box
    if swap:N,D=D,N
    for (z,_,_),l in zip(N,L):
        lo,hi=sine_interval(l)
        if z<=lo*lo:return True
    for (z,s,_),u,f in zip(D,U,fold):
        if u==F(1,2):continue
        if (not f and s<=0) or (f and s>=0):return True
        lo,hi=sine_interval(u)
        if z>=hi*hi:return True
    return False

# Abstract strict mixed-acute discrepancy independent of the previous domination test.
a=[.1,.4,.4];b=[.2,.2,.2]
assert not all(x>y for x,y in zip(sorted(a),sorted(b))) and not all(x>y for x,y in zip(sorted(b),sorted(a)))
lo,hi=verify_box([F(9,100),F(39,100),F(39,100)],[F(21,100)]*3)
print('mixed-size threshold products (display approximate only)',float(lo),float(hi),'EXACT PASS')
# Reflections of every individual angle do not affect product selection or correctness.
boxes={k:[] for k in (3,4,5)}
for k in boxes:
    na=a+[.34]*(k-3);da=b+[.34]*(k-3)
    for signs in product((0,1),repeat=2*k):
        n=[1-x if s else x for x,s in zip(na,signs[:k])];d=[1-x if s else x for x,s in zip(da,signs[k:])]
        boxes[k].append(box_from_arrays(n,d))
    # Include product-side reversal and random mixed-size candidate tests.
    for _ in range(80):
        n=[rng.uniform(.03,.97) for _ in range(k)];d=[rng.uniform(.03,.97) for _ in range(k)]
        z=choose(n,d)
        if z and z[-1]>0:boxes[k].append(box_from_arrays(n,d))
    print('k',k,'exact synthetic separation boxes',len(boxes[k]),flush=True)
    literal=tests=0
    for _ in range(60):
        N,D=cycle(newstock(k));literal+=k
        # Do not reject any actual cycle, independent of finite float rounding.
        z=choose([x[2] for x in N],[x[2] for x in D]);assert z is None
        for box in boxes[k]:assert row_holds(N,D,box);tests+=1
    print('k',k,'literal squared sine ratios',literal,'physical branch-cover controls',tests,'PASS',flush=True)
