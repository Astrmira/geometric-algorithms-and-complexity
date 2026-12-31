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

import sympy as sy
rt=sy.sqrt(3);GG=(rt-1)/2
aa,bb,xx,yy,pp,qq=sy.symbols('a b x y p q');var=(aa,bb,xx,yy,pp,qq)
S=sy.Matrix([[aa,bb],[bb,-aa]]);Dz=[sy.Matrix([xx,yy]),sy.Matrix([pp,qq]),sy.Matrix([-xx-pp,-yy-qq])]
def sr(u,i,j):
    u=sy.Matrix(u);n=sy.Matrix([-u[1],u[0]])
    return sy.expand(n.dot(Dz[i]-Dz[j])-GG*(u.T*S*u)[0])
spec=[((1,0),2,1),((1,0),0,2),((sy.Rational(1,2),rt/2),2,0),((sy.Rational(1,2),rt/2),0,1),((-sy.Rational(1,2),rt/2),1,0),((-sy.Rational(1,2),rt/2),2,1)]
mat=sy.Matrix([sr(*p) for p in spec]).jacobian(var);assert sy.simplify(mat.det()-sy.Rational(243,16)*(3-2*rt))==0
inv=sy.simplify(mat.inv());aa0=[];bb0=[]
for u,i,ij,sign in [((rt/2,sy.Rational(1,2)),1,[0,2],1),((0,1),2,[0,1],-1),((-rt/2,sy.Rational(1,2)),0,[1,2],1)]:
    u=sy.Matrix(u);n=sy.Matrix([-u[1],u[0]])
    v=sign*n.dot(Dz[i]-(Dz[ij[0]]+Dz[ij[1]])/2)-GG*(u.T*S*u)[0]
    d=n.dot(Dz[ij[0]]-Dz[ij[1]])
    aa0.append(list(sy.simplify(sy.Matrix([v]).jacobian(var)*inv)));bb0.append(list(sy.simplify(sy.Matrix([d]).jacobian(var)*inv)))
AM=sy.Matrix(aa0);BM=sy.Matrix(bb0);a1=-rt/3;a2=-sy.Rational(1,3)-rt/6;one=sy.Rational(1,3)
assert AM==sy.Matrix([[a1,one,one,a1,a2,a2],[a2,a2,a1,one,one,a1],[one,a1,a2,a2,a1,one]])
assert BM==rt/9*sy.Matrix([[-2,2,-2,2,1,-1],[1,-1,-2,2,-2,2],[2,-2,-1,1,2,-2]])
assert all(sy.simplify(sum(AM[:,i])+rt/2)==0 for i in range(6))
assert all(sy.simplify(sum(BM[j,:]))==0 for j in range(3))
assert all(sy.simplify(sum(abs(v) for v in BM[:,i])-5*rt/9)==0 for i in range(6))
assert sy.simplify(rt/6-5*rt/54-2*rt/27)==0
d=2*rt/3-sy.Rational(1,2);L=(3-rt)/2
sym=sy.Matrix([0,0,d/2,d*rt/2,d/2,-d*rt/2]);pvec=sy.simplify(L*mat*sym)
assert all(sy.simplify(p-3*GG*d/2)==0 for p in pvec)
assert sy.simplify(BM*pvec)==sy.zeros(3,1)
assert all(sy.simplify(v+3*L*d/2)==0 for v in AM*pvec)
target=7*(3*1-rt)/8
assert sy.simplify(sy.Rational(3,4)+pvec[0]-target)==0 and all(sy.simplify(rt+v-target)==0 for v in AM*pvec)
print('exact geometric primary determinant, secondary split matrices, positive average inequality and symmetry equality checked')
h=sqrt3/2;G=(sqrt3-1)/2;c3=sqrt3/2-F(3,4);d=2*sqrt3/3-F(1,2);goal=7*(3-sqrt3)/8
v0=(A(1),A(0));w0=(A(F(1,2)),h)
P0=[phys(v0,w0,p) for p in [(A(0),A(0)),(1-r,2*r-1),(r,r)]]
dirs=[(1,0),(0,1),(-1,1),(1,1),(-1,2),(-2,1)]
def bestcorner(Pp,Pm,l2):
    opts=[]
    for a,b in intervals(Pp):
        fp=b-a;mp=torus((a+b)/2)
        for a1,b1 in intervals(Pm):
            fm=b1-a1;mm=torus((a1+b1)/2)
            diff=mp-mm-nr(mp-mm);mp1=mm+diff
            val=l2*((fp*fp+fm*fm)/8-diff*diff/4)
            opts.append((val,(mp1+mm)/2,diff,fp,fm))
    return max(opts)
