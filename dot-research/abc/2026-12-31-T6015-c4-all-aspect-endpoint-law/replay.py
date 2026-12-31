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
 ('square1',A(0),A(1),[(A(0),A(0))]),
 ('rectangle2',A(0),A(F(4,3)),[(A(0),A(0)),(A(F(1,3)),A(F(1,2)))]),
 ('triangular3',A(F(1,2)),sqrt3/2,[(A(0),A(0)),(1-r,2*r-1),(r,r)]),
 ('rectangle4',A(0),A(F(3,2)),[(A(x),A(y)) for x,y in [(0,0),(F(7,10),F(3,4)),(F(3,8),F(1,2)),(F(7,10),F(1,4))]]),
 ('rational7',A(F(409278,10**6)),A(F(913831,10**6)),[(A(F(x,10**6)),A(F(y,10**6))) for x,y in [(0,0),(676898,341284),(599604,843908),(142155,673289),(458297,171036),(287060,871565),(835584,504154)]])
]
def av(x):return max(x,-x)
def ff(x):return float(x.a)+sqrt(3)*float(x.b)
def intervals(z):
    z=sorted(set(torus(x) for x in z))
    return list(zip(z,z[1:]+[z[0]+1]))
def phases(P,v,w,z,h):
    ans=[]
    for p in P:
        k=z-cross(v,p)/h
        if k==afloor(k):
            pp=add(p,mul(k,w))
            assert cross(v,pp)/h==z
            ans.append(torus(dot2(v,pp)/n2(v)))
    assert ans
    return sorted(set(ans))
def mindist(x,S):
    return min(av(x-p-nr(x-p)) for p in S)
def verify_min(P,v,w,h,c,T,K):
    l2=n2(v);C=(1-T*T)/(1+T*T);S=2*T/(1+T*T)
    at=S*S+C*C/(K*K);bt=S*C*(F(1,K*K)-1);ct=C*C+S*S/(K*K)
    assert at>0 and at*ct-bt*bt==F(1,K*K)
    def row_params(p,k):
        pp=add(p,mul(k,w));d=sub(pp,c)
        return dot2(v,d)/l2,cross(v,d)/l2
    def test(p,k):
        x,y=row_params(p,k);j=nr(-x-bt*y/at);xx=x+j
        z=l2*(at*xx*xx+2*bt*xx*y+ct*y*y)
        assert z==l2*((C*y-S*xx)**2+(C*xx+S*y)**2/(K*K))
        assert at*xx*xx+2*bt*xx*y+ct*y*y<=min(at*(xx-1)**2+2*bt*(xx-1)*y+ct*y*y,at*(xx+1)**2+2*bt*(xx+1)*y+ct*y*y)
        return z
    centers=[nr(cross(v,sub(c,p))/h) for p in P]
    best=min(test(p,k) for p,k in zip(P,centers));nrows=len(P);outside=0
    for p,k0 in zip(P,centers):
        for direction in (-1,1):
            j=1
            while True:
                k=k0+direction*j
                x,y=row_params(p,k)
                lb=l2*y*y/(at*K*K)
                if lb>best:
                    outside+=1;break
                best=min(best,test(p,k));j+=1;nrows+=1
                assert j<100
    return best,nrows,outside

def corner(Pp,Pm,l2):
    opts=[]
    for a,b in intervals(Pp):
        fp=b-a;mp=torus((a+b)/2)
        for a1,b1 in intervals(Pm):
            fm=b1-a1;mm=torus((a1+b1)/2)
            df=mp-mm-nr(mp-mm);mp1=mm+df
            opts.append((l2*((fp*fp+fm*fm)/8-df*df/4),(mp1+mm)/2,df,fp,fm))
    return max(opts)
