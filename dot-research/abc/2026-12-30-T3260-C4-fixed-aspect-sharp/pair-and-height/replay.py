from fractions import Fraction as Q
from itertools import product
from random import Random
import sympy as sp

def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
def vals(a,b,dx,dy,x,y):
    return a*x*x+b*y*y-2*(dx*x+dy*y)+dx*dx/a+dy*dy/b-1
def possible(a,b):return a*a>b and a>b*b
def witness(a,b):
    assert a>=b>0 and possible(a,b)
    if b<1<a:return Q(0),Q(0)
    lo,hi=Q(0),a-b
    if b>=1:
        lower=a*(a-b)*(b-1)/b
        assert vals(a,b,0,0,1,0)>0 and vals(a,b,hi,0,1,0)<0
        for j in range(200):
            m=(lo+hi)/2
            if vals(a,b,m,0,1,0)>0:lo=m
            else:hi=m
            if lo*lo>lower:
                dx=lo;dy=Q(0)
                xv=dx/(a-b)
                assert -1<xv<1
                assert vals(a,b,dx,dy,-1,0)>0 and vals(a,b,dx,dy,1,0)>0
                assert b-1+dx*dx/a-dx*dx/(a-b)<0
                return dx,dy
    else:
        assert a<=1
        lower=(1-a)*b*(a-b)/a
        assert vals(a,b,0,0,0,-1)<0 and vals(a,b,0,hi,0,-1)>0
        for j in range(200):
            m=(lo+hi)/2
            if vals(a,b,0,m,0,-1)<0:lo=m
            else:hi=m
            if lo*lo>lower:
                dx=Q(0);dy=lo
                yv=-dy/(a-b)
                assert -1<yv<1
                assert vals(a,b,dx,dy,0,-1)<0 and vals(a,b,dx,dy,0,1)<0
                assert a-1+dy*dy/b+dy*dy/(a-b)>0
                return dx,dy
    raise AssertionError('rational witness failed')

u=sp.symbols('u')
def quartic(a,b,dx,dy):
    # (1+u^2)^2 times true ellipse-vs-circle signed quadratic.
    X=[1,0,-1];Y=[0,2,0];D=[1,0,1]
    e=dx*dx/a+dy*dy/b-1
    co=[Q(0)]*5
    for i,j in product(range(3),repeat=2):
        co[i+j]+=a*X[i]*X[j]+b*Y[i]*Y[j]-2*dx*X[i]*D[j]-2*dy*Y[i]*D[j]+e*D[i]*D[j]
    return sp.Poly(sum(sp.Rational(c.numerator,c.denominator)*u**j for j,c in enumerate(co)),u)
S=[Q(1,16),Q(1,9),Q(1,4),Q(1,3),Q(1,2),Q(2,3),Q(9,10),Q(1),Q(10,9),Q(3,2),Q(2),Q(3),Q(4),Q(9),Q(16)]
real4=negstocks=non4=boundary=roots=0
for a,b in product(S,S):
    if a<b:continue
    if possible(a,b):
        dx,dy=witness(a,b);P=quartic(a,b,dx,dy)
        assert P.degree()==4 and sp.gcd(P,P.diff()).degree()==0
        assert P.count_roots(-sp.oo,sp.oo)==4
        real4+=1;roots+=4
    else:
        negstocks+=1
        if a*a==b or a==b*b:boundary+=1
        for dx,dy in product([Q(-3,2),Q(-7,11),Q(0),Q(1,3),Q(2)],[Q(-2),Q(-5,13),Q(0),Q(3,7)]):
            P=quartic(a,b,dx,dy)
            if P.is_zero or P.degree()!=4 or sp.gcd(P,P.diff()).degree()>0:continue
            n=P.count_roots(-sp.oo,sp.oo)
            assert n<=2
            roots+=n;non4+=1

# Independent true local quartic-table patch with arbitrary floating area.
def poly(c,x):return sum(v*x**j for j,v in enumerate(c))
def H(c,t,p):
    x,y=p;c0,c1,c2,c3,c4=c
    return t**4*c0*(x*x+y*y)+t**3*c1*y/2+t*t*c2*(x*x+y*y-x)/2+t*c3*(y-x*y)/4+c4*(2*x*x+y*y-2*x)/4
def ell(c,t,u):
    c0,c1,c2,c3,c4=c
    v=(-t*t*c2/2-c4/2,t**3*c1/2+t*c3/4)
    Z11=-2*(t**4*c0+t*t*c2/2+c4/2)
    Z22=-2*(t**4*c0+t*t*c2/2+c4/4)
    Z12=t*c3/4
    a,b,d=1+u*Z11,u*Z12,1+u*Z22
    if a<=0 or a*d-b*b<=0:return None
    return ((u*v[0],u*v[1]),(a,b,d))
def F(p,E):
    (cx,cy),(a,b,d)=E
    x,y=p[0]-cx,p[1]-cy
    return a*x*x+2*b*x*y+d*y*y-1
rng=Random(632711)
banks=checks=inside=outside=matrices=0
maxt=maxu=0
for k in range(12):
    C=[tuple(Q(rng.randrange(-20,21),rng.choice([1,7,19])) for j in range(5)) for i in range(6+k%8)]
    C += [tuple(Q(i==j) for i in range(5)) for j in range(5)]
    C=list(dict.fromkeys(C))
    X=sorted({Q(rng.randrange(-100,101),23) for j in range(2*(7+k))})[:7+k]
    Y=[]
    for i,x in enumerate(X):
        y=poly(C[i%len(C)],x)
        e=Q((-1)**i,10**(2+i%4))
        while any(y+e==poly(c,x) for c in C):e/=2
        Y.append(y+e)
    rows=list(zip(X,Y));table={(i,j):y<poly(c,x) for (i,(x,y)),(j,c) in product(enumerate(rows),enumerate(C))}
    rho=min(abs(y-poly(c,x)) for x,y in rows for c in C)
    for te in range(1,200):
        t=Q(1,2**te)
        if all(abs(H(c,t,unit(t*x))/t**4-poly(c,x))<rho/4 for x,y in rows for c in C):break
    else:raise AssertionError('Taylor')
    for ue in range(1,300):
        w=Q(1,2**ue);E=[ell(c,t,w) for c in C]
        if any(e is None for e in E):continue
        P=[tuple((1+w*t**4*y)*v for v in unit(t*x)) for x,y in rows]
        if any(F((0,0),e)>=0 for e in E):continue
        if any(max(abs(a-1)+abs(b),abs(d-1)+abs(b))>Q(1,1024) for z,(a,b,d) in E):continue
        if any(F(P[i],E[j])==0 or (F(P[i],E[j])<0)!=v for (i,j),v in table.items()):continue
        break
    else:raise AssertionError('actual patch')
    banks+=1;checks+=len(table);inside+=sum(table.values());outside+=len(table)-sum(table.values());matrices+=len(C)
    maxt=max(maxt,te);maxu=max(maxu,ue)

print('actual rational four-crossing shape-pair witnesses',real4,'outside shape pairs',negstocks,'boundary shape pairs',boundary,'generic negative translation controls',non4,'real isolated/count-verified roots',roots)
print('independent quartic incidence banks',banks,'actual SPD matrices',matrices,'strict physical comparisons',checks,'inside',inside,'outside',outside,'largest dyadic t/u',maxt,maxu,'ALL PASS')
