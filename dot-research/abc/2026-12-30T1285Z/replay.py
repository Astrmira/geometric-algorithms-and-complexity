#!/usr/bin/env python3
"""Exact cubic palette on ONE Minkowski chain with all centers on ONE oblique line."""
from fractions import Fraction as F
from itertools import combinations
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
def test(m):
    # Polynomial height unique triple sums via no-carry field residues.
    p=next(p for p in range(m+1,2*m) if all(p%d for d in range(2,int(p**.5)+1)) and p>3)
    B=3*p;A=sorted(sum(pow(i,j,p)*B**(j-1) for j in range(1,4)) for i in range(1,m+1))
    g=F(1,4*max(A));xs=[g*z for z in A];Ilist=list(combinations(range(m),3))
    assert len(set(sum(xs[i] for i in I) for I in Ilist))==len(Ilist)
    c,s=F(12,13),F(5,13);n=(c,s);L=(c*c-s*s)/s;D=2*c**3/s;B2=-4*c*(c*c+3*s*s)/s
    assert D>4 and B2<0
    eta=g**8;tau=g**12;kappa=g**20;eps=g**200;zeta=1000*eps/kappa**2;omega=kappa*tau
    anc=[(F(0),F(1)),(F(0),F(-1)),(F(1),F(0)),(F(3,5),F(4,5))]
    def feat(p):x,y=p;return (x*y,x,y,F(1))
    IA=inverse([feat(p) for p in anc]);KA=max(sum(map(abs,row)) for row in IA)
    bound=4*KA*zeta;e=10000*g**12
    assert 4*KA*(100*omega+100*zeta)<F(1,2)
    assert 100*bound*bound/eps<e
    J=6/g**2;assert 2*J*e<F(1,2) and 3*e<eta
    rho=4*J*eta;assert rho<g/100
    P=[]
    for i,x in enumerate(xs):
      for sign in (-1,1):
        V=rot(n,unit(kappa*(x+sign*tau)))
        P.append(("v",i,sign,mul(1+eps*(x**3+sign*eta)/2,V),V))
    for i,p in enumerate(anc):
      for sign in (-1,1):
        V=rot(p,unit(sign*omega));P.append(("a",i,sign,mul(1+sign*zeta/2,V),V))
    assert all(dot(N,q)<dot(N,p) for _,_,_,p,N in P for _,_,_,q,_ in P if p!=q)
    for kind,i,sg,p,N in P:
        x,y=p
        if kind=="v":
            X=xs[i]
            assert abs((dot(p,p)-1)/eps-X**3-sg*eta)<e
            f1=(c-x)/(2*s*kappa);f2=(2*x*y+2*L*x-D)/(B2*kappa*kappa)
            assert abs(f1-X)+abs(f2-X*X)<e
        else:
            assert sum(abs(a-b) for a,b in zip(feat(p),feat(anc[i])))<=100*omega+100*zeta
            assert abs(dot(p,p)-1-sg*zeta)<=zeta*zeta
    shapes=[];nsign=0;traces=set()
    for I in Ilist:
        a,b,d=[xs[i] for i in I];y0,y1,y2=-a*b*d,a*b+a*d+b*d,-a-b-d
        k=eps*y2/(B2*kappa*kappa);H1=eps*y1/(4*s*kappa);H=-L*k+H1
        M=1+D*k-2*c*H1-eps*y0
        assert abs(k)<F(1,1000) and F(99,100)<M<F(101,100)
        shapes.append((k,M))
        sig=[]
        for kind,i,sign,p,_ in P:
            x,y=p;Pwr=(x-H)**2+y*y+2*k*(x-H)*y-M
            if kind=="v":
                X=xs[i];W=(X-a)*(X-b)*(X-d)
                expect=sign<0 if i in I else W<0
                assert abs(Pwr/eps-W-sign*eta)<3*e
            else:expect=sign<0
            assert (Pwr<0)==expect and Pwr!=0
            sig.append(expect);nsign+=1
        assert tuple(sig) not in traces;traces.add(tuple(sig))
    shapes.sort()
    for (k,M),(l,N) in zip(shapes,shapes[1:]):
        p=N*(1+k)/(M*(1+l));q=N*(1-k)/(M*(1-l))
        assert min(p,q)**2>max(p,q)
        assert (N-M)>F(7,2)*(l-k)
    print("sites",len(P),"one_metric_shape_chain",len(shapes),"strict_adjacent_comparisons",len(shapes)-1,"one_center_line",0,"exact_physical_signs",nsign,"incongruent_metrics",len({k for k,M in shapes}))
test(5)
test(7)
print("All exact oblique-center single-chain cubic-palette controls passed.")
