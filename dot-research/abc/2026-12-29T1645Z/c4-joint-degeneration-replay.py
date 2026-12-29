#!/usr/bin/env python3
"""C4 joint near-equal shape limit: exact Sturm and caustic-region controls."""
from fractions import Fraction as Q
from math import isqrt
from itertools import product
def trim(a):
    a=list(a)
    while a and not a[-1]:a.pop()
    return a
def add(a,b):
    return trim([(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b)))])
def scal(a,s):
    return trim([x*s for x in a])
def mul(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return trim(c)
def deriv(a):return trim([i*a[i] for i in range(1,len(a))])
def remainder(a,b):
    a=list(a)
    while a and len(a)>=len(b):
        m=len(a)-len(b);f=a[-1]/b[-1]
        for i,x in enumerate(b):a[i+m]-=f*x
        a=trim(a)
    return a
def sgn(x):return (x>0)-(x<0)
def variation(xs):return sum(a!=b for a,b in zip(xs,xs[1:]))
def roots(p):
    p=trim(list(map(Q,p)))
    if len(p)!=5:return None
    st=[p,deriv(p)]
    while r:=remainder(st[-2],st[-1]):st.append(scal(r,-1))
    if len(st[-1])!=1:return None
    plus=[sgn(x[-1]) for x in st]
    minus=[sgn(x[-1])*(-1)**(len(x)-1) for x in st]
    return variation(minus)-variation(plus)
def limitpoly(b,g,X,Y):
    return [b+g-X,-2*Y,2*(b-g),-2*Y,b+g+X]
def actualpoly(b,g,X,Y,d):
    B=1+b*d if b else 1+d*d
    A=1+(b+g)*d
    D=[Q(1),0,1];C=[Q(1),0,-1];S=[Q(0),2]
    u=add(C,scal(D,d*X));v=add(S,scal(D,d*Y))
    return add(add(scal(mul(u,u),B*B),scal(mul(v,v),A*A)),scal(mul(D,D),-A*A*B*B))
def rt(x,S=10**30):
    n=isqrt(x.numerator*S*S//x.denominator)
    return Q(n,S),Q(n+1,S)
def xx(b,g,c):return c*(b+2*g-g*c*c)
def bisect_c(b,g,X,l,h,incr):
    assert (xx(b,g,l)<=X<=xx(b,g,h)) if incr else (xx(b,g,h)<=X<=xx(b,g,l))
    for _ in range(90):
        m=(l+h)/2;a=xx(b,g,m)
        if a==X:return m,m
        if (a<X)==incr:l=m
        else:h=m
    return l,h
def ym2(b,g,c):
    l,h=c;L,H=l*l,h*h
    assert 0<=L<=H<=1
    return (1-H)*max(0,g*L-b)**2,(1-L)*max(0,g*H-b)**2
def region4(b,g,X,Y):
    X=abs(X);Y2=Y*Y
    base2=4*b*g; top2=Q(4,27)*(b+2*g)**3/g
    if X*X<base2 or X*X>top2:return False
    if X*X==base2 or X*X==top2:return None
    l,h=rt((b+2*g)/(3*g))
    e=ym2(b,g,bisect_c(b,g,X,Q(0),l,True))
    if Y2>e[1]:return False
    if not Y2<e[0]:return None
    if X<b+g:return True
    if X==b+g:return True if Y2>0 else None
    e=ym2(b,g,bisect_c(b,g,X,h,Q(1),False))
    if Y2>e[1]:return True
    if Y2<e[0]:return False
    return None
def controls():
    tally={}; checked=0;finite=0; mismatch=0; skipped=0;changed=[]
    for b,g in [(Q(1),Q(11,10)),(Q(1),Q(2)),(Q(1),Q(4)),(Q(1),Q(10)),(Q(0),Q(1))]:
        # Exact rational grid; no dependence on numerical root computation.
        T=int(b+2*g)+2
        for i,j in product(range(1,41),range(-20,21)):
            X=Q(i,40)*T+Q(1,1703);Y=Q(j,20)*T/2+Q(1,1907)
            r=roots(limitpoly(b,g,X,Y))
            if r is None:skipped+=1;continue
            v=region4(b,g,X,Y)
            if v is None:skipped+=1;continue
            assert r in (0,2,4) and (r==4)==v,(b,g,X,Y,r,v)
            tally[r]=tally.get(r,0)+1;checked+=1
            for d in (Q(1,10**5),Q(1,10**6)):
                rr=roots(actualpoly(b,g,X,Y,d))
                if rr is None:skipped+=1;continue
                finite+=1
                if r!=rr:
                    mismatch+=1;changed.append((str(b),str(g),str(X),str(Y),str(d),r,rr))
    print("exact caustic-loop membership controls",checked,tally,"skipped algebraic boundary",skipped)
    print("actual small-parameter Sturm comparisons",finite,"mismatch",mismatch)
    if mismatch:print("first mismatches:",changed[:4])
def area_series():
    # beta²/8 * [15 t+t³ - (15+6t²-t⁴) atan t]
    atan=[Q(0)]*10
    for m in range(5):atan[2*m+1]=Q((-1)**m,2*m+1)
    series=add([Q(0),15,0,1],scal(mul([Q(15),0,6,0,-1],atan),-1))
    assert all(x==0 for x in series[:7]) and series[7]/8==Q(8,105)
    print("small excess area coefficient",series[7]/8)
if __name__=="__main__":controls();area_series()
