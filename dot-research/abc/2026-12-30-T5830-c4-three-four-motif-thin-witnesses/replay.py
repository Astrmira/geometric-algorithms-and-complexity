#!/usr/bin/env python3
from math import isqrt
from fractions import Fraction as F
from functools import total_ordering
@total_ordering
class A:
    def __init__(self,a=0,b=0):
        if isinstance(a,A):
            assert b==0; self.a=a.a;self.b=a.b
        else:self.a=F(a);self.b=F(b)
    def __hash__(x):return hash((x.a,x.b))
    def __repr__(x):return '(%s,%s)'%(x.a,x.b)
    def __add__(x,y):
        y=A(y);return A(x.a+y.a,x.b+y.b)
    __radd__=__add__
    def __neg__(x):return A(-x.a,-x.b)
    def __sub__(x,y):return x+-A(y)
    def __rsub__(x,y):return A(y)+-x
    def __mul__(x,y):
        y=A(y);return A(x.a*y.a+3*x.b*y.b,x.a*y.b+x.b*y.a)
    __rmul__=__mul__
    def inv(x):
        d=x.a*x.a-3*x.b*x.b;assert d
        return A(x.a/d,-x.b/d)
    def __truediv__(x,y):return x*A(y).inv()
    def __rtruediv__(x,y):return A(y)*x.inv()
    def __pow__(x,n):
        if n<0:return x.inv()**(-n)
        r=A(1)
        for _ in range(n):r*=x
        return r
    def sign(x):
        a,b=x.a,x.b
        if not b:return (a>0)-(a<0)
        if not a:return (b>0)-(b<0)
        if a>0 and b>0:return 1
        if a<0 and b<0:return -1
        return ((a*a>3*b*b)-(a*a<3*b*b))*(1 if a>0 else -1)
    def __eq__(x,y):
        y=A(y);return x.a==y.a and x.b==y.b
    def __lt__(x,y):return (x-A(y)).sign()<0
def mm(X,Y):return tuple(tuple(sum(X[i][h]*Y[h][j] for h in range(2)) for j in range(2)) for i in range(2))
def trans(X):return tuple(zip(*X))
def det(X):return X[0][0]*X[1][1]-X[0][1]*X[1][0]
def dot(G,v,w):return v[0]*(G[0][0]*w[0]+G[0][1]*w[1])+v[1]*(G[1][0]*w[0]+G[1][1]*w[1])
def norm(G,v):return dot(G,v,v)
def clip(P,G,w):
    n=norm(G,w); H=[n-2*dot(G,p,w) for p in P];out=[]
    for p,q,v,z in zip(P,P[1:]+P[:1],H,H[1:]+H[:1]):
        if v>=0:out.append(p)
        if (v<0<z) or (z<0<v):
            t=v/(v-z);out.append(tuple(a+(b-a)*t for a,b in zip(p,q)))
    return out
def radius(G):
    Tr=G[0][0]+G[1][1];d=det(G);assert d>0
    B=1
    while B*B<2*Tr*Tr/d:B+=1
    B+=1
    L=A(B+1);P=[(-L,-L),(L,-L),(L,L),(-L,L)]
    V=[(i,j) for i in range(-B,B+1) for j in range(-B,B+1) if (i,j)!=(0,0) and norm(G,(i,j))<=2*Tr]
    V.sort(key=lambda w:norm(G,w))
    for w in V:
        P=clip(P,G,w);assert P
    R=max(norm(G,p) for p in P)
    assert R<=Tr/2 and all(2*dot(G,p,w)<=norm(G,w) for p in P for w in V)
    # All omitted lattice cuts cannot matter by norm bound and Cauchy-Schwarz.
    return R,len(P),len(V)
from math import gcd,floor,sqrt
from random import Random
from itertools import product
rng=Random(20261230);sqrt3=A(0,1)
def afloor(x):
 x=A(x);j=floor(float(x.a)+sqrt(3)*float(x.b))
 while x<j:j-=1
 while x>=j+1:j+=1
 return j
def nr(x):return afloor(x+F(1,2))
def torus(x):return x-afloor(x)
def add(v,w):return tuple(a+b for a,b in zip(v,w))
def sub(v,w):return tuple(a-b for a,b in zip(v,w))
def mul(t,v):return tuple(t*a for a in v)
def dot2(v,w):return sum(a*b for a,b in zip(v,w))
def cross(v,w):return v[0]*w[1]-v[1]*w[0]
def n2(v):return dot2(v,v)
def lin(v,w,i,j):return add(mul(i,v),mul(j,w))
def gap(vals):
 z=sorted(set(torus(x) for x in vals))
 return max([b-a for a,b in zip(z,z[1:])]+[1+z[0]-z[-1]])
def bez(a,b):
 aa,bb=abs(a),abs(b);x0,y0,x1,y1=1,0,0,1
 while bb:
  q=aa//bb;aa,bb=bb,aa-q*bb;x0,x1=x1,x0-q*x1;y0,y1=y1,y0-q*y1
 assert aa==1
 return (x0 if a>=0 else -x0,y0 if b>=0 else -y0)