base=[]
for index,(i,j) in enumerate(dirs):
    v=lin(v0,w0,i,j);l2=n2(v);a,b=bez(i,j);w=lin(v0,w0,-b,a)
    for lo,hi in intervals([cross(v,p)/h for p in P0]):
        g=hi-lo
        if h*h*g*g/l2!=G*G:continue
        Pp=phases(P0,v,w,hi,h);Pm=phases(P0,v,w,lo,h)
        val,xphase,df,fp,fm=bestcorner(Pp,Pm,l2)
        idp=[i for i,p in enumerate(P0) if hi-cross(v,p)/h==afloor(hi-cross(v,p)/h)]
        idm=[i for i,p in enumerate(P0) if lo-cross(v,p)/h==afloor(lo-cross(v,p)/h)]
        if index<3:assert len(Pp)==len(Pm)==1 and val==sqrt3/8
        else:assert len(Pp)+len(Pm)==3 and val==F(1,2)
        base.append((v,w,l2,lo,hi,val,xphase,df,fp,fm,idp,idm))
assert len(base)==9
print('actual base critical strip and row phase coefficients',len(base))
tot=[0]*6
for K in (16,64,128,512):
    M=[(A(0),A(0)),(1-r+d/(K*K),2*r-1-2*d/(K*K)),(r-d/(K*K),r-d/(K*K))]
    P=[phys(v0,w0,p) for p in M];values=[]
    for idx,(i,j) in enumerate(dirs):
        v=lin(v0,w0,i,j);l2=n2(v);a,b=bez(i,j);w=lin(v0,w0,-b,a)
        gaps=intervals([cross(v,p)/h for p in P])
        if idx<3:assert len(gaps)==3;gaps=sorted(gaps,key=lambda x:x[1]-x[0])[-2:]
        else:assert len(gaps)==2;gaps=[max(gaps,key=lambda x:x[1]-x[0])]
        for lo,hi in gaps:
            g=hi-lo;mid=(hi+lo)/2;Pp=phases(P,v,w,hi,h);Pm=phases(P,v,w,lo,h)
            val,xphase,df,fp,fm=bestcorner(Pp,Pm,l2)
            assert len(Pp)+len(Pm)==(2 if idx<3 else 3)
            aw=l2*(fp*fp-fm*fm)/(8*h*g);B=l2*df/(h*g)
            c=add(mul(xphase,v),mul(h*mid/l2+aw/(K*K),(-v[1],v[0])))
            true,nrows,nout=verify_min(P,v,w,h,c,B/(2*K*K),K)
            delta=K*K*(3*true/h-c3);values.append(delta)
            assert av(delta-goal)*K*K<100
            tot[0]+=1;tot[1]+=nrows;tot[2]+=nout
    assert len(values)==9
    print('optimized K',K,'true local query max coefficient',ff(max(values)),'target',ff(goal))
for Z0,Z1 in [((F(1,3),F(1,5)),(F(-1,4),F(2,5))),((F(-2,3),F(3,7)),(F(1,5),F(-2,5))),((F(0),F(0)),(F(3,2),F(-1,2)))]:
    Z0=tuple(map(A,Z0));Z1=tuple(map(A,Z1));Z=[Z0,Z1,mul(-1,add(Z0,Z1))]
    for K in (16,64,128,512):
        P=[add(q,mul(F(1,K*K),z)) for q,z in zip(P0,Z)]
        for v,w,l2,lo,hi,val,xphase,df,fp,fm,idp,idm in base:
            g=hi-lo;mid=(hi+lo)/2
            wp=min(h*g*cross(v,Z[i])/l2 for i in idp);wm=min(-h*g*cross(v,Z[i])/l2 for i in idm)
            aw=l2*(fp*fp-fm*fm)/(8*h*g)+(wp-wm)/(2*h*g)
            B=l2*df/(h*g)
            c=add(mul(xphase,v),mul(h*mid/l2+aw/(K*K),(-v[1],v[0])))
            true,nrows,nout=verify_min(P,v,w,h,c,B/(2*K*K),K)
            expected=3*(val+(wp+wm)/2)/h
            delta=K*K*(3*true/h-c3)
            assert av(delta-expected)*K*K<200
            if len(idp)+len(idm)==3:
                ids=idp if len(idp)>1 else idm
                if cross(v,Z[ids[0]])!=cross(v,Z[ids[1]]):
                    assert torus(cross(v,P[ids[0]])/h)!=torus(cross(v,P[ids[1]])/h)
                    tot[5]+=1
            tot[3]+=1;tot[1]+=nrows;tot[2]+=nout;tot[4]+=1
print('totals matching true queries / actual nearby rows / outsider lower exclusions / nonsymmetric weighted queries / weighted convergence / actual split-row checks',*tot)
