# Exact rational critical-k checks, including unequal selected powers.
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261231)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm2(x):return dot(x,x)
def field(a,u,d,b,B,c,X,Y):
    return a*norm2(X)+2*dot(u,X)*Y+d*Y*Y+dot(b,X)+B*Y+c

lower_cases=lower_success=upper_cases=0
for k in range(2,7):
    dim=k-1
    vertices=[(F(0),)*dim]+[tuple(F(i==j) for i in range(dim)) for j in range(dim)]
    c0=F(1,4*k*k)
    for e in [6,8,10]:
        h=F(1,2**e)
        # Distinct barycentric projections, all weights at least 1/(2k).
        lam1=[F(1,2*k)]*k;lam1[0]+=F(1,2)
        lam2=[F(1,2*k)]*k;lam2[-1]+=F(1,2)
        Xr,Xs=tuple(lam1[1:]),tuple(lam2[1:])
        assert Xr!=Xs
        for level in range(4):
            x,y=h*2**level,h/F(2**level)
            for scale in [F(1,100*k),F(1,10*k),F(1,k),F(4,k),F(9,k),F(16,k)]:
                a=scale*h*h
                # Different, strictly negative powers at every selected vertex.
                margins=[F(i+1,100*k*k)*h*h for i in range(k)]
                c=-margins[0]
                b=tuple(-margins[i+1]-a-c for i in range(dim))
                for j in range(-6,7):
                    u=tuple(F(j,10*dim)*h for _ in range(dim))
                    if norm2(u)>=a:continue  # A=aI: Schur condition for d=1.
                    assert [field(a,u,1,b,0,c,P,0) for P in vertices]==[-v for v in margins]
                    for L,X in [(lam1,Xr),(lam2,Xs)]:
                        variance=sum(l*norm2(tuple(z-w for z,w in zip(P,X))) for l,P in zip(L,vertices))
                        exact=-sum(l*mv for l,mv in zip(L,margins))-a*variance
                        assert field(a,u,1,b,0,c,X,0)==exact
                        assert variance>=c0*dim
                        assert exact<=-c0*dim*a
                    for bo in range(-10,11):
                        B=F(bo,2)*h
                        lower_cases+=1
                        if field(a,u,1,b,B,c,Xr,x)>0 and field(a,u,1,b,B,c,Xs,-y)>0:
                            lower_success+=1
                            T=dim*a
                            rhs=c0*T*(1/x+1/y)-(x+y)
                            if rhs>0:assert rhs*rhs<16*norm2(u)
                            assert T<(10*k*k)**2*x*y
                            assert (2*dot(u,tuple(xx-yy for xx,yy in zip(Xr,Xs)))
                                    >c0*T*(1/x+1/y)-(x+y))
        # Grid normal via rational stereography; actual flat matrix normalized d=1.
        t=tuple(F(rng.randint(-4,4),10*k)*h for _ in range(dim))
        den=1+norm2(t)
        N=tuple(2*z/den for z in t)+((1-norm2(t))/den,)
        d0=h*h+(1-h*h)*N[-1]**2
        def quad(X,Y):
            v=tuple(X)+(Y,)
            return (h*h*norm2(v)+(1-h*h)*dot(N,v)**2)/d0
        # Almost degenerate chosen points (tiny tangent offsets) allowed.
        sel=[(F(0),)*dim]+[tuple(F(i==j,10**e) for i in range(dim)) for j in range(dim)]
        for H in [64*h,128*h,F(1),F(2)]:
            if H>2 or H<64*h: continue
            delta=4096*h*h/H
            if delta>H:continue
            C0=F(8*k)
            assert H*delta>=4096*h*h
            for X in sel:
                assert quad(X,0)-C0*h*h<0
            for _ in range(25):
                X=tuple(F(rng.randint(-5,5),5) for _ in range(dim))
                for Y in [H,F(2),-delta,F(-2)]:
                    assert quad(X,Y)-H*Y/2-C0*h*h>0
                    upper_cases+=1
assert lower_success>0
print("Unequal negative chosen-power banks:",lower_cases,"real both-guard exclusions:",lower_success)
print("Grid upper signs (nearly dependent chosen tuples):",upper_cases)

# Exact overlap exponent margins for arbitrary fixed k (formulas in proof).
for k in range(2,41):
    eps=F(1,100*(k+1));base=F(2*k)-F(4,k+1)
    for E,G in product(range(k+1),range(3)):
        if E+G==0:continue
        if not E:
            same=F(-k-2+G,k+1)+eps*(5-G)
            delta=-1+F(G-1,k+1)+eps*(5-G)
        else:
            same=F(E+G-k-2,k+1)+eps*(4-G)
            delta=-E+F(G,k+1)+eps*(4-G)
        if E+G<k+2:assert same<0
        assert delta<0
        if G==0 or G==1 and E<k:pow_s=F(2)
        elif G==2 and E==0:pow_s=F(3,2)
        else:pow_s=F(1)
        count_exp=2*k+4-E-G-2*F(k+2,k+1)*pow_s
        assert count_exp<base
print("All overlap exponents verified symbolically for k=2..40")

# Exact affine-span distance factorization in nonorthogonal rational frames.
num=0
for k in range(2,8):
    for _ in range(20):
        pts=[tuple(F(rng.randint(-7,7)) for i in range(k)) for j in range(k)]
        z=tuple(F(rng.randint(-7,7)) for i in range(k))
        base=pts[0]
        projz=tuple(zz-b for zz,b in zip(z,base))
        orth=[]
        for p in pts[1:]:
            v=tuple(pp-b for pp,b in zip(p,base))
            for q in orth:
                factor=dot(v,q)/norm2(q)
                v=tuple(x-factor*y for x,y in zip(v,q))
            if not norm2(v):break
            old=norm2(projz)
            fact=dot(projz,v)/norm2(v)
            new=tuple(a-fact*b for a,b in zip(projz,v))
            if old:
                ratio=1-dot(projz,v)**2/(old*norm2(v))
                assert norm2(new)==old*ratio and 0<=ratio<=1
                num+=1
            projz=new;orth.append(v)
print("Exact sequential distance factorization identities:",num)
