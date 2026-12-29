#!/usr/bin/env python3
"""Exact tropical-precision lift projection and parabolic union representation."""
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261229)
B=8;DD=F(16);H=2**(22*(B+1));scale_eps=F(1,2**(200*(B+1)))
eta=scale_eps*DD*DD
assert H*(4*H)**4*eta < F(1,2**(5*B+6))
def dot(a,b):return sum((x*y for x,y in zip(a,b)),F(0))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def smul(c,a):return tuple(c*x for x in a)
def neg(a):return smul(-1,a)
def basis(rows):
    # Keep original independent rows, with an independent exact RREF echelon test.
    ech=[];orig=[]
    for row in rows:
        v=list(row)
        for j,w in ech:
            if v[j]:v=[a-v[j]*b for a,b in zip(v,w)]
        pivot=next((j for j,a in enumerate(v) if a),None)
        if pivot is not None:
            v=[a/v[pivot] for a in v]
            ech.append((pivot,v));ech.sort(key=lambda t:t[0])
            orig.append(row)
    return orig
def solve(A,b):
    n=len(b);M=[list(row)+[v] for row,v in zip(A,b)]
    for j in range(n):
        k=next(k for k in range(j,n) if M[k][j])
        M[j],M[k]=M[k],M[j]
        M[j]=[v/M[j][j] for v in M[j]]
        for k in range(n):
            if k!=j:
                c=M[k][j];M[k]=[v-c*w for v,w in zip(M[k],M[j])]
    return [row[-1] for row in M]
def lift(p):x,y=p;return (x,y,y*y,F(1))
def snap(points,l,truth):
    W=[lift(p) for p in points]
    raw=[dot(l,w) for w in W]
    ranks=[]
    for j in range(5):
        tj=eta*(4*H)**j
        bb=basis(w for w,v in zip(W,raw) if abs(v)<=tj)
        ranks.append(len(bb))
        assert len(bb)<=3
        if j and ranks[-1]==ranks[-2]:
            j0=j-1;break
        prev=bb
    else:raise AssertionError("no rank stabilization")
    bb=prev
    if bb:
        gram=[[dot(u,v) for v in bb] for u in bb]
        coef=solve(gram,[dot(l,u) for u in bb])
        correction=tuple(sum((c*u[k] for c,u in zip(coef,bb)),F(0)) for k in range(4))
        l0=add(l,neg(correction))
    else:l0=l
    vals=[dot(l0,w) for w in W]
    assert l0[2]>F(1,2) and l0[0]!=0
    assert max((abs(v-u) for v,u in zip(vals,raw)),default=0)<=H*eta*(4*H)**j0
    tied=sorted((points[i][1],i) for i,v in enumerate(vals) if v==0)
    assert len(set(y for y,i in tied))==len(tied)
    for i,v in enumerate(vals):
        if v:assert (v<0)==truth[i]
    # Tied actual membership is at most two intervals in y order.
    groups=[]
    for j,(y,i) in enumerate(tied):
        if truth[i]:
            if not groups or groups[-1][-1]!=j-1:groups.append([j])
            else:groups[-1].append(j)
    assert len(groups)<=2
    polys=[]
    if not groups:polys=[(F(0),F(0),F(0),F(1))]
    else:
        for g in groups:
            j,k=g[0],g[-1]
            lo=(tied[j-1][0]+tied[j][0])/2 if j else tied[j][0]-1
            hi=(tied[k][0]+tied[k+1][0])/2 if k+1<len(tied) else tied[k][0]+1
            polys.append((F(0),-lo-hi,F(1),lo*hi))
    merged=[False]*len(points);checks=0
    least=min((abs(v) for v in vals if v),default=F(1))
    for P in polys:
        magn=max((abs(dot(P,w)) for w in W),default=F(1))
        eps=least/(2*(magn+1))
        plane=add(l0,smul(eps,P))
        for i,w in enumerate(W):
            z=dot(plane,w)
            assert z!=0
            merged[i]|=z<0;checks+=1
    assert merged==truth
    return len(bb),len(groups),len(tied),checks
base=[(y*y,y) for y in map(lambda j:F(j,2),range(-6,7))]
points=sorted(set(base+[(x+dx,y) for x,y in base for dx in [F(-1,2),F(1,2)]]))
def phys(gamma,beta,C,D,E):
    det=gamma-beta*beta;assert det>0
    h=-(C-beta*D)/(2*det);v=-(-beta*C+gamma*D)/(2*det)
    radius=gamma*h*h+2*beta*h*v+v*v-E
    assert radius>0
    return h,v,radius
def physical(XY,gamma,beta,h,v,rr):
    x,y=XY;X=x-h;Y=y-v
    return gamma*X*X+2*beta*X*Y+Y*Y-rr
eps=scale_eps/16
families=[(eps,F(0)),(eps,eps/4),(eps,-eps/4),(eps*eps,eps/10),(eps*eps,-eps/10)]
counts=[0,0,0];ranks={};gtypes={}
for k,(gamma,beta) in enumerate(families):
    assert gamma+2*abs(beta)<scale_eps
    for off,dy,const in product([F(0),-5*gamma,F(1,4)], [F(0),gamma,F(1,4)],[F(0),4*gamma,F(-1,2)]):
        C=-1+off;D=dy;E=const
        h,v,rr=phys(gamma,beta,C,D,E)
        l=(C,D,F(1),E)
        for closed in [False,True]:
            truth=[]
            for p in points:
                x,y=p
                val=physical(p,gamma,beta,h,v,rr)
                assert val==dot(l,lift(p))+gamma*x*x+2*beta*x*y
                truth.append(val<=0 if closed else val<0)
            rank,nblock,ntie,checks=snap(points,l,truth)
            if off==-5*gamma and dy==0 and const==4*gamma and k in [0,1,2]:assert nblock==2
            counts[0]+=1;counts[1]+=len(points);counts[2]+=checks
            ranks[rank]=ranks.get(rank,0)+1;gtypes[nblock]=gtypes.get(nblock,0)+1
print("near-rank-one rotated actual traces / physical forms / lift signs",counts)
print("rank counts",ranks,"tie blocks",gtypes)
# Direct lex low-linear-x case, with actual mixed rows and cross terms.
stock=[(F(x,2),F(y,2)) for y,x in product(range(-8,9),repeat=2)]
stock=sorted(stock,key=lambda p:(p[1],p[0]))
lx=F(1,2)**(2*B)
checks=0;mixedness=0
for gamma,beta in families:
    for C,D,E in product([F(0),lx*lx/(16*DD),-lx*lx/(16*DD)],[F(0),F(1),F(-1)],[F(-1),F(-4),F(-1,4)]):
        h,v,rr=phys(gamma,beta,C,D,E)
        for closed in [False,True]:
            bits=[]
            for p in stock:
                val=physical(p,gamma,beta,h,v,rr)
                assert val==p[1]**2+gamma*p[0]**2+2*beta*p[0]*p[1]+C*p[0]+D*p[1]+E
                bits.append(val<=0 if closed else val<0)
            assert sum(v and (i==0 or not bits[i-1]) for i,v in enumerate(bits))<=3
            checks+=len(stock)
            rows={}
            for p,val in zip(stock,bits):rows.setdefault(p[1],[]).append(val)
            assert sum(any(v) and not all(v) for v in rows.values())<=2
            mixedness+=sum(any(v) and not all(v) for v in rows.values())
print("low-x linear term actual lex signs",checks,"mixed rows",mixedness)