def phys(v,w,u):return lin(v,w,u[0],u[1])
r=1/sqrt3
stocks=[
 (3,(A(1),A(0)),(A(F(1,2)),sqrt3/2),[(A(0),A(0)),(1-r,2*r-1),(r,r)],(sqrt3-1)/2,F(1,5),120,2400,F(23,120)),
 (4,(A(1),A(0)),(A(0),A(F(3,2))),[(A(0),A(0)),(A(F(7,10)),A(F(3,4))),(A(F(3,8)),A(F(1,2))),(A(F(7,10)),A(F(1,4)))],A(F(3,8)),F(17,80),104,1900,F(1,5))
]
tot=[0]*6
for m,v,w,M,G,b,Q,K,Rn in stocks:
 area=cross(v,w);assert area>0
 pp=[phys(v,w,p) for p in M]
 assert any(tuple(torus(2*x) for x in p) not in M for p in M)
 c=m*G*G/(4*area)
 assert c==(sqrt3/2-F(3,4) if m==3 else F(3,32))
 assert m*K*b*b/area < F(K,6)
 sharp=0;short=0
 for i,j in product(range(-12,13),repeat=2):
    if gcd(i,j)!=1:continue
    vec=lin(v,w,i,j);l2=n2(vec)
    g=gap([i*y-j*x for x,y in M])
    assert (area*g)**2<=G*G*l2
    tot[0]+=1
    if l2<(area/G)**2:
        short+=1;tot[1]+=1
        if (area*g)**2==G*G*l2:sharp+=1
        if i>=0 and (j>0 or (j==0 and i>0)):
            print('actual short direction m',m,(i,j),'fractional gap',g)
 assert short==(12 if m==3 else 20)
 print('motif',m,'actual G',G,'coefficient',c,'short signed',short,'sharp signed',sharp)
 # Verify finite uniform radius inequalities rather than approximate angular grid.
 Bmax=1 if m==3 else F(3,2)
 D=F(11,10)*Q if m==3 else F(13,10)*Q
 assert 2*Bmax*Bmax*(1+G*G)/4 < (1 if m==3 else F(13,10))**2
 Bsum=2 if m==3 else F(5,2)
 assert (Bsum*Q/2)**2+G*G/4<D*D
 assert G/2+(1 if m==3 else F(13,10))/Q<Rn or G/2+(1 if m==3 else F(13,10))/Q==Rn
 assert K*K*(b*b-Rn*Rn)>D*D
 dirs=[F(i,29) for i in range(-50,51)]+[F(rng.randrange(-10000,10001),rng.randrange(100,10000)) for _ in range(50)]
 maxq=0;maxpow=A(0)
 for t in dirs:
    u=(A((1-t*t)/(1+t*t)),A(2*t/(1+t*t)));n=(-u[1],u[0]);assert n2(u)==1
    yc=cross(v,u)/area;xc=cross(u,w)/area
    eta=(xc,yc);j=int(absval(eta[1])>absval(eta[0])) if False else int(eta[1]*eta[1]>eta[0]*eta[0])
    alpha=eta[1-j]/eta[j]
    assert -1<=alpha<=1
    for q in range(1,Q+1):
        p=nr(q*alpha)
        if -F(1,Q)<=q*alpha-p<=F(1,Q):break
    else:raise AssertionError('Dirichlet')
    d=gcd(p,q);p//=d;q//=d
    i,jj=(p,q) if j else (q,p)
    vv=lin(v,w,i,jj)
    if dot2(vv,u)<0:i=-i;jj=-jj;vv=mul(-1,vv)
    x,y=bez(i,jj);ww=lin(v,w,-y,x)
    assert cross(vv,ww)==area and n2(vv)>=1 and n2(vv)<=(Bsum*Q)**2
    assert cross(u,vv)**2 <= F(1,Q*Q)*Bmax*Bmax
    maxq=max(maxq,q)
    for cx,cy in [(F(0),F(0)),(F(1),F(1)),(F(1,2),F(1,2))]+[(F(rng.randrange(1001),1000),F(rng.randrange(1001),1000)) for _ in range(7)]:
        center=lin(v,w,A(cx),A(cy));eta0=cross(vv,center)/area
        opts=[]
        for p0 in pp:
            eta1=cross(vv,p0)/area;jrow=nr(eta0-eta1)
            row=add(p0,mul(jrow,ww));jt=nr(dot2(sub(center,row),vv)/n2(vv))
            p=add(row,mul(jt,vv));d=sub(p,center)
            dn=cross(vv,d)**2/n2(vv)
            opts.append((dn,n2(d),p))
        dn,dist,p=min(opts);d=sub(p,center)
        assert dn<=G*G/4 and dot2(vv,d)**2/n2(vv)<=n2(vv)/4
        assert dist<D*D and dot2(n,d)**2<Rn*Rn
        power=dot2(n,d)**2/(b*b)+dot2(u,d)**2/(K*K*b*b)
        assert power<1
        maxpow=max(maxpow,power);tot[2]+=1
    tot[3]+=1
 print('actual finite cover motif',m,'K',K,'directions',len(dirs),'true hits',10*len(dirs),'max Dirichlet q',maxq,'max power approx',float(maxpow.a)+sqrt(3)*float(maxpow.b))
# Distinct cyclic order check for the exact m3 triangular proof, numeric examples
# not necessary for the analytic gap argument, but independently check its
# predicted secondary inequality on all rational small-grid stocks that qualify.
from itertools import combinations
for a,b in combinations([(F(i,12),F(j,12)) for i,j in product(range(12),repeat=2) if i or j],2):
    M=[(F(0),F(0)),a,b]
    gs=max(gap([x for x,y in M]),gap([y for x,y in M]),gap([x+y for x,y in M]))
    if gs<F(1,2):
        assert gap([x-y for x,y in M])>=2-3*gs
        tot[4]+=1
    tot[5]+=1
print('totals primitive checks/short signed/actual strict powers/directions/qualifying m3 grid gap controls/all grids',*tot)
