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

def rotmat(c,s,a,b):
    return (a*c*c+b*s*s,(a-b)*c*s,a*s*s+b*c*c)
def norm_to_phys(Q0,kap):
    a,b,d=Q0
    return (a/kap**2,b/kap,d)
def trace_ratio(M):
    a,b,d=M
    return (a+d)**2/(a*d-b*b)
def angle_small(j):
    lo,hi=Q(0),Q(1)
    for _ in range(500):
        t=(lo+hi)/2;c,s=unit(t)
        v=c*c-s*s
        if 0<v<Q(1,10**j):return c,s,v
        if v>0:lo=t
        else:hi=t
    raise AssertionError('rational orientation')
cluster=roots=ratio_checks=physical_near=0
for kap in [Q(3,2),Q(2),Q(4)]:
    A=(kap*kap+1)/(kap*kap-1)
    for j in [3,6,9]:
        c,s,v=angle_small(j+1)
        rt=(A+v)/(A-v);B=rt*rt
        Q0=rotmat(c,s,B*B,B)
        M=norm_to_phys(Q0,kap)
        assert trace_ratio(M)==(kap+1/kap)**2
        assert M[0]+M[2]==(1+1/kap**2)*rt**3
        delta=Q(1,10**j)
        assert max(abs(Q0[0]-1)+abs(Q0[1]),abs(Q0[2]-1)+abs(Q0[1])) < 10*delta
        for e in range(3,150):
            scale=1-(B-1)*Q(1,10**e)
            a=scale*B*B;b=scale*B
            if b<=1 or not possible(a,b):continue
            dx,dy=witness(a,b)
            assert dy==0
            xv=dx/(a-b)
            x=1-delta
            if xv>x and (a-b)*x*x-2*dx*x+b-1+dx*dx/a>0:break
        else:raise AssertionError('tiny cluster')
        E=quartic(a,b,dx,dy)
        assert E.degree()==4 and sp.gcd(E,E.diff()).degree()==0 and E.count_roots(-sp.oo,sp.oo)==4
        M1=norm_to_phys(rotmat(c,s,a,b),kap)
        assert trace_ratio(M1)==(kap+1/kap)**2
        # Normalized center length = dx/a, bounded as B ->1.
        assert dx/a<10*delta
        ratio_checks+=2;physical_near+=2
        cluster+=1;roots+=4

# Exact fixed-aspect cubic patch
from random import Random
def poly(c,x):return sum(v*x**i for i,v in enumerate(c))
def H(c,t,p):
    x,y=p;c0,c1,c2,c3=c
    return t**3*c0*(x*x+y*y)+t*t*c1*y/2+t*c2*(x*x+y*y-x)/2+c3*(y-x*y)/4
def ell(c,t,w,kap):
    c0,c1,c2,c3=c
    a=kap;b=Q(1)
    l=(-t*c2/2,t*t*c1/2+c3/4)
    Z=-2*(t**3*c0+t*c2/2);B=c3/4
    scale=1+w*Z
    if scale<=0:return None
    co,si=unit(w*B/(2*a*b*(1/a**2-1/b**2)))
    M=rotmat(co,si,scale/a**2,scale/b**2)
    assert trace_ratio(M)==(kap+1/kap)**2
    # Return normalized coordinates, physical affine scaling by diag(a,b).
    return ((w*l[0],w*l[1]),(a*a*M[0],a*b*M[1],b*b*M[2]))
def F(p,E):
    (cx,cy),(a,b,d)=E
    x,y=p[0]-cx,p[1]-cy
    return a*x*x+2*b*x*y+d*y*y-1
rng=Random(761873)
banks=cols=allchecks=inside=outside=maxt=maxu=0
for k in range(12):
    kap=[Q(101,100),Q(3,2),Q(2),Q(5)][k%4]
    C=[tuple(Q(rng.randrange(-22,23),rng.choice([1,7,13])) for _ in range(4)) for j in range(6+k%8)]
    C += [tuple(Q(i==j) for i in range(4)) for j in range(4)]
    C=list(dict.fromkeys(C))
    X=sorted({Q(rng.randrange(-100,101),23) for j in range(2*(8+k))})[:8+k];Y=[]
    for i,x in enumerate(X):
        z=poly(C[i%len(C)],x);d=Q((-1)**i,10**(2+i%4))
        while any(z+d==poly(c,x) for c in C):d/=2
        Y.append(z+d)
    rows=list(zip(X,Y));tab={(i,j):y<poly(c,x) for (i,(x,y)),(j,c) in product(enumerate(rows),enumerate(C))}
    rho=min(abs(y-poly(c,x)) for x,y in rows for c in C)
    for te in range(1,200):
        t=Q(1,2**te)
        if all(abs(H(c,t,unit(t*x))/t**3-poly(c,x))<rho/4 for x,y in rows for c in C):break
    else:raise AssertionError('Taylor')
    for ue in range(1,300):
        w=Q(1,2**ue);E=[ell(c,t,w,kap) for c in C]
        if any(e is None for e in E):continue
        P=[tuple((1+w*t**3*y)*v for v in unit(t*x)) for x,y in rows]
        if any(F((0,0),e)>=0 for e in E):continue
        if any(F(P[i],E[j])==0 or (F(P[i],E[j])<0)!=v for (i,j),v in tab.items()):continue
        if any(max(abs(a-1)+abs(b),abs(d-1)+abs(b))>Q(1,1024) for z,(a,b,d) in E):continue
        break
    else:raise AssertionError('actual')
    banks+=1;cols+=len(E);allchecks+=len(tab);inside+=sum(tab.values());outside+=len(tab)-sum(tab.values())
    maxt=max(maxt,te);maxu=max(maxu,ue)
print('actual equal-aspect arbitrarily close four-crossing clusters',cluster,'exact roots',roots,'aspect equality controls',ratio_checks,'neighborhood checks',physical_near)
print('fixed-aspect cubic banks',banks,'actual fixed-ratio matrices',cols,'strict comparisons',allchecks,'inside',inside,'outside',outside,'largest dyadic t/u',maxt,maxu,'ALL PASS')
