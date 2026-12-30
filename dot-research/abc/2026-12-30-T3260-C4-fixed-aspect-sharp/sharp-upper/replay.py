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

def mul(P,R):
    a=[Q(0)]*(len(P)+len(R)-1)
    for i,j in product(range(len(P)),range(len(R))):a[i+j]+=P[i]*R[j]
    return a
def lin(P,R,p,q):return [p*x+q*y for x,y in zip(P,R)]
def quad(P,R,a,b,d):
    X,Y,Z=mul(P,P),mul(P,R),mul(R,R)
    return [a*x+2*b*y+d*z for x,y,z in zip(X,Y,Z)]
def makepoly(C):return sp.Poly(sum(sp.Rational(x.numerator,x.denominator)*u**i for i,x in enumerate(C)),u)
def exact_sign_on(I,P):
    x,y=I
    if x==y:
        v=P.eval(x);assert v!=0;return 1 if v>0 else -1
    assert P.count_roots(x,y)==0
    v=P.eval((x+y)/2)
    assert v!=0
    return 1 if v>0 else -1

def signs(kap,r,B,c,s,scale,dx,dy):
    a=scale*B*B;b=scale*B
    cx,cy=c*dx/a-s*dy/b,s*dx/a+c*dy/b
    X=[Q(1),Q(0),Q(-1)];Y=[Q(0),Q(2),Q(0)];D=[Q(1),Q(0),Q(1)]
    XR=lin(X,Y,c,s);YR=lin(X,Y,-s,c)
    Xc=[x-dx/a*d for x,d in zip(XR,D)]
    Yc=[x-dy/b*d for x,d in zip(YR,D)]
    P=makepoly([x-y for x,y in zip(quad(Xc,Yc,a,Q(0),b),mul(D,D))])
    if P.degree()!=4 or sp.gcd(P,P.diff()).degree()>0:return None
    I=P.intervals(eps=sp.Rational(1,10**45))
    if len(I)!=4:return None
    E1=makepoly(quad(X,Y,Q(1),Q(0),Q(-1)))
    S=rotmat(c,s,a,b);L=norm_to_phys(S,kap)
    aa,bb,dd=L
    f=scale*r**3/kap**2;g=scale*r**3
    assert L[0]+L[2]==f+g and aa*dd-bb*bb==f*g
    Wa=(2*f*g-(f+g)*aa)/(g-f);Wb=-(f+g)*bb/(g-f);Wd=(2*f*g-(f+g)*dd)/(g-f)
    PX=[kap*(x-cx*d) for x,d in zip(X,D)]
    PY=[y-cy*d for y,d in zip(Y,D)]
    E2=makepoly(quad(PX,PY,Wa,Wb,Wd))
    if sp.gcd(P,E1).degree()>0 or sp.gcd(P,E2).degree()>0:return None
    A=[exact_sign_on(pair,E1) for pair,m in I]
    C=[exact_sign_on(pair,E2) for pair,m in I]
    return A,C

cluster=controls=allA=other_same=0
for kap in [Q(3,2),Q(2),Q(4)]:
    A=(kap*kap+1)/(kap*kap-1)
    for j in [2,4,6]:
        c,s,v=angle_small(j+1)
        rt=(A+v)/(A-v);B=rt*rt
        # Guarantee tiny relative arc using 1-x << (distance to diagonal)^2.
        delta=v*v/1000
        for e in range(3,180):
            scale=1-(B-1)*Q(1,10**e)
            a=scale*B*B;b=scale*B
            if b<=1 or not possible(a,b):continue
            dx,dy=witness(a,b)
            xv=dx/(a-b);x=1-delta
            if xv>x and (a-b)*x*x-2*dx*x+b-1+dx*dx/a>0:break
        else:raise AssertionError('same-sign clustered roots')
        S=signs(kap,rt,B,c,s,scale,dx,dy)
        assert S is not None
        W1,W2=S
        assert len(set(W1))==1
        assert sum(x==W1[0] for x in W2)<=2
        cluster+=1;controls+=8;allA+=1;other_same+=sum(x==W1[0] for x in W2)
        # Additional tiny generic shifts preserve four genuine intersections.
        for off in [-1,1]:
            dy2=off*(B-1)*Q(1,10**(e+4))
            S=signs(kap,rt,B,c,s,scale,dx,dy2)
            if S is None:continue
            W1,W2=S
            if len(set(W1))==1:
                assert sum(x==W1[0] for x in W2)<=2
                allA+=1;other_same+=sum(x==W1[0] for x in W2)
            controls+=8

