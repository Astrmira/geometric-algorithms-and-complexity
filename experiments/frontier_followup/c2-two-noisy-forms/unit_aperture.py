"""Finite controls for unit-aperture.md. Only stdlib; no real arithmetic."""
from fractions import Fraction as Q
from itertools import product
from math import isqrt

E = (0, 0, 1)


def add(x, y):
    return tuple(a+b for a,b in zip(x,y))


def mul(a, x):
    return tuple(a*b for b in x)


def sub(x, y):
    return add(x, mul(-1,y))


def dot(x,y):
    return sum(a*b for a,b in zip(x,y))


def n2(x):
    return dot(x,x)


def rbase(s,b):
    return int(bin(s)[2:],b) if b <= 36 else sum(b**i for i in range(s.bit_length()) if s>>i&1)


def rows(d):
    n=2**d
    return [(i,u,w) for i in range(d+1) for u in range(0,n,2**i)
            for w in range(0,n,2**(d-i))]


def match(d,row,cell):
    i,u,w=row
    s,t=cell
    return u<=s<u+2**i and w<=t<w+2**(d-i)


def eligible(d,row):
    i,u,w=row
    return u>>i&1 == 0 and w>>(d-i)&1 == 0


def controls(d,T0,D,A):
    b=2**(12+6*d)
    m=6*d*d+15*d+4
    rho=Q(1,2**(((T0-1).bit_length()+1)//2))
    lam=Q(1,2**(m+20))
    sig,h=lam*D*rho,lam*A*rho
    P=A*D
    gap=P**2/T0**2/2**(6*m+100)
    den=2**(gap.denominator.bit_length()+8)
    n=2**d
    labels=rows(d)
    cells=list(product(range(n),repeat=2))
    X=[Q(rbase(i,b),b**d) for i in range(n)]
    y=[1+Q(rbase(i,8),8**d) for i in range(n)]
    points=[]
    cs=[]
    for i,u,w in labels:
        th=Q(b**i,16*b**d)
        g,a,T=X[u]+th,th**2*y[w],th**2*(y[w]**2-Q(1,4*8**(2*i)))
        U=1+sig**2*g**2/4
        p=(sig*g/U,sig**2*h*a,-sig**2*g**2/(2*U)+sig**2*h**2*T)
        assert abs(n2(add(p,E))-1)<=8*sig**2*h**2
        points.append((p,g,a,T,U))
    for s,t in cells:
        q=1+h*h*y[t]**2
        V=(1-h*h*y[t]**2)/q
        c=(2*sig*h*h*X[s]*y[t]**2,2*h*y[t]/q,-V-sig**2*h**2*X[s]**2*y[t]**2)
        assert abs(n2(c)-1)<=32*sig**2*h**2
        cs.append((c,X[s],y[t],q,V))

    # Check (7), (9) including horizontal and vertical failures.
    step=1 if d<=2 else 7
    ident=0
    for r,(p,g,a,T,U) in enumerate(points[::step]):
        for j,(c,x,Y,q,V) in enumerate(cs[::step]):
            F=Y**2*(g-x)**2-2*a*Y+T
            assert (F<0)==match(d,labels[r*step],cells[j*step])
            assert abs(F)>=Q(1,8*2**(2*m))
            Z=-g**2/(2*U)+h**2*T
            f=(T*(1-sig**2*g**2/(2*U))+sig**2*h**2*T**2/2+sig**2*a**2/2
               +x**2*Y**2*V+sig**2*h**2*x**4*Y**4/2+2*h**2*x**2*Y**4
               -2*g*x*Y**2/U-2*a*Y/q-Z*(2*Y**2/q-sig**2*x**2*Y**2))
            assert f==(n2(sub(p,c))-1)/(2*sig**2*h**2)
            assert abs(f-F)<=1000*(sig**2+h**2)
            ident+=1

    # The rotation and cross-tile identity are checked before rounding.
    def chart(idx):
        side=int(1/rho)
        v=mul(rho/64,divmod(idx,side))
        t=A-D
        z=n2(v)
        u=mul(1/(1+t*t*z/4),(*v,t*z/2))
        p,c=mul(D,u),sub(mul(A,u),E)
        a=sub(E,sub(c,p))
        def rot(x):
            return sub(mul(2*dot(x,a)/n2(a),a),x)
        assert rot(mul(-1,E))==sub(c,p) and n2(sub(c,p))==1
        return p,c,rot,u

    def rnd(x):
        return tuple(round(t*den) for t in x)

    charts=[chart(i) for i in range(T0)]
    for i,(p,c,rot,u) in enumerate(charts):
        for j,(p1,c1,rot1,u1) in enumerate(charts):
            if i==j: continue
            up=points[(3*i+5*j)%len(points)][0]
            uc=cs[(5*i+7*j)%len(cs)][0]
            da,db=rot(up),rot1(add(uc,E))
            base=P*n2(sub(u,u1))
            assert n2(sub(p,c1))-1==base
            diff=(n2(add(up,E))-1+n2(uc)-1+2*dot(sub(c,c1),da)
                  -2*dot(sub(p,p1),db)-2*dot(da,db))
            assert abs(diff)<base/2
            assert n2(sub(add(p,da),add(c1,db)))-1==base+diff

    # Every pair, not just one pair per separation vector.
    pp=[]
    cc=[]
    for p,c,rot,_ in charts:
        pp.append([rnd(add(p,rot(z[0]))) for z in points])
        cc.append([rnd(add(c,rot(add(z[0],E)))) for z in cs])
    assert len(set(sum(pp,[])))==T0*len(points)
    assert len(set(sum(cc,[])))==T0*len(cs)
    assert all(n2(p)<(den*D/2)**2 for group in pp for p in group)
    assert all(n2(add(c,mul(den,E)))<(den*A/2)**2 for group in cc for c in group)
    lo=(den*(1-gap/2))**2
    hi=(den*(1+gap/2))**2
    hits=miss=0
    for a,group in enumerate(pp):
        for b_,centers in enumerate(cc):
            for r,(x0,y0,z0) in enumerate(group):
                for j,(x1,y1,z1) in enumerate(centers):
                    dist=(x0-x1)**2+(y0-y1)**2+(z0-z1)**2
                    if a==b_ and match(d,labels[r],cells[j]):
                        assert dist<=lo
                        hits+=1
                    else:
                        assert dist>=hi
                        miss+=1
    assert hits==T0*n*n*(d+1)
    print(f"d={d} copies={T0} D/A={D/A} dyadic_exp={den.bit_length()-1}"
          f" powers={ident} hits={hits} misses={miss}")


def comb(d):
    grid=list(product(range(2**d),repeat=2))
    lab=[r for r in rows(d) if eligible(d,r)]
    M=len(lab)
    assert M==(d+3)*2**d//4
    masks=[sum(1<<i for i,row in enumerate(lab) if match(d,row,c)) for c in grid]
    # Exhaust all small hitting sets, using the strict global comparator.
    heavy={s for s in masks if s.bit_count()*2**d>M}
    assert all(any(not s&t for t in heavy) for s in range(2**M) if 2*s.bit_count()<M)
    print(f"avoiding d={d} labels={M} strict_heavy_signatures={len(heavy)}")


def tangent(d,T0):
    K=8
    n=2**d
    D=K*8**d
    B=4096*D**2
    R=1024*T0*D*B**d
    def direction(t):
        x,y=Q(1),Q(0)
        for j in range(1,d+1):
            if t>>(d-j)&1:
                u=K*8**j
                a,b=Q(u*u-1,u*u+1),Q(2*u,u*u+1)
                x,y=a*x-b*y,b*x+a*y
        assert x*x+y*y==1
        return x,y
    dirs=list(map(direction,range(n)))
    H=1
    for i in range(1,d+1): H*=(K*8**i)**2+1
    den=512*D*D*H*R**2
    def integer(x):
        y=mul(den,x)
        assert all(t==int(t) for t in y)
        return tuple(map(int,y))
    lab=rows(d)
    grid=list(product(range(n),repeat=2))
    pts=[]
    cs=[]
    for l in range(T0):
        shift=Q(l,4*T0)
        for i,u,w in lab:
            th=Q(B**i,16)
            m=1-Q(1,4*(K*8**i)**2)
            x=shift+(rbase(u,B)+th*m)/R
            pts.append((l,(i,u,w),integer((x,*mul(th**2/(2*R**2),dirs[w])))))
        for s,t in grid:
            v=integer((shift+Q(rbase(s,B),R),*dirs[t]))
            assert n2(v[1:])==den**2
            cs.append((l,(s,t),v))
    for l,r,p in pts:
        for j,z,c in cs:
            powr=n2(sub(c,p))-den**2
            assert (powr<0)==(l==j and match(d,r,z))
            if l==j: assert abs(powr)*3*16**2*D**2*R**2>den**2
            else: assert powr*32*T0**2>den**2
    print(f"line tangent d={d} copies={T0} comparisons={len(pts)*len(cs)}")


def scales():
    # Use log2 J = j, log2 M = j/64 and H >= J.
    count=0
    for j in [128,256,512,1024,2048]:
        M=2**(j//64)
        for w in range(0,j//2,16):
            # d0/c3=2^(-w/2); l=2^((w-j)/2)
            for a in range(0,(j-w)//2+1,j//64):
                u=Q(1,2**a)
                dlt=Q(1,2**(j//2-a))
                for v in (u/(2*M),u,2*u):
                    assert Q(1,M*2**(j//2))<=2*v*dlt
                    assert Q(2**w,2**j)<=v
                    assert 1/(v*dlt)<=2*M*2**(j//2)
                    count+=1
    print("width/partner stress",count)


if __name__=="__main__":
    for d in (1,2,3): comb(d)
    for d,k,x,y in ((1,7,0,0),(2,5,160,0),(2,5,0,160),
                    (3,4,11,9),(4,3,0,0),(5,2,5,40)):
        controls(d,k,Q(1,2**x),Q(1,2**y))
    tangent(3,5)
    scales()