tot=[0]*6
for name,s,h,M in stocks:
    m=len(M);D0=50000*m;A0=4*m*D0**2;Dm=1024*A0;M0=3*Dm+5;C=23*(M0+2);Kstar=100*m*(A0+C+12);KA=8000*m*m*Kstar
    assert Kstar>=10**11*m**3 and KA<7*10**20*m**6
    assert F(A0*(C+11),Kstar*Kstar)<F(1,8*m)
    assert F(1,64*m*m)-F(C*C,Kstar*Kstar)>F(1,128*m*m)
    assert F(KA,16*m*m)>484*Kstar
    v0=(A(1),A(0));w0=(s,h);P=[phys(v0,w0,p) for p in M]
    DD=[(i,j) for i,j in product(range(-2*m,2*m+1),repeat=2) if gcd(i,j)==1 and (j>0 or (j==0 and i>0)) and n2(lin(v0,w0,i,j))<=m*m]
    G2=max(h*h*gap([i*y-j*x for x,y in M])**2/n2(lin(v0,w0,i,j)) for i,j in DD)
    assert G2>=h*h/(m*m)
    ng=0
    for i,j in DD:
        v=lin(v0,w0,i,j);l2=n2(v);x,y=bez(i,j);w=lin(v0,w0,-y,x)
        for lo,hi in intervals([cross(v,p)/h for p in P]):
            g=hi-lo
            if h*h*g*g/l2!=G2:continue
            mid=(hi+lo)/2;Pp=phases(P,v,w,hi,h);Pm=phases(P,v,w,lo,h)
            val,xphase,df,fp,fm=corner(Pp,Pm,l2)
            aw=l2*(fp*fp-fm*fm)/(8*h*g);B=l2*df/(h*g)
            c=add(mul(xphase,v),mul(h*mid/l2+aw/(Kstar*Kstar),(-v[1],v[0])))
            T=B/(2*Kstar*Kstar)
            true,nrows,nout=verify_min(P,v,w,h,c,T,Kstar)
            assert true>G2/4
            tot[1]+=nrows;tot[2]+=nout;tot[0]+=1;ng+=1
            for K in (2*Kstar,5*Kstar):
                cur,nrows,nout=verify_min(P,v,w,h,c,T,K)
                assert K*cur-Kstar*true>=F(K-Kstar,128*m*m)
                tot[1]+=nrows;tot[2]+=nout;tot[3]+=1
    # Bounded aspect exact finite lattice window independently cross-check row
    # minimization, for generic real query directions not just narrow critical
    # ones. All tested shapes have basis sum <3; |d|<=3K, |i|,|j|<=6K+1.
    assert n2(w0)<4
    v,w=v0,w0
    for K in (1,2):
        c=phys(v0,w0,(A(F(3,7)),A(F(5,11))))
        for T in (A(0),A(F(1,3))):
            co=(1-T*T)/(1+T*T);si=2*T/(1+T*T)
            U=add(mul(co,v),mul(si,(-v[1],v[0])))
            exact,nrows,nout=verify_min(P,v,w,h,c,T,K)
            J=6*K+2
            brute=None
            for p in P:
                for i,j in product(range(-J,J+1),repeat=2):
                    d=sub(add(p,lin(v,w,i,j)),c)
                    val=cross(U,d)**2/n2(U)+dot2(U,d)**2/(n2(U)*K*K)
                    brute=val if brute is None else min(brute,val)
                    tot[4]+=1
            assert brute==exact
            tot[5]+=1
    print(name,'m',m,'Kstar',Kstar,'critical actual scales tested',ng,flush=True)
print('totals threshold queries / actual rows / continuous tail exclusions / real increasing scales / independent brute actual sites / bounded query matches',*tot)

from random import Random
rng=Random(20261231)
L=F(21,4);mesh=F(7,20);t0=F(32,25);eta=F(27,100)
a2=F(18,5);b2=F(9,40)
def rnd(x):return (x+F(1,2)).numerator//(x+F(1,2)).denominator
def hd2(p):
    d=[x-L*rnd(x/L) for x in p]
    return d[0]*d[0]+d[1]*d[1]
grid=[(i*mesh,j*mesh) for i,j in product(range(15),repeat=2)]
kept=[p for p in grid if hd2(p)>=1]
assert len(kept)==200 and min(hd2(p) for p in kept)==F(441,400)
assert (t0+eta)**2/a2+eta*eta/b2<1
assert 2*t0>2*(1+eta) and L>2*t0+2*(1+eta) and mesh*mesh/2<eta*eta
ct=0
for tau in [F(i,23) for i in range(-46,47)]:
    U=((1-tau*tau)/(1+tau*tau),2*tau/(1+tau*tau));N=(-U[1],U[0])
    for c in [(F(0),F(0)),(L/2,L/2)]+[(L*F(rng.randrange(1001),1000),L*F(rng.randrange(1001),1000)) for _ in range(12)]:
        opts=[tuple(a+sg*t0*b for a,b in zip(c,U)) for sg in (-1,1)]
        z=max(opts,key=hd2);assert hd2(z)>(1+eta)**2
        p=tuple(mesh*rnd(a/mesh) for a in z)
        assert sum((a-b)**2 for a,b in zip(p,z))<=mesh*mesh/2 and hd2(p)>1
        d=tuple(a-b for a,b in zip(p,c));tang=sum(a*b for a,b in zip(d,U));normal=sum(a*b for a,b in zip(d,N))
        assert tang*tang/a2+normal*normal/b2<1
        ct+=1
print('fixed-stock nonmonotonic real hole motif',len(kept),'circle minimum squared',F(441,400),'all-aspect4 rational physical hits',ct)