# Independent combinatorial run-state inequality on genuine finite DS4 words.
from random import Random
rng=Random(98621)
words=states=maxratio=0
def compress(W):
    R=[]
    for a in W:
        if not R or R[-1]!=a:R.append(a)
    return R
def DS(W,s):
    if len(W)!=len(compress(W)):return False
    n=set(W)
    for a in n:
      for b in n:
        if b>a and len(compress([x for x in W if x in (a,b)]))>s+1:return False
    return True
for k in range(2000):
    n=rng.randrange(3,10);W=[]
    for j in range(rng.randrange(4,30)):
        choices=[a for a in range(n) if DS(W+[a],4)]
        if not choices:break
        W.append(rng.choice(choices))
    R=[compress([v for v in W if v%2==c]) for c in range(2)]
    if not all(DS(r,3) for r in R):continue
    state=[None,None];segments=[]
    for a in W:
        c=a%2
        if state[c]!=a:state[c]=a;segments.append([])
        segments[-1].append(a)
    assert len(segments)==sum(map(len,R))
    assert all(len(v)<=5 for v in segments)
    assert len(W)<=5*sum(map(len,R))
    words+=1;states+=len(segments)

print('actual fixed-aspect same-diagonal four-crossing clusters',cluster,'exact root sign controls',controls,'all-A-single-color actual stocks',allA,'B same-color roots observed',other_same)
print('warped colored DS4 word controls',words,'run-state segments',states,'ALL PASS')


# Exact Vieta construction with rational unit roots, one root intentionally
# past the opposite diagonal in the second frame while all four remain
# in the first frame's positive diagonal sector.
def cmul(p,q):return p[0]*q[0]-p[1]*q[1],p[0]*q[1]+p[1]*q[0]
def conj(p):return p[0],-p[1]
constructed=one_wrong=constructed_signs=0
for kap in [Q(3,2),Q(2),Q(4)]:
  A=(kap*kap+1)/(kap*kap-1)
  for j in [2,4,6,9]:
    c,s,v=angle_small(j+1)
    r=(A+v)/(A-v);B=r*r
    Z=[unit(q*v) for q in [Q(1,5),Q(9,40),Q(19,80)]]
    Z.append(conj(cmul(cmul(Z[0],Z[1]),Z[2])))
    assert len(set(Z))==4 and cmul(cmul(Z[0],Z[1]),cmul(Z[2],Z[3]))==(1,0)
    q0=(B*B-B)/2;m0=(B*B+B)/2
    pair=[cmul(Z[i],Z[j0]) for i in range(4) for j0 in range(i+1,4)]
    assert sum(z[1] for z in pair)==0
    D1=q0*sum(z[0] for z in Z)/2;D2=-q0*sum(z[1] for z in Z)/2
    C=q0*sum(z[0] for z in pair)/2
    scale=1/(m0+D1*D1/(B*B)+D2*D2/B-C)
    assert scale>0
    a=scale*B*B;b=scale*B
    dx=scale*D1;dy=scale*D2
    assert possible(a,b)
    for x,y in Z:assert vals(a,b,dx,dy,x,y)==0
    t1=rotmat(c,s,a,b);M=norm_to_phys(t1,kap)
    assert trace_ratio(M)==(kap+1/kap)**2
    cx,cy=c*dx/a-s*dy/b,s*dx/a+c*dy/b
    f=scale*r**3/kap**2;g=scale*r**3
    aa,bb,dd=M
    W=((2*f*g-(f+g)*aa)/(g-f),-(f+g)*bb/(g-f),(2*f*g-(f+g)*dd)/(g-f))
    sign2=[]
    for z in Z:
        x,y=cmul((c,s),z)
        assert x*x-y*y>0
        X,Y=kap*(x-cx),y-cy
        sg=W[0]*X*X+2*W[1]*X*Y+W[2]*Y*Y
        assert sg!=0
        sign2.append(sg>0)
        constructed_signs+=2
    assert sum(sign2)<=2
    if sum(sign2)==1:one_wrong+=1
    constructed+=1
assert one_wrong==constructed
print('exact Vieta-built asymmetric fixed-aspect clusters',constructed,'one opposite-frame same-color root stocks',one_wrong,'direct rational diagonal signs',constructed_signs,'ALL PASS')
