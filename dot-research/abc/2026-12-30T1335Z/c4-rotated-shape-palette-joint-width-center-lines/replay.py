#!/usr/bin/env python3
"""Exact rotated joint width/line actual shape palette, local cubic and two anchors."""
from fractions import Fraction as F
from itertools import combinations,product
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mul(k,a):return tuple(k*x for x in a)
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def rot(U,V):return (U[0]*V[0]-U[1]*V[1],U[1]*V[0]+U[0]*V[1])
def inverse(A):
    n=len(A);M=[list(row)+[F(i==j) for j in range(n)] for i,row in enumerate(A)]
    for i in range(n):
        j=next(j for j in range(i,n) if M[j][i]);M[i],M[j]=M[j],M[i]
        q=M[i][i];M[i]=[z/q for z in M[i]]
        for j in range(n):
            if j!=i:
                q=M[j][i];M[j]=[x-q*y for x,y in zip(M[j],M[i])]
    return [r[n:] for r in M]
def test(m,a,b):
    P0=next(p for p in range(m+1,2*m) if all(p%d for d in range(2,int(p**.5)+1)) and p>3)
    B=3*P0;A=sorted(sum(pow(i,j,P0)*B**(j-1) for j in range(1,4)) for i in range(1,m+1))
    g=F(1,4*max(A));xs=[g*z for z in A];Ilist=list(combinations(range(m),3))
    assert len({sum(xs[i] for i in I) for I in Ilist})==len(Ilist)
    c,s=F(12,13),F(5,13);n=(c,s)
    L=(c*c-s*s)/s;Dh=-(1+2*c*c);Dk=2*c**3/s;Dv=-2/s
    Bh=8*s*s;Bk=-4*c*(c*c+3*s*s)/s;Bv=4/s;uh=-Bh/Bk;uv=-Bv/Bk
    assert Dk>4 and Bk<0 and uv!=0
    def features(p):
        x,y=p;rh=x*x-y*y-4*c*x-Dh;rk=2*x*y+2*L*x-Dk;rv=-2*(c*x+s*y-1)/s
        return rh+uh*rk,rv+uv*rk,rk
    eta=g**8;tau=g**20;omega=g**20;kappa=g**40;mu=g**200;theta=g**20;eps=mu*kappa**3/theta;zeta=1000*mu
    e=10**6*g**20;J=6/g**2
    assert 1000*zeta*zeta/eps<e
    P=[]
    for i,x in enumerate(xs):
        for sign in (-1,1):
            U=rot(n,unit(kappa*(x+sign*tau)));P.append(("v",i,sign,mul(1+eps*(x**3+sign*eta)/2,U),U))
    prodanc=[(F(0),F(1)),(F(0),F(-1))]
    M0=[features(p)[:2] for p in prodanc];IA=inverse(M0);KA=max(sum(map(abs,row)) for row in IA)
    J=max(J,KA);assert 2*J*e<F(1,2) and 3*e<eta
    rad=4*J*eta;assert rad<g/100
    step=F(1,100*m);zlevels=[F(i)*step for i in range(a)];vlevels=[F(j)*step for j in range(b)]
    levels=[sorted({m0*z+m1*v for z,v in product(zlevels,vlevels)}) for m0,m1 in M0]
    for j,A in enumerate(prodanc):
        for i,Z in enumerate(levels[j]):
            for sign in (-1,1):
                t=omega*F(2*i+1+(sign+1)//2,2*(len(levels[j])+1));U=rot(A,unit(t))
                P.append((j,i,sign,mul(1+mu*(-Z+sign*eta)/2,U),U))
    commonanc=[unit(F(t)) for t in (-2,F(-1,2),0,F(1,2),2)]
    def commonfeat(p):x,y=p;return (x*x-y*y,2*x*y,x,y,F(1))
    IK=inverse([commonfeat(p) for p in commonanc]);KC=max(sum(map(abs,row)) for row in IK)
    B0=4*KC*zeta;assert 1000*B0*B0/eps<e
    for i,A in enumerate(commonanc):
        for sign in (-1,1):
            U=rot(A,unit(sign*omega));P.append(("a",i,sign,mul(1+sign*zeta/2,U),U))
    assert len(set(p for _,_,_,p,_ in P))==len(P)
    assert all(dot(N,q)<dot(N,p) for _,_,_,p,N in P for _,_,_,q,_ in P if p!=q)
    feats=[]
    for kind,i,sign,p,_ in P:
        x,y=p;AO,BO,RK=features(p)
        Y=[F(1),(c-x)/(2*s*kappa),RK/(Bk*kappa*kappa)]
        Z=[AO,BO]
        if kind=="v":
            X=xs[i];const=(dot(p,p)-1)/eps
            assert abs(const-X**3-sign*eta)<e
            assert sum(abs(y-x) for y,x in zip(Y,[1,X,X*X]))<e
            Z=mul(mu/eps,Z);assert sum(map(abs,Z))<e
        elif kind=="a":
            assert sum(abs(x-y) for x,y in zip(commonfeat(p),commonfeat(commonanc[i])))<100*omega+100*zeta
            assert abs(dot(p,p)-1-sign*zeta)<zeta*zeta
            const=None
        else:
            const=(dot(p,p)-1)/mu
            assert abs(const+levels[kind][i]-sign*eta)<e
            Y=mul(eps/mu,Y);assert sum(map(abs,Y))<e
            assert sum(abs(x-y) for x,y in zip(Z,M0[kind]))<e
        feats.append((const,Y,Z))
    def cov(h,k,M):
        D=1-h*h-k*k
        return (M*(1-h)/D,-M*k/D,M*(1+h)/D)
    def order(S,T):
        a,b,c=S;d,e,f=T
        ds=a*c-b*b;dt=d*f-e*e;trace=(c*d+a*f-2*b*e)/ds;det=dt/ds
        assert det>1 and trace**3-3*det*trace<det+det**2
    nsign=0;keys=set();lines=set();count=0;comps=0
    for zh,zv in product(zlevels,vlevels):
        targets=[dot(row,(zh,zv)) for row in M0];z=(zh,zv)
        h=mu*zh;V=mu*zv;lines.add(V);shapes=[]
        for I in Ilist:
            a,b,d=[xs[i] for i in I];Y=(-a*b*d,a*b+a*d+b*d,-a-b-d)
            k=uh*h+uv*V+eps*Y[2]/(Bk*kappa*kappa)
            H1=eps*Y[1]/(4*s*kappa);H=2*c*h-L*k+(c/s)*V+H1
            M=1+Dh*h+Dk*k+Dv*V-2*c*H1-eps*Y[0]
            assert M>0 and 1-h*h-k*k>0
            shapes.append((k,cov(h,k,M)))
            tr=[]
            for (kind,i,sign,p,_),(const,Yf,Zf) in zip(P,feats):
                xx,yy=p;dx=xx-H;dy=yy-V
                power=(1+h)*dx*dx+2*k*dx*dy+(1-h)*dy*dy-M
                if kind=="v":
                    X=xs[i];W=(X-a)*(X-b)*(X-d);pred=sign<0 if i in I else W<0
                    assert abs(power/eps-W-sign*eta)<4*e
                elif kind=="a":pred=sign<0
                else:
                    Z=levels[kind][i];target=targets[kind];pred=sign<0 if Z==target else target<Z
                    assert abs(power/mu-(target-Z+sign*eta))<4*e
                assert power!=0 and (power<0)==pred
                tr.append(pred);nsign+=1
            assert tuple(tr) not in keys;keys.add(tuple(tr));count+=1
        shapes.sort()
        for (_,S),(_,T) in zip(shapes,shapes[1:]):order(S,T);comps+=1
    print("physical_sites",len(P),"strict_source_shape_chains",len(zlevels)*len(vlevels),"shared_center_lines",len(lines),"incompatible_requests",count,"exact_adjacent_comparisons",comps,"full_strict_signs",nsign)
test(5,2,2)
print("All exact rotated joint shape-palette controls passed.")
