#!/usr/bin/env python3
"""Exact free-radius coaxial metric palette with a fixed center-line set."""
from fractions import Fraction as F
from itertools import combinations
def circle(t):return 2*t/(1+t*t),(1-t*t)/(1+t*t)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mul(k,a):return tuple(k*x for x in a)
def test(m,tcount):
    p=next(p for p in range(m+1,2*m) if all(p%d for d in range(2,int(p**.5)+1)) and p>3)
    B=3*p;A=sorted(sum(pow(i,j,p)*B**(j-1) for j in range(1,4)) for i in range(1,m+1))
    g=F(1,4*max(A));xs=[g*a for a in A];Ilist=list(combinations(range(m),3))
    assert len(set(sum(xs[i] for i in I) for I in Ilist))==len(Ilist)
    eta=g**8;theta=tau=omega=g**20;kappa=g**40;mu=g**200;eps=mu*kappa**4/theta
    e=10000*g**20;J=6/g**2
    assert 2*J*e<F(1,2) and 3*e<eta
    rad=4*J*eta;assert rad<g/100
    Delta=F(1,4*m);levels=[j*Delta for j in range(tcount)]
    P=[]
    for i,x in enumerate(xs):
        for sign in (-1,1):
            U=circle(kappa*(x+sign*tau));P.append(("v",i,sign,mul(1+eps*(x**3+sign*eta)/2,U),U))
    for j,q in enumerate(levels):
        for sign in (-1,1):
            t=omega*F(2*j+1+(sign+1)//2,2*(tcount+1));U=mul(-1,circle(t))
            P.append(("a",j,sign,mul(1+mu*(-4*q+sign*eta)/2,U),U))
    assert all(dot(N,q)<dot(N,p) for _,_,_,p,N in P for _,_,_,q,_ in P if p!=q)
    feats=[]
    for kind,i,sign,p,_ in P:
        x,y=p;Fh=y*y-x*x-4*y+3
        Y=[F(1),x/(2*kappa),(1-y)/(2*kappa*kappa)]
        if kind=="v":
            X=xs[i];const=(dot(p,p)-1)/eps
            assert abs(const-X**3-sign*eta)<e
            assert sum(abs(a-b) for a,b in zip(Y,[1,X,X*X]))<e
            Z=mu*Fh/eps;assert abs(Z)<e
        else:
            const=(dot(p,p)-1)/mu
            assert abs(const+4*levels[i]-sign*eta)<e
            Y=mul(eps/mu,Y);assert sum(map(abs,Y))<e
            Z=Fh;assert abs(Z-8)<e
        feats.append((const,Y,Z))
    metrics=set();lines=set();traces=set();nsign=0
    for j,q in enumerate(levels):
        V=mu*q;lines.add(V)
        for I in Ilist:
            a,b,c=[xs[i] for i in I];Y=(-a*b*c,a*b+a*c+b*c,-a-b-c)
            h=(4*V-eps*Y[2]/(kappa*kappa))/(8-4*V)
            z=h/mu;l=eps*Y[1]/(2*kappa);m=-2*(1+h)*V;cc=-h-m+eps*Y[0]
            assert abs(8*z-4*q)<e
            H=-l/(2*(1-h));M=1-cc+l*l/(4*(1-h))+m*m/(4*(1+h))
            assert 0<=h<1 and M>0
            assert h not in metrics;metrics.add(h)
            T=[]
            for (kind,i,sign,p,_),(const,Yf,Zf) in zip(P,feats):
                val=const+dot(Y,Yf)+z*Zf
                if kind=="v":
                    X=xs[i];W=(X-a)*(X-b)*(X-c);pred=sign<0 if i in I else W<0;scale=eps
                else:pred=sign<0 if i==j else q<levels[i];scale=mu
                x,y=p
                assert val*scale==(1-h)*x*x+(1+h)*y*y+l*x+m*y-1+cc
                assert (val<0)==pred and val!=0
                assert (((1-h)*(x-H)**2+(1+h)*(y-V)**2)<M)==pred
                T.append(pred);nsign+=1
            assert tuple(T) not in traces;traces.add(tuple(T))
    print("sites",len(P),"actual_center_lines",len(lines),"distinct_normalized_metric_witnesses",len(metrics),"strict_physical_signs",nsign)
test(5,3)
test(7,2)
print("All exact fixed-center-line free-radius metric-palette controls passed.")
