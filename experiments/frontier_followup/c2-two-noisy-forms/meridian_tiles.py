"""Finite exact controls, dyadic floor roots, and integer incidence replay."""
from fractions import Fraction as Q
from itertools import product
from math import isqrt
from unit_aperture import E, add, dot, match, mul, n2, rbase, rows, sub


def floorroot(x,den):
    assert x>0
    t=x.numerator*den**2//x.denominator
    a=isqrt(t)
    assert a*a<=t<(a+1)**2
    return Q(a,den)


def circle(u):
    q=1+u**2/4
    return u/q,(1-u**2/4)/q


def check(d,a0,d0,b0,shrink,upper):
    # Exponents are even where necessary for a rational alpha.
    A,D,B=(Q(1,2**j) for j in (a0,d0,b0))
    assert B<=A and (b0+d0-a0)%2==0
    r0=Q(*upper)
    assert 1<=r0-B<r0<=2
    n=2**d
    base=2**(12+6*d)
    m=6*d*d+15*d+4
    lam=Q(1,2**(m+24))
    P,delta=A*D,(A-D)/r0
    b=lam*lam*B
    alpha=lam*Q(1,2**((b0+d0-a0)//2))
    assert alpha**2==b*D/A
    l=Q(1,2**shrink)
    sig=lam*D*l
    T0=1/(alpha*l*l)
    assert T0.denominator==1
    # The second expression in (7) can be evaluated by exact squares.
    gap=Q(1,2**(6*m+120))*min(B*D*D,alpha*P/lam/T0)
    den=2**(gap.denominator.bit_length()+14)
    proofden=den*den

    # Rational stereographic frame with its fixed longitudinal axis.
    def tile(i,j):
        x,y=i*l/64,j*alpha*l/64
        assert 0<=x<Q(1,64) and 0<=y<Q(1,64)
        sx,cx=circle(delta*x)
        sy,cy=circle(delta*y)
        normal=(cy*sx,sy,-cy*cx)
        u=mul(1/delta,add(normal,E)) if delta else (x,y,Q(0))
        p,c=mul(D,u),sub(mul(A,u),mul(r0,E))
        axes=((cx,Q(0),sx),(-sy*sx,cy,sy*cx),mul(-1,normal))
        for r in range(3):
            for s in range(3):
                assert dot(axes[r],axes[s])==int(r==s)
        def trans(z):
            return tuple(dot(z,a) for a in zip(*axes))
        assert sub(c,p)==mul(r0,normal)
        return u,p,c,axes[0],trans

    # Adjacent meridians and close, middle, and remote sites on each.
    nx=int(1/l)
    ny=int(1/(l*alpha))
    pairs=sorted(set(product([0,min(1,nx-1),nx-1],[0,1,ny//2,ny-1])))
    charts={ij:tile(*ij) for ij in pairs}
    for i,(u,p,c,e1,tr) in charts.items():
        for j,(v,q,f,a1,other) in charts.items():
            if i==j: continue
            s2=n2(sub(u,v))
            assert n2(sub(p,f))-r0*r0==P*s2
            if i[0]==j[0]:
                assert e1==a1 and dot(sub(u,v),e1)==0
                assert s2>=(alpha*l/128)**2
            else:
                assert s2>=(l/128)**2

    def rnd(v):
        return tuple(round(z*den) for z in v)

    lab=rows(d)
    grid=list(product(range(n),repeat=2))
    hpos=[Q(rbase(i,base),base**d) for i in range(n)]
    vpos=[1+Q(rbase(i,8),8**d) for i in range(n)]
    ps=[]
    cs=[]
    for k,u,w in lab:
        th=Q(base**k,16*base**d)
        g=hpos[u]+th
        a=th**2*vpos[w]
        T=th**2*(vpos[w]**2-Q(1,4*8**(2*k)))
        U=-r0+floorroot(r0*r0-sig*sig*(g*g+alpha*alpha*a*a-b*T),proofden)
        assert abs(-2*U/sig**2-g*g/r0)<=10*lam**2
        pt=(sig*g,sig*alpha*a,U)
        assert abs(n2(add(pt,mul(r0,E)))-r0*r0-b*sig**2*T)<=Q(5,proofden)
        ps.append(pt)
    for s,t in grid:
        x,y=hpos[s],vpos[t]
        r=r0*(1-b*y*y)
        V=r0-floorroot(r*r-(b*sig)**2*(x*x*y**4+y*y/alpha**2)+b*sig**2*x*x*y*y,proofden)
        assert abs(V/b-r0*y*y)<=32*lam**2
        c=(b*sig*x*y*y,b*sig*y/alpha,-r0+V)
        assert abs(n2(c)-r*r-b*sig**2*x*x*y*y)<=Q(5,proofden)
        cs.append((add(c,mul(r0,E)),r))
    pts=[]
    balls=[]
    radii=set()
    for i,(_,p,c,_,tr) in charts.items():
        for row,pt in zip(lab,ps):
            z=rnd(add(p,tr(pt)))
            assert n2(z)<(den*D/2)**2
            pts.append((i,row,z))
        for cell,(q,r) in zip(grid,cs):
            z=rnd(add(c,tr(q)))
            assert n2(add(z,mul(den*r0,E)))<(den*A/2)**2
            rint=round(den*r)
            assert den*(r0-B)<=rint<=den*r0
            radii.add(rint)
            balls.append((i,cell,z,(rint-den*gap/2)**2,(rint+den*gap/2)**2))
    assert len(radii)==n
    assert len({x[-1] for x in pts})==len(pts)
    hits=loc=vert=hor=0
    for i,row,(x,y,z) in pts:
        for j,cell,(X,Y,Z),lo,hi in balls:
            d2=(x-X)**2+(y-Y)**2+(z-Z)**2
            if i==j and match(d,row,cell):
                assert d2<lo
                hits+=1
            else:
                assert d2>hi
                if i==j: loc+=1
                elif i[0]==j[0]: vert+=1
                else: hor+=1
    assert hits==len(charts)*n*n*(d+1)
    print(f"d={d} -log2(A,D,B)={a0},{d0},{b0} r0={r0} log2(t)={int(T0).bit_length()-1}"
          f" sampled={len(charts)} hits={hits} misses(local,same,diff)={loc},{vert},{hor}")


if __name__=="__main__":
    check(2,0,0,0,0,(2,1))
    check(2,0,0,0,4,(2,1))
    check(2,120,0,120,3,(3,2))
    check(2,0,120,0,3,(2,1))
    check(2,0,10,170,80,(5,4))
    check(3,10,10,34,2,(5,3))
