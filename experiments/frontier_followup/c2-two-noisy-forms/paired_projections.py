"""Exact regressions for paired-projections.md. No LP or floating point."""
from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb
from random import Random

rng = Random(617)
def dot(x,y):
    return sum(a*b for a,b in zip(x,y))
def sub(x,y):
    return tuple(a-b for a,b in zip(x,y))
def norm2(x):
    return dot(x,x)
def lift(v):
    a = norm2(v)
    z = tuple(2*t/(1+a) for t in v) + ((1-a)/(1+a),)
    assert norm2(z) == 1
    return z

# Local scale D bounds the radius of the projected domain.
D = Q(1,4)
g = Q(1,256)
centers = [(0,0,0),(1,0,0),(1,2,-1),(-2,0,1),(1,0,0),(0,0,2)]
boxes = []
for j,c in enumerate(centers):
    v = tuple(Q(x,24) for x in c)
    if j==4: # pair of extremely close but distinct centers
        v = (v[0],Q(1,2**120),v[2])
    rows = [lift(v)]
    for i in range(3):
        w = tuple(a+Q(int(i==k),2**14) for k,a in enumerate(v))
        rows.append(lift(w))
    for x,y in product(rows,repeat=2):
        assert norm2(x[:3]) <= D*D
        assert norm2(sub(x[:3],y[:3])) <= (g/(16*D))**2
    boxes.append(rows)
boxes.append(boxes[0]) # repeated center, repeated labels
tests = []
for _ in range(128):
    u = tuple(Q(rng.randrange(-4,5),8) for _ in range(4))
    assert norm2(u)<=1
    scores = sorted({dot(u,x) for box in boxes for x in box})
    for lo,hi in zip(scores,scores[1:]):
        if hi-lo>=2*g:
            tests.append((u,-(lo+hi)/2))
assert tests
zero = nonzero = checks = 0
for i,j in combinations(range(len(boxes)),2):
    a,b = boxes[i][0], boxes[j][0]
    d = sub(b[:3],a[:3])
    if norm2(d):
        grad = tuple(z*(b[3]-a[3])/norm2(d) for z in d)
        nonzero += 1
    else:
        grad = (0,0,0)
        zero += 1
    assert norm2(grad) <= (2*D)**2
    for x in boxes[i]+boxes[j]:
        z = a[3]+dot(grad,sub(x[:3],a[:3]))
        assert abs(x[3]-z)<=g/4
        for u,c in tests:
            orig = dot(u,x)+c
            approx = dot(u[:3],x[:3])+u[3]*z+c
            assert abs(orig)>=g and orig*approx>0 and abs(orig-approx)<=g/4
            checks += 1
print(f"paired affine heights: {nonzero} distinct + {zero} coincident; {checks} signed checks")

# Unit circle mesh e(t) for |t|<=1; the left half uses its negative.
def e(t):
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
mesh=0
for m in (2,4,8,16,64,256):
    for k in range(-129,130):
        t=Q(k,129)
        u=Q(round(m*t),m)
        assert norm2(sub(e(t),e(u))) <= Q(1,m)**2
        for s in (-1,1):
            w=tuple(s*a for a in e(t))
            v=tuple(s*a for a in e(u))
            assert norm2(w)==norm2(v)==1
            assert abs(dot(sub(w,v),(Q(3,5),Q(-4,5))))<=Q(1,m)
            mesh+=1
print(f"normal circle mesh including both signs: {mesh}")

# Restricted co-occurrence graphs of an explicit labelled family.
pts = [box[j%2] for j,box in enumerate(boxes)]+boxes[2][1:3]
h=len(pts)
traces={frozenset(i for i,x in enumerate(pts) if dot(u,x)+c>0)
        for u,c in tests}
def graph(T,L):
    return {p for t in T if len(t)<=L for p in combinations(sorted(t),2)}
def project(S):
    return {t&S for t in traces}
samples=0
for mask in range(1,2**h):
    S=frozenset(i for i in range(h) if mask>>i&1)
    T=project(S)
    for L in (2,3,4):
        E=graph(T,L)
        for v in S:
            E2=graph(project(S-{v}),L)
            assert all(v in pair or pair in E2 for pair in E)
        deg=0
        rest=set(S)
        while rest:
            d,v=min((sum(v in pair and set(pair)<=rest for pair in E),v)
                    for v in rest)
            deg=max(deg,d)
            rest.remove(v)
        assert sum(1 for t in T if 0<len(t)<=L) <= len(S)*sum(comb(deg,j) for j in range(L))
        samples+=1
print(f"hereditary pair inclusion and degeneracy counts: {samples}")

# Weighted unit-edge identities for all subsets, multiplicities included.
def packing(band,ell):
    p=[]
    for t in sorted(band,key=lambda z:tuple(sorted(z))):
        if all(2*len(t^u)>=ell for u in p):
            p.append(t)
    assert all(any(2*len(t&u)>=ell for u in p) for t in band)
    return p
cases=0
for ell in (1,2,3,4,5):
    p=packing([t for t in traces if ell<=len(t)<2*ell],ell)
    M=len(p)
    for s in range(1,h+1):
        before=after=0
        for S in map(frozenset,combinations(range(h),s)):
            w=Counter(t&S for t in p)
            tot=sum(min(w[a],w[b]) for a,b in combinations(w,2) if len(a^b)==1)
            assert tot<=5*M
            after+=tot
        for B in map(frozenset,combinations(range(h),s-1)):
            w=Counter(t&B for t in p)
            charge=0
            for v in set(range(h))-B:
                u=Counter(t&B for t in p if v in t)
                charge+=sum(min(u[z],w[z]-u[z]) for z in w)
            assert 4*h*charge >= (h-s+1)*(M-len(w))*ell
            before+=charge
        assert before==after
        cases+=1
print(f"packing, deletion and exact weighted edge double counts: {cases}")

# q=2,1 and small q=1/8; group indices chosen to give rational powers.
mom=0
for q in [Q(1,8),Q(1,2),Q(1),Q(2),Q(4)]:
    step=2*q.denominator
    for j in range(0,step*50,step):
        f=Q(1,2**int(q*j))
        share=Q(1,2**int(q*j/2))
        assert (1+j)*f/share==(1+j)*share
        mom+=1
print(f"geometric moment payment identities: {mom}")
