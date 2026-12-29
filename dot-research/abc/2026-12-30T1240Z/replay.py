#!/usr/bin/env python3
"""Exact product anchor/triple construction for sharp shape-width palettes."""
from fractions import Fraction as F
from itertools import combinations,product
def isprime(p):return p>1 and all(p%d for d in range(2,int(p**0.5)+1))
def circle(t):return (F(1)-t*t)/(F(1)+t*t),2*t/(F(1)+t*t)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def mul(k,p):return tuple(k*x for x in p)
def test(m,a,b,rot):
    p=next(p for p in range(m+1,2*m) if isprime(p) and p>3);B=3*p
    A=sorted(sum(pow(i,j,p)*B**(j-1) for j in range(1,4)) for i in range(1,m+1))
    g=F(1,4*max(A));xs=[g*z for z in A];assert g<F(1,100)
    roots=list(combinations(range(m),3))
    assert len(set(sum(xs[i] for i in I) for I in roots))==len(roots)
    eta=g**8;theta=g**20;kappa=g**40;tau=g**20;omega=g**20;mu=g**200
    eps=mu*kappa**3/theta
    e=10000*g**20;J=6/g**2
    assert e*2*J<F(1,2) and 3*e<eta
    radius=4*J*eta
    assert radius<g/100
    assert 4*kappa**2+1000*mu<g/100
    P=[]
    for i,x in enumerate(xs):
        for sign in (-1,1):
            v=kappa*(x+sign*tau);U=circle(v);H=x**3+sign*eta
            P.append(("v",i,sign,mul(1+eps*H/2,U),U))
    levs=[list(F(j,4*m) for j in range(a))]
    if rot:levs.append([F(j,4*m) for j in range(b)])
    for j,levels in enumerate(levs):
        for i,z in enumerate(levels):
            for sign in (-1,1):
                v=omega*F(2*i+1+(sign+1)//2,2*(len(levels)+1));X,Y=circle(v)
                U=(-X,-Y) if j==0 else (-Y,X)
                P.append((j,i,sign,mul(1+mu*(-z+sign*eta)/2,U),U))
    assert len(set(p for _,_,_,p,_ in P))==len(P)
    assert all(dot(N,q)<dot(N,p) for _,_,_,p,N in P for _,_,_,q,_ in P if q!=p)
    # Exact basis coefficient & radial approximation bounds, uniform in all unknowns.
    feats=[]
    for j,i,sign,P0,_ in P:
        x,y=P0;AA=x*x-y*y-4*x+3;BB=2*y*(x-1)
        yfeat=[F(1),y/(2*kappa),(1-x)/(2*kappa*kappa)]
        zfeat=[AA/8+(BB/8 if rot else 0)]
        if rot:zfeat.append(-BB/2)
        if j=="v":
            const=(dot(P0,P0)-1)/eps
            Z=xs[i]
            assert abs(const-Z**3-sign*eta)<e
            assert sum(abs(v-u) for v,u in zip(yfeat,[1,Z,Z*Z]))<e
            zfeat=mul(mu/eps,zfeat)
            assert sum(abs(z) for z in zfeat)<e
        else:
            const=(dot(P0,P0)-1)/mu
            assert abs(const+levs[j][i]-sign*eta)<e
            yfeat=mul(eps/mu,yfeat)
            assert sum(abs(v) for v in yfeat)<e
            assert sum(abs(v-int(k==j)) for k,v in enumerate(zfeat))<e
        feats.append((const,yfeat,zfeat))
    nsign=0;shapes=[];tracekeys=set()
    for ids in product(*(range(len(L)) for L in levs)):
        z=[L[i] for L,i in zip(levs,ids)]
        h=mu*z[0]/8;k=mu*(z[0]/8-z[1]/2) if rot else F(0)
        Q=(1+h,k,1-h)
        assert Q[0]*Q[2]-Q[1]**2>0
        for I in roots:
            a0,a1,a2=[xs[i] for i in I]
            y=(-a0*a1*a2,a0*a1+a0*a2+a1*a2,-a0-a1-a2)
            l=-4*h-eps*y[2]/(2*kappa*kappa)
            mm=-2*k+eps*y[1]/(2*kappa)
            c=3*h+eps*y[2]/(2*kappa*kappa)+eps*y[0]
            det=1-h*h-k*k
            cx=-(Q[2]*l-Q[1]*mm)/(2*det);cy=-(Q[0]*mm-Q[1]*l)/(2*det)
            rad=1-c+(Q[2]*l*l-2*Q[1]*l*mm+Q[0]*mm*mm)/(4*det)
            assert rad>0
            tr=[]
            for (j,i,sign,P0,_),(const,fy,fz) in zip(P,feats):
                if j=="v":
                    X=xs[i];W=(X-a0)*(X-a1)*(X-a2)
                    pred=sign<0 if i in I else W<0
                    scale=eps
                else:
                    pred=sign<0 if i==ids[j] else z[j]<levs[j][i]
                    scale=mu
                val=const+dot(fy,y)+dot(fz,z)
                assert abs(val)>eta/2 and (val<0)==pred
                xx,yy=P0
                raw=Q[0]*xx*xx+2*Q[1]*xx*yy+Q[2]*yy*yy+l*xx+mm*yy-1+c
                assert raw==scale*val
                DX,DY=xx-cx,yy-cy
                assert (Q[0]*DX*DX+2*Q[1]*DX*DY+Q[2]*DY*DY<rad)==pred
                tr.append(pred);nsign+=1
            assert tuple(tr) not in tracekeys;tracekeys.add(tuple(tr))
            shapes.append((h,k,rad))
    assert len(set(shapes))==len(shapes)
    print("rotated" if rot else "coaxial","sites",len(P),"fixed_metric_chains",len(levs[0])*(len(levs[1]) if rot else 1),"distinct_trace_shape_witnesses",len(shapes),"exact_physical_signs",nsign)
test(5,3,1,False)
test(5,2,3,True)
print("All exact width-sensitive shape-palette controls passed.")
