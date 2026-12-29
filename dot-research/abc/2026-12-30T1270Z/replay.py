#!/usr/bin/env python3
"""Exact coaxis fixed-line width-sensitive shape-palette product witnesses."""
from fractions import Fraction as F
from itertools import combinations,product
def circle(t):return 2*t/(1+t*t),(1-t*t)/(1+t*t)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mul(k,p):return tuple(k*x for x in p)
def test(m,a,b):
    A=m*m+1;L=4*(A+m);g=F(1,L*L);xs=[F(A+i,L) for i in range(1,m+1)]
    assert g<F(1,100)
    Ilist=list(combinations(range(m),2))
    assert len({xs[i]*xs[j] for i,j in Ilist})==len(Ilist)
    eta=g**8;tau=g**20;omega=g**20;kappa=g**40;mu=g**200;eps=mu*kappa**2
    e=10000*g**20;J=20/g
    assert 10*J*e<F(1,2) and 10*e<eta and 20*J*eta<g/100
    Delta=F(1,100*m)
    P=[]
    for i,x in enumerate(xs):
      for s in (-1,1):
        U=circle(kappa*(x+s*tau))
        P.append(("v",i,s,mul(1+eps*(x*x+s*eta)/2,U),U))
    ZA=[4*Delta*j for j in range(b)];ZB=[2*Delta*j for j in range(-(a-1),b)]
    for j,levels in enumerate([ZA,ZB]):
      for i,z in enumerate(levels):
        for s in (-1,1):
          t=omega*F(2*i+1+(s+1)//2,2*(len(levels)+1));X,Y=circle(t)
          U=(-X,-Y) if j==0 else (Y,-X)
          P.append((j,i,s,mul(1+mu*(-z+s*eta)/2,U),U))
    assert len(set(p for _,_,_,p,_ in P))==len(P)
    assert all(dot(N,q)<dot(N,p) for _,_,_,p,N in P for _,_,_,q,_ in P if p!=q)
    feats=[]
    for typ,i,s,p,_ in P:
        x,y=p
        f=[F(1),x/(2*kappa)]
        zf=[y*y-x*x-1,y-1]
        if typ=="v":
            const=(dot(p,p)-1)/eps
            zf=mul(mu/eps,zf)
            X=xs[i]
            assert abs(const-X*X-s*eta)<e
            assert sum(abs(v-u) for v,u in zip(f,[1,X]))<e
            assert sum(abs(v-u) for v,u in zip(zf,[-8*X*X,-2*X*X]))<e
        else:
            const=(dot(p,p)-1)/mu
            f=mul(eps/mu,f)
            assert abs(const-(-[ZA,ZB][typ][i]+s*eta))<e
            assert sum(map(abs,f))<e
            assert sum(abs(v-u) for v,u in zip(zf,[[0,-2],[-2,-1]][typ]))<e
        feats.append((const,f,zf))
    tracekeys=set();shapes=set();linevals=set();nsign=0
    for i in range(a):
      z=i*Delta;h=mu*z
      for j in range(b):
        q=j*Delta;v=-2*(1+h)*q;leading=1-8*z-2*v
        assert leading>F(9,10) and leading<2
        Bidx=j-i+a-1;Aidx=j
        for a0,b0 in Ilist:
            x,y=xs[a0],xs[b0];Y=(leading*x*y,-leading*(x+y))
            l=eps*Y[1]/(2*kappa);mm=mu*v;c=-mu*(z+v)+eps*Y[0]
            cx=-l/(2*(1-h));cy=-mm/(2*(1+h));rad=1-c+l*l/(4*(1-h))+mm*mm/(4*(1+h))
            assert cy==mu*q and rad>0
            linevals.add(cy)
            tr=[]
            for (typ,idx,s,p,_),(const,f,zf) in zip(P,feats):
                X,Y0=p
                if typ=="v":
                    W=leading*(xs[idx]-x)*(xs[idx]-y)
                    pred=(s<0 if idx in (a0,b0) else W<0);scale=eps
                else:
                    wanted=Aidx if typ==0 else Bidx
                    pred=(s<0 if idx==wanted else [ZA,ZB][typ][wanted]<[ZA,ZB][typ][idx]);scale=mu
                val=const+dot(f,Y)+dot(zf,(z,v))
                assert abs(val)>eta/2 and (val<0)==pred
                assert val*scale==(1-h)*X*X+(1+h)*Y0*Y0+l*X+mm*Y0-1+c
                actual=(1-h)*(X-cx)**2+(1+h)*(Y0-cy)**2
                assert (actual<rad)==pred
                tr.append(pred);nsign+=1
            assert tuple(tr) not in tracekeys;tracekeys.add(tuple(tr))
            assert (h,rad) not in shapes;shapes.add((h,rad))
    assert len(linevals)==b
    print("sites",len(P),"fixed_metric_chains",a,"exact_center_lines",b,"distinct_trace_shape_witnesses",len(shapes),"actual_physical_signs",nsign)
test(5,3,3)
test(6,2,4)
print("All exact coaxis joint width/center-line shape-palette controls passed.")
