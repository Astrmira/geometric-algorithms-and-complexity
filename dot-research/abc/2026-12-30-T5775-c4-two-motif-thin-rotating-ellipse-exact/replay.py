#!/usr/bin/env python3
from fractions import Fraction as F
from math import gcd,isqrt
from random import Random
from itertools import product
rng=Random(20261230)
A=F(4,3);motif=[(F(0),F(0)),(F(1,3),F(2,3))]
Q=58;b=F(3,8);r=F(17,48);K=493;a=b*K
def dot(x,y):return x[0]*y[0]+x[1]*y[1]
def cross(x,y):return x[0]*y[1]-x[1]*y[0]
def norm(x):return dot(x,x)
def mul(t,x):return (t*x[0],t*x[1])
def add(x,y):return (x[0]+y[0],x[1]+y[1])
def sub(x,y):return (x[0]-y[0],x[1]-y[1])
def nr(x):return (x+F(1,2)).numerator//(x+F(1,2)).denominator
def phys(i,j):return (F(i),F(4*j,3))
def torus(x):return x%1
def gap(v):
    h=torus(cross(v,motif[1])/A)
    return max(h,1-h)
short=set();cnt=0
for i,j in product(range(-20,21),repeat=2):
    if gcd(i,j)!=1:continue
    v=phys(i,j);l2=norm(v);g=gap(v)
    assert A*A*g*g/l2<=F(4,9)
    if l2<4:
        assert A*A*g*g/l2==F(4,9);short.add((i,j))
    cnt+=1
assert short=={(1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)}
assert motif[1][0]!=F(1,2) and (2*motif[1][0])%1 not in (0,F(1,3))
print('primitive period direction controls',cnt,'eight signed actual sharp short directions')
# Exact strict geometry at the maximal strip width: the two tangent points
# along rows y=0 and y=2/3 are not actual supplied sites.
for p0 in motif:
 for i,j in product(range(-3,4),repeat=2):
    p=add(p0,phys(i,j));d=sub(p,(F(1,2),F(1,3)))
    assert d[0]*d[0]/F(10000)+9*d[1]*d[1]>1
print('closed tangency strip test strictly empty, 98 actual site powers')
# Rational controls of the reduced-basis scalar lower optimization.
W=10**35
def rootupper(q):
    return F(isqrt(q.numerator*W*W//q.denominator)+1,W)
lowercnt=0
for h0,u0 in product(range(87,201),range(0,51)):
    h=F(h0,100);u=F(u0,100)
    if u*u+h*h<1:continue
    if h>=F(4,3):assert h/4>=F(1,3)
    else:
        S=1+rootupper(u*u+h*h)+rootupper((1-u)**2+h*h)
        assert 4*h/(S*S)>F(1,3)
    lowercnt+=1
assert F(4,3)/4==F(1,3) and 1+F(4,3)+F(5,3)==4
assert 493**2>58**2*72 and F(27,128)**2<F(3,64)
print('reduced rational shape controls',lowercnt,'actual optimum rectangle and finite separation inequalities exact')

def bez(a,b):
    aa,bb=abs(a),abs(b)
    x0,y0,x1,y1=1,0,0,1
    while bb:
        q=aa//bb;aa,bb=bb,aa-q*bb;x0,x1=x1,x0-q*x1;y0,y1=y1,y0-q*y1
    assert aa==1
    return (x0 if a>=0 else -x0,y0 if b>=0 else -y0)
def approx(u):
    eta=(u[0],F(3,4)*u[1]);j=int(abs(eta[1])>abs(eta[0]))
    alpha=eta[1-j]/eta[j];assert abs(alpha)<=1
    for q in range(1,Q+1):
        p=nr(q*alpha)
        if abs(q*alpha-p)<=F(1,Q):break
    else:raise AssertionError('Dirichlet')
    k=gcd(p,q);p//=k;q//=k
    i,jj=(p,q) if j else (q,p)
    v=phys(i,jj)
    if dot(v,u)<0:i=-i;jj=-jj;v=mul(-1,v)
    x,y=bez(i,jj);w=phys(-y,x)
    assert cross(v,w)==A and norm(v)>=1 and norm(v)<=F(25*Q*Q,9)
    assert cross(u,v)**2<=F(16,9*Q*Q)
    return v,w,q
def witness(c,v,w):
    u0=cross(v,c)/A
    opts=[]
    for p0 in motif:
        u1=cross(v,p0)/A
        row=nr(u0-u1)
        pp=add(p0,mul(row,w))
        tang=nr(dot(sub(c,pp),v)/norm(v))
        p=add(pp,mul(tang,v))
        dn=cross(v,sub(p,c))**2/norm(v)
        opts.append((dn,norm(sub(p,c)),p))
    dn,dr,p=min(opts)
    assert dn<=F(1,9)
    assert dot(v,sub(p,c))**2/norm(v)<=norm(v)/4
    assert dr<=F(13,36)*norm(v) and dr<Q*Q
    return p
dirs={F(i,31) for i in range(-100,101)}
dirs.update(F(rng.randint(-100000,100000),rng.randint(50,100000)) for _ in range(150))
dirs=sorted(dirs)
cnt=0;maxq=0;maxpower=F(0);maxnormal=F(0)
for t in dirs:
    u=((1-t*t)/(1+t*t),2*t/(1+t*t))
    n=(-u[1],u[0]);assert norm(u)==1
    v,w,q=approx(u);maxq=max(maxq,q)
    for c in [(F(0),F(0)),(F(1),F(4,3)),(F(1,2),F(1,3)),(F(1,2),F(2,3))]+[(F(rng.randrange(1001),1000),F(rng.randrange(1001),750)) for i in range(16)]:
        p=witness(c,v,w);d=sub(p,c)
        err=dot(n,d)**2;power=err/(b*b)+dot(u,d)**2/(a*a)
        assert err<r*r and power<1
        maxpower=max(maxpower,power);maxnormal=max(maxnormal,err);cnt+=1
print('actual rational directions',len(dirs),'points/centers and strict open ellipse powers',cnt,'largest primitive Dirichlet denominator',maxq)
print('actual maximum power <',float(maxpower),'max squared normal <',float(maxnormal))
