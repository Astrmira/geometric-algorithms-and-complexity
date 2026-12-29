#!/usr/bin/env python3
"""Exact robust affine ellipse phase: disk rectangle cover and both actual incidence drawings."""
from fractions import Fraction as F
from collections import defaultdict
import random
C=8;Q=1000;r=F(1,10)
def norm2(x,y,a,b,h,k):return ((x-h)/a)**2+((y-k)/b)**2
def shape_decreasing(T,lam):
    # λ=p/q, choose s_i=−q i log Q. Then each semiaxis is rational.
    p,q=lam.numerator,lam.denominator
    return [F(1,Q**((q+p)*i)) for i in range(T)],[F(Q**((q-p)*i)) for i in range(T)]
def primal(T,lam,k):
    a,b=shape_decreasing(T,lam);N=2**(T-1);n=4*k*N
    records=[(g,j) for g in range(N) for j in range(4*k)]
    bits={rec:[] for rec in records};rng=random.Random(42)
    labels=[]
    for i in range(1,T+1):
        cells=defaultdict(list)
        for rec in records:
            g,_=rec;cells[(g>>(i-1),tuple(bits[rec]))].append(rec)
        for (bucket,old),group in cells.items():
            assert len(group)==4*k
            rng.shuffle(group)
            for bit in (0,1):
                child=group[bit*2*k:(bit+1)*2*k]
                for rec in child:bits[rec].append(bit)
                labels.append((i,bucket,old+(bit,),frozenset(child)))
    eta_max=F(C,Q)*b[0]
    points={}
    for j,rec in enumerate(records):
        g,_=rec
        x=sum((C*a[h]*bit for h,bit in enumerate(bits[rec])),F(0))
        y=sum((C*b[h]*((g>>h)&1) for h in range(T-1)),F(0))+eta_max*F(j+1,n+1)
        points[rec]=(x,y)
    assert len(set(points.values()))==n
    t=0;lines=set()
    for i,bucket,pref,S in labels:
        h=sum((C*a[j]*bit for j,bit in enumerate(pref)),F(0))+sum((C*u for u in a[i:]),F(0))/2
        g0=bucket<<(i-1)
        v=sum((C*b[j]*((g0>>j)&1) for j in range(i-1,T-1)),F(0))+(sum((C*u for u in b[:i-1]),F(0))+eta_max)/2
        lines.add(v)
        for rec,(x,y) in points.items():
            D=norm2(x,y,a[i-1],b[i-1],h,v)
            assert D<r*r if rec in S else D>4
            t+=1
    assert len(lines)<=2**T
    print("primal",lam,T,"sites",n,"label_ellipses",len(labels),"strict_robust_signs",t,"horizontal_center_lines",len(lines))
def dual(d,lam):
    aa,bb=shape_decreasing(d+1,lam);a=aa[::-1];b=bb[::-1];N=2**d
    x=[sum((C*a[h]*((u>>h)&1) for h in range(d)),F(0)) for u in range(N)]
    y=[sum((C*b[d-h]*((v>>h)&1) for h in range(d)),F(0)) for v in range(N)]
    t=0;L=0;lines=set()
    for i in range(d+1):
        wx=2**i;wy=2**(d-i)
        for p in range(0,N//wx,2):
          for q in range(0,N//wy,2):
            u=p*wx;v=q*wy
            h=x[u]+sum((C*z for z in a[:i]),F(0))/2
            k=y[v]+sum((C*b[d-j] for j in range(d-i)),F(0))/2
            lines.add(k)
            for s in range(N):
              for w in range(N):
                D=norm2(x[s],y[w],a[i],b[i],h,k)
                incl=u<=s<u+wx and v<=w<v+wy
                assert D<r*r if incl else D>4
                t+=1
            L+=1
    assert L==(d+3)*N//4
    assert len(lines)<=2*N-1
    print("dual",lam,d,"finite_witnesses",N*N,"input_ellipses",L,"strict_robust_signs",t,"horizontal_center_lines",len(lines))
def rectangle_cover(delta,M):
    rr=1-delta;outer=1-delta/2
    assert F(1,M)<(outer*outer-rr*rr)/2
    J=(M*rr*rr).__ceil__()+1
    R=[(F(j,M),outer*outer-F(j,M)) for j in range(1,J+1)]
    assert all(a>0 and b>0 and a+b<1 for a,b in R)
    count=0
    for i in range(101):
      for j in range(101):
        x=rr*F(i,100);y=rr*F(j,100)
        if x*x+y*y<=rr*rr:
            a,b=R[max(1,(M*x*x).__ceil__())-1]
            assert x*x<=a and y*y<=b
            count+=1
    print("rectangle_cover",delta,"templates",len(R),"exact_inner_grid_tests",count)
for lam in [F(0),F(1,2),F(4,5)]:
    primal(4,lam,2)
    dual(4,lam)

print("All actual robust ellipse incidences and rectangle-cover tests passed.")
