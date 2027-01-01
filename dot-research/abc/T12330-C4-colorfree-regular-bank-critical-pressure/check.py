from fractions import Fraction as F

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def muls(a,c):return tuple(c*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def cmul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def conj(a):return (a[0],-a[1])
def J(a):return (-a[1],a[0])
def circle(t):
    t=F(t)
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def det(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def solve(A,b):
    rows=[list(r)+[s] for r,s in zip(A,b)]
    for j in range(len(b)):
        i=next(k for k in range(j,len(b)) if rows[k][j])
        rows[j],rows[i]=rows[i],rows[j]
        a=rows[j][j]
        rows[j]=[x/a for x in rows[j]]
        for i in range(len(b)):
            if i!=j:
                c=rows[i][j]
                rows[i]=[x-c*y for x,y in zip(rows[i],rows[j])]
    return tuple(r[-1] for r in rows)
def x_data(z,e):
    z2=cmul(z,z);z3=cmul(z2,z)
    g,g1=z3[0],-3*z3[1]
    r,r1=1+e*g,e*g1
    return (muls(z,r),add(muls(z,r1),muls(J(z),r)),g,g1,r,r1,z2)
def G_data(z,e,A,B):
    x,x1,g,g1,r,r1,z2=x_data(z,e)
    w=dot(B,z2);w1=2*dot(B,J(z2))
    return (A*(2*g+e*g*g)+r*r*w,A*(2+2*e*g)*g1+2*r*r1*w+r*r*w1)
def fit(p,q,e,A,B):
    xp,xp1,*_=x_data(p,e)
    xq,xq1,*_=x_data(q,e)
    gp,gp1=G_data(p,e,A,B)
    gq,gq1=G_data(q,e,A,B)
    a=solve([(*xp,F(1)),(*xq,F(1)),(*xp1,F(0))],[-gp,-gq,-gp1])
    return a,gq1+dot(a[:2],xq1)
def evaluate(z,e,A,B,a):
    x,x1,*_=x_data(z,e)
    g,g1=G_data(z,e,A,B)
    return g+dot(a[:2],x)+a[2],g1+dot(a[:2],x1)
def B_limit(p,q,A,C):
    b=sub(muls(conj(cmul(p,q)),C),muls(add(p,q),2*A))
    return (2*b[0],-2*b[1])
def scaled_shape(B,e):
    # normalized trace 2 matrix I+eps Bhat, positive definite iff eps²||B||²<1.
    assert e*e*dot(B,B)<1
def original(z,e,B,a):
    x,*_=x_data(z,e);x1,x2=x;B1,B2=B
    return (1+e*B1)*x1*x1+2*e*B2*x1*x2+(1-e*B1)*x2*x2+e*dot(a[:2],x)-1+e*a[2]
def limits(p,q):
    S=cmul(p,q);P=cmul(p,S);Q=cmul(q,S)
    h=4*(P[1]+Q[1])
    L=(S[1],-S[0],h)
    Lp=(S[0],S[1],4*(2*P[0]+Q[0]))
    Lq=(S[0],S[1],4*(P[0]+2*Q[0]))
    Lpp=(-S[1],S[0],-4*(4*P[1]+Q[1]))
    Lqq=(-S[1],S[0],-4*(P[1]+4*Q[1]))
    assert det(L,Lp,Lq)==4*(Q[0]-P[0])!=0
    assert det(L,Lp,Lpp)==-12*P[1]!=0
    assert det(L,Lq,Lqq)==-12*Q[1]!=0
    return L,Lp,Lq
def near(z,t):
    return cmul(z,circle(t))
def projection(p,q,e,B0,target):
    _,f0=fit(p,q,e,F(1),(F(0),F(0)))
    _,f1=fit(p,q,e,F(0),(F(1),F(0)))
    _,f2=fit(p,q,e,F(0),(F(0),F(1)))
    assert f1 or f2
    if abs(f1)>abs(f2):
        B=((target-f0-f2*B0[1])/f1,B0[1])
    else:
        B=(B0[0],(target-f0-f1*B0[0])/f2)
    a,f=fit(p,q,e,F(1),B)
    assert f==target
    return B,a


def second_eval(z,e,A,B,a):
    z2=cmul(z,z);z3=cmul(z2,z)
    g,gp,gpp=z3[0],-3*z3[1],-9*z3[0]
    R,Rp,Rpp=1+e*g,e*gp,e*gpp
    w,wp,wpp=dot(B,z2),2*dot(B,J(z2)),-4*dot(B,z2)
    xpp=add(muls(z,Rpp-R),muls(J(z),2*Rp))
    return A*((2+2*e*g)*gpp+2*e*gp*gp)+2*(Rp*Rp+R*Rpp)*w+4*R*Rp*wp+R*R*wpp+dot(a[:2],xpp)
def interval(p,q,e,B,P):
    a,s=fit(p,q,e,F(1),B)
    xp,*_=x_data(p,e);xq,*_=x_data(q,e)
    elln=J(sub(xq,xp))
    lo=[];hi=[]
    for z in P:
        x,*_=x_data(z,e)
        l=dot(elln,sub(x,xp));u=evaluate(z,e,F(1),B,a)[0]
        assert l!=0
        (lo if l>0 else hi).append(-u/l)
    return max(lo),min(hi),a,elln


from functools import cmp_to_key
from itertools import combinations
def cmp(a,b):
    ha=0 if (a[1]>0 or (a[1]==0 and a[0]>=0)) else 1
    hb=0 if (b[1]>0 or (b[1]==0 and b[0]>=0)) else 1
    if ha!=hb:return -1 if ha<hb else 1
    c=cross(a,b);return -1 if c>0 else (1 if c<0 else 0)
def ordered(S):return sorted(set(S),key=cmp_to_key(cmp))
def tight(p,q,stock,cosH):
    L=[];N=len(stock)
    for z in [p,q]:
      i=stock.index(z);l=stock[(i-1)%N];u=stock[(i+1)%N]
      if l in [p,q] or u in [p,q]:return False
      L.extend([cmul(z,conj(l)),cmul(u,conj(z))])
    if any(x[1]<=0 or x[0]<cosH for x in L):return False
    g=(F(1),F(0))
    for x in L:g=cmul(g,x)
    # each positive angular gap<=H and 4H<pi, so cos monotone.
    return g[1]>0 and g[0]>=cosH
def load(stock,p0,q0,e,B,cosH,excludeP=None):
    stock=ordered(stock);result=set()
    for p in stock:
      if dot(p,p0)<circle(F(1,10))[0] or (excludeP and dot(p,p0)>=excludeP):continue
      for q in stock:
        if dot(q,q0)<circle(F(1,10))[0] or p==q:continue
        if not tight(p,q,stock,cosH):continue
        lo,hi,_,_=interval(p,q,e,B,[z for z in stock if z not in [p,q]])
        if lo<hi:result.add((p,q))
    return result

# Actual two-shape root matching with common target but nonduplicate
# distant helper demands. All selected pair tests exact rational.
def root(p,q0,e,B):
    l,h=F(-1,20),F(1,20)
    fl=fit(p,near(q0,l),e,F(1),B)[1]
    fh=fit(p,near(q0,h),e,F(1),B)[1]
    assert fl*fh<0
    for _ in range(45):
      m=(l+h)/2;fm=fit(p,near(q0,m),e,F(1),B)[1]
      if fm==0:return near(q0,m)
      if fl*fm<0:h=m;fh=fm
      else:l=m;fl=fm
    return near(q0,(l+h)/2)


def line(p,q,e):
    _,f0=fit(p,q,e,F(1),(F(0),F(0)))
    _,f1=fit(p,q,e,F(0),(F(1),F(0)))
    _,f2=fit(p,q,e,F(0),(F(0),F(1)))
    return (f1,f2),-f0
from itertools import product
from math import prod,factorial
anchor=factor=angle=grid=scales=0
# All possible anchor pairs recompute an exact zonotope expression, then
# compare its Jacobian product with intrinsic pair-minor formula.
for r in range(3,13):
  for z in range(1,21):
    A=[(F(1+(i*7+z)%5),F((i+1)*(1+(i*7+z)%5))) for i in range(r)]
    W=[F((i*i+z*5)%13+1,(i*z+7)%5+1) for i in range(r)]
    intrinsic=sum(abs(cross(A[i],A[j]))*prod(W[l] for l in range(r) if l not in [i,j]) for i,j in combinations(range(r),2))
    for i,j in combinations(range(r),2):
      C=[k for k in range(r) if k not in [i,j]]
      V={k:solve(list(zip(A[i],A[j])),A[k]) for k in C}
      for k in C:assert add(muls(A[i],V[k][0]),muls(A[j],V[k][1]))==A[k]
      raw=prod(W[k] for k in C)
      raw+=sum((W[i]*abs(V[k][0])+W[j]*abs(V[k][1]))*prod(W[l] for l in C if l!=k) for k in C)
      raw+=W[i]*W[j]*sum(abs(cross(V[k],V[l]))*prod(W[a] for a in C if a not in [k,l]) for k,l in combinations(C,2))
      assert raw*abs(cross(A[i],A[j]))==intrinsic
      anchor+=1
# Independent discrete product factorization (full ordered tuples).
A=[(F(1),F(t)) for t in [-3,0,2,5]]
W=list(map(F,[2,3,4,5]));g=[F(1,4),F(2,3),F(1,5),F(1,8)]
R=sum(x*w for x,w in zip(g,W))
Jval=sum(g[i]*g[j]*abs(cross(A[i],A[j])) for i,j in product(range(4),repeat=2))
for r in range(3,8):
    total=sum(prod(g[k] for k in L)*sum(abs(cross(A[L[i]],A[L[j]]))*prod(W[L[a]] for a in range(r) if a not in [i,j]) for i,j in combinations(range(r),2)) for L in product(range(4),repeat=r))/factorial(r)
    assert total==Jval*R**(r-2)/(2*factorial(r-2))
    factor+=1
# Actual strong root direction rotation at multiple rational near-circle shapes.
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p0=circle(pt);q0=circle(qt);rr=muls(conj(cmul(p0,q0)),-1)
  E=add(add(p0,q0),rr);Bs=(-4*E[0],4*E[1]);DD=muls(cmul(p0,q0),2)
  for e in [F(0),F(1,1000000)]:
    B=projection(p0,q0,e,add(Bs,muls(DD,3)),F(0))[0]
    if e:scaled_shape(B,e)
    centers=[near(p0,F(i,10000)) for i in range(-5,6)]
    rows=[line(p,root(p,q0,e,B),e)[0] for p in centers]
    signs=[cross(a,b)>0 for a,b in combinations(rows,2)]
    assert len(set(signs))==1 and all(cross(a,b)!=0 and dot(a,b)>0 for a,b in combinations(rows,2))
    angle+=len(signs)
# Exact finite mesh-pair sums for L_inf distance. Number of ordered grid pairs
# at displacement (di,dj) is (K-|di|)(K-|dj|).
for K in [2,3,4,5,8,12,16,24,32,48,64]:
    for t in range(7):
      val=sum((K-abs(i))*(K-abs(j))*F(1,max(1,abs(i),abs(j)))**t for i in range(-(K-1),K) for j in range(-(K-1),K))
      if t==0:assert val==K**4
      elif t==1:assert val<=9*K**3
      elif t==2:assert val<=K*K*(1+8*sum(F(1,k) for k in range(1,K)))
      else:assert val<=17*K*K
      grid+=1
# Critical scaling all overlap cases.
for r in range(3,16):
  n=F(2)**(5*r-6);H=F(2)**(-6*(r-1));S=n**3*H**2;D=S*S;mu=D*H;L=mu**(r-1)/H
  assert L==1
  assert S**(4*r-1)*H**(2*r-4)==D**2/S
  assert S**(4*r-2)*H**(2*r-4)==D
  assert S**(4*r-4)*H**(2*r-4)==1
  for t in range(3,r):
    assert S**(4*r-2*t)*H**(2*r-t-2)==mu**(-(t-2))
    assert mu**(-(t-2))/D==H/mu**(t-1)
    scales+=1
print("MATCH",anchor,factor,angle,grid,scales)
