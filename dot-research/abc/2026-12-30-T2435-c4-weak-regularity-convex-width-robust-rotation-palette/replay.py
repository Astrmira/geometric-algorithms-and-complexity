from fractions import Fraction as F
from itertools import combinations,product
from random import Random
rng=Random(1287)

def pt(x,y):return F(x),F(y)
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def mul(a,k):return a[0]*k,a[1]*k
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def hull(P):
 P=sorted(set(P))
 if len(P)<2:return tuple(P)
 def chain(Q):
    R=[]
    for p in Q:
       while len(R)>1 and cross(sub(R[-1],R[-2]),sub(p,R[-1]))<=0:R.pop()
       R.append(p)
    return R
 A=chain(P);B=chain(P[::-1]);return tuple(A[:-1]+B[:-1])
def plus(A,B):return hull(add(a,b) for a in A for b in B)
def scale(A,k):return hull(mul(a,k) for a in A)
def trans(A,t):return tuple(add(a,t) for a in A)
def square(r):return hull(pt(x,y) for x,y in product((-r,r),repeat=2))
def unit(t):t=F(t);d=1+t*t;return (1-t*t)/d,2*t/d
def rotate(A,u):return hull((u[0]*a[0]-u[1]*a[1],u[1]*a[0]+u[0]*a[1]) for a in A)
def inside(A,p,strict=False):
 if len(A)==1:return not strict and p==A[0]
 if len(A)==2:return not strict and cross(sub(A[1],A[0]),sub(p,A[0]))==0 and dot(sub(p,A[0]),sub(p,A[1]))<=0
 s=[cross(sub(b,a),sub(p,a)) for a,b in zip(A,A[1:]+A[:1])];return all(v>0 if strict else v>=0 for v in s)
def strict_agreement(A,p,expected):return inside(A,p,True) if expected else not inside(A,p,False)
def avg(A,t):
 u=unit(t);v=(u[0],-u[1]);return plus(scale(A,F(1,2)),plus(scale(rotate(A,u),F(1,4)),scale(rotate(A,v),F(1,4))))

def mid(a,b):return mul(add(a,b),F(1,2))
K=[(pt(0,0),)];M=[hull([pt(-2,0),pt(2,0)]),hull([pt(-1,-1),pt(2,-1),pt(0,2)]),square(F(1,2))]
for R in M:K.append(plus(K[-1],R))
shifts=[pt(0,0),pt(F(1,3),F(-2,5)),pt(3,1),pt(-2,F(3,7))]

def bank(shapeids):
 A=[(i,t,trans(K[i],t)) for i in shapeids for t in shifts];P=set()
 for _,_,B in A:
    P.update(B)
    P.update(mid(a,b) for a,b in zip(B,B[1:]+B[:1]))
    P.add(tuple(sum(p[i] for p in B)/len(B) for i in (0,1)))
 for x,y in product(range(-12,19),range(-9,13)):P.add(pt(F(x,4),F(y,4)))
 return A,sorted(P)

def ctrl(mode,ids):
 A,P=bank(ids);truth=[[inside(B,p,strict=mode=='open') for p in P] for _,_,B in A];boundary=sum(inside(B,p,False)!=inside(B,p,True) for _,_,B in A for p in P)
 for j in range(1,10):
    delta=F(1,10**j);K0={i:plus(K[i],square(delta)) if mode=='closed' else scale(K[i],1-delta) for i in ids}
    if all(strict_agreement(trans(K0[i],t),p,z) for (i,t,_),row in zip(A,truth) for p,z in zip(P,row)):break
 else:raise AssertionError('strictification not found')
 for j in range(2,11):
    eps=F(1,10**j);K1={i:plus(avg(K0[i],eps),square(eps*eps)) for i in ids}
    if all(strict_agreement(trans(K1[i],t),p,z) for (i,t,_),row in zip(A,truth) for p,z in zip(P,row)):break
 else:raise AssertionError('small Minkowski rotation average preserves matrix')
 chains=0
 for a,b in zip(ids,ids[1:]):
    assert b==a+1;N=avg(M[a] if mode=='closed' else scale(M[a],1-delta),eps);assert plus(K1[a],N)==K1[b];chains+=1
 checks=len(A)*len(P);print(mode,'actual stocks',len(P),'translated ranges',len(A),'original boundary tests',boundary,'strict incidences preserved',checks,'Minkowski relation identities',chains,'delta',delta,'epsilon',eps,'PASS');return checks
checks=ctrl('closed',[0,1,2,3])+ctrl('open',[2,3]);print('total strict transferred physical incidence checks',checks,'PASS')
# A genuinely nonsmooth fixed shape K, inscribed/circumradius tested independently.
A=hull([pt(-3,-1),pt(2,-2),pt(4,1),pt(1,3),pt(-2,2)]);a=F(5);b=F(1)
assert all(dot(p,p)<=a*a for p in A) and inside(A,pt(0,0),True)
for p,q in zip(A,A[1:]+A[:1]):
 d=sub(q,p);z=cross(d,mul(p,-1));assert z>0 and z*z>=b*b*dot(d,d)
rotchecks=0
for eta in (F(1,2),F(1,10),F(1,100),F(1,10**6)):
 for j in range(18):
    t=eta*b*F(j-9,80*a);assert 2*abs(t)<=eta*b/(4*a);B=scale(rotate(A,unit(t)),1-eta/2);C=scale(A,1-eta)
    assert all(inside(A,p,True) for p in B) and all(inside(B,p,True) for p in C);rotchecks+=len(B)+len(C)
print('actual nonsmooth polygon robust rotational nested inclusions',rotchecks,'vertex tests PASS')
# Independent ellipse PSD support test: nested ellipsoid containment iff covariance-form difference PSD.
def mat(theta,a,b):
 x,y=theta;return a*a*x*x+b*b*y*y,(a*a-b*b)*x*y,a*a*y*y+b*b*x*x
def ms(A,k):return tuple(k*x for x in A)
def md(A,B):return tuple(x-y for x,y in zip(A,B))
def psd(M):a,b,c=M;return a>=0 and c>=0 and a*c>=b*b
ell=0;yes=0;no=0
for kap,eta in product([F(1),F(2),F(5),F(100),F(10**6)],[F(1,2),F(1,10),F(1,100),F(1,10**6)]):
 E=mat((F(1),F(0)),kap,F(1))
 for j in range(140):
    t=F(rng.randrange(-100,101),10**rng.randrange(1,12)) if j>2 else [F(0),F(1),F(-1)][j];u=unit(t);assert u[0]*u[0]+u[1]*u[1]==1
    S=mat(u,kap,F(1));B=ms(S,1-eta);C=ms(E,(1-eta)**2);valid=psd(md(B,C)) and psd(md(E,B));pred=(kap-1/kap)**2*u[1]**2<=eta*eta/(1-eta);assert valid==pred
    # Exact trace/determinant singular value reduction cross-check, independent of PSD tests.
    tr=S[0]/(kap*kap)+S[2];assert tr==2+(kap-1/kap)**2*u[1]**2
    ell+=1;yes+=int(valid);no+=int(not valid)
print('actual ellipse nested PSD rotation controls',ell,'valid',yes,'invalid',no,'including kap=10^6 and eta=10^-6 PASS')
print('ALL weak-regular shape and rotation controls PASS')
