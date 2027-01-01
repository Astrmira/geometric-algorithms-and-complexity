from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
import random

def sg(x):return (x>0)-(x<0)
def circ(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def cm(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def det(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def trim(p):
    p=list(p)
    while p and p[-1]==0:p.pop()
    return tuple(p)
def pa(a,b):
    return trim((a[i] if i<len(a) else F(0))+(b[i] if i<len(b) else F(0)) for i in range(max(len(a),len(b))))
def pn(a):return tuple(-x for x in a)
def ps(a,b):return pa(a,pn(b))
def pm(a,b):
    if not a or not b:return ()
    z=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):z[i+j]+=x*y
    return trim(z)
def pc(a,s):return trim(x*s for x in a)
def pdet(a,b,c):
    return pa(ps(pm(a[0],ps(pm(b[1],c[2]),pm(b[2],c[1]))),
                 pm(a[1],ps(pm(b[0],c[2]),pm(b[2],c[0])))),
              pm(a[2],ps(pm(b[0],c[1]),pm(b[1],c[0]))))
def pzero(p):return not p
def peval(p,e):
    x=F(0)
    for y in p[::-1]:x=x*e+y
    return x
def pbound(p):return sum(map(abs,p),F(0))
def pdiffbound(p):return sum(map(abs,p[1:]),F(0))
def raw_rows(zs):
    X=[];V=[]
    for z in zs:
        z2=cm(z,z);g=cm(z,z2)[0]
        r=(F(1),g)
        X.append(((F(1),),pc(r,z[0]),pc(r,z[1])))
        rr=pm(r,r)
        V.append((pc(rr,z2[0]),pc(rr,z2[1]),trim((2*g,g*g))))
    ids=list(combinations(range(len(zs)),4));rows=[]
    for A in ids:
        xx=[X[i] for i in A]
        w=[pc(pdet(*(xx[:i]+xx[i+1:])),(-1)**i) for i in range(4)]
        assert all(w)
        for j in range(3):
            z=()
            for i in range(4):z=pa(z,pm(w[i],xx[i][j]))
            assert not z
        L=[]
        for j in range(3):
            z=()
            for i in range(4):z=pa(z,pm(w[i],V[A[i]][j]))
            L.append(z)
        assert max(map(len,L))<=5
        rows.append(tuple(L))
    return ids,rows

def geometry_topes(rows):
    # All strict affine sign cells enumerated by sectors adjacent to
    # actual exact vertices. Every cell has such a vertex in closure.
    topes=set();verts=set()
    for a,b in combinations(rows,2):
        d=a[0]*b[1]-a[1]*b[0]
        assert d
        x=(a[1]*b[2]-a[2]*b[1])/d
        y=(a[2]*b[0]-a[0]*b[2])/d
        verts.add((x,y))
    for x,y in verts:
        ss=[sg(a[0]*x+a[1]*y+a[2]) for a in rows]
        zero=[i for i,v in enumerate(ss) if v==0]
        assert len(zero)>=2
        for j in zero:
            a,b,_=rows[j]
            tangent=(-b,a)
            for direction in [-1,1]:
                for side in [-1,1]:
                    s=list(ss)
                    for k in zero:
                        s[k]=side if k==j else direction*sg(dot(rows[k][:2],tangent))
                        assert s[k]
                    topes.add(tuple(s))
    return topes,verts

rng=random.Random(7171)
banks,lines,pairpolys,triplepolys,structural,endpoint_checks,vertices,topes,spd_vertices=0,0,0,0,0,0,0,0,0
for n in [5,6,7]:
    for bank in range(1 if n==7 else 2):
        ts=sorted(F(rng.randint(-500,500),rng.randint(50,200)) for _ in range(n))
        assert len(set(ts))==n
        zs=list(map(circ,ts))
        ids,rows=raw_rows(zs)
        banks+=1;lines+=len(rows)
        polys=[]
        for a,b in combinations(rows,2):
            p=ps(pm(a[0],b[1]),pm(a[1],b[0]))
            assert p and p[0] and len(p)<=9
            polys.append(p);pairpolys+=1
        for (A,a),(B,b),(C,c) in combinations(zip(ids,rows),3):
            p=pdet(a,b,c)
            triplepolys+=1
            if len(set(A+B+C))<=5:
                assert pzero(p)
                structural+=1
            else:
                assert p and p[0] and len(p)<=13
                polys.append(p)
        # Exact uniform e-interval certificate. For all e≤eta<=1,
        # |P(e)-P(0)| ≤ e sum_{j>=1}|c_j| ≤ delta/4.
        delta=min(abs(p[0]) for p in polys)
        H=max([F(1)]+[pdiffbound(p) for p in polys])
        R=max([F(1)]+[pbound(p) for row in rows for p in row])
        Bbound=8*R*R/delta+1
        eta=min(F(1,100),delta/(4*H),1/(4*Bbound))
        assert eta>0
        for p in polys:
            assert eta*pdiffbound(p)<=abs(p[0])/4
        R0=[tuple(peval(p,F(0)) for p in row) for row in rows]
        # Exact all tope replay at both endpoints of certified subintervals.
        ts0,V0=geometry_topes(R0)
        for e in [eta/2,eta]:
            for p in polys:
                assert sg(peval(p,e))==sg(p[0])
                endpoint_checks+=1
            Re=[tuple(peval(p,e) for p in row) for row in rows]
            te,Ve=geometry_topes(Re)
            assert te==ts0 and len(Ve)==len(V0)
            for x,y in Ve:
                assert abs(x)+abs(y)<=Bbound
                assert e*(abs(x)+abs(y)+1)<=F(1,4)
                assert e*e*(x*x+y*y)<1
                spd_vertices+=1
            vertices+=len(Ve);topes+=len(te)
print("MATCH",banks,lines,pairpolys,triplepolys,structural,endpoint_checks,vertices,topes,spd_vertices)
