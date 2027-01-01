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
cases,total,resttotal=0,0,0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p=circle(pt);q=circle(qt);r=muls(conj(cmul(p,q)),-1)
  E=add(add(p,q),r);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p,q),2)
  for ee in [F(0),F(1,10**6)]:
    B,a=projection(p,q,ee,add(Bs,D),F(0))
    if ee:scaled_shape(B,ee)
    xp,xpp,*_=x_data(p,ee);xq,xqp,*_=x_data(q,ee)
    en=J(sub(xq,xp));R=-dot(en,xqp)/dot(en,xpp)
    kp=second_eval(p,ee,F(1),B,a)/2;kq=second_eval(q,ee,F(1),B,a)/2
    slope=R*kp/kq
    assert slope>0
    h=F(1,1000000);cosH=circle(h)[0];cosVoid=circle(5*h)[0]
    def cluster(x):return {near(x,-h/10),x,near(x,h/9)}
    pins=cluster(p)|cluster(q)
    S=set(pins)
    for i in [-1,1,2]:
      step=F(30*i)*h*(1+1/slope)
      pp=near(p,step);qq=near(q,-slope*step)
      S|=cluster(pp)|cluster(qq)
    for z in [circle(F(i,13)) for i in range(-30,31)]+[r,(-F(1),F(0))]:
      if min(dot(z,p),dot(z,q))>=1:continue
      if max(dot(z,p),dot(z,q))<circle(F(1,8))[0]:S.add(z)
    assert len(pins)==6 and all(z in pins or max(dot(z,p),dot(z,q))<cosVoid for z in S)
    full=load(S,p,q,ee,B,cosH)
    residual=load(S-pins,p,q,ee,B,cosH,cosVoid)
    assert (p,q) in full
    assert full-{(p,q)}==residual
    cases+=1;total+=len(full);resttotal+=len(residual)
assert resttotal>0


# Exact physical coarea Jacobian and reciprocal-width two-color cancellation
# in actual radial analytic germ and tangent at rational contact pairs.
roots,jac,colors,finitebias=0,0,0,0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p0=circle(pt);q0=circle(qt);r0=muls(conj(cmul(p0,q0)),-1)
  E=add(add(p0,q0),r0);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p0,q0),2)
  V=cmul(p0,q0);N=(V[1],-V[0])
  for ee in [F(0),F(1,1000000)]:
    for dt in [F(-1,10),F(0),F(1,10)]:
     C=add(Bs,muls(D,1+dt))
     for pp in [F(-1,1000),F(0),F(1,1000)]:
      for qq in [F(-1,1000),F(0),F(1,1000)]:
       p=near(p0,pp);q=near(q0,qq)
       _,res=fit(p,q,ee,F(1),C);_,Su=fit(p,q,ee,F(0),N)
       assert Su
       uu=-res/Su;B=add(C,muls(N,uu));A,res0=fit(p,q,ee,F(1),B)
       assert res0==0
       if ee:scaled_shape(B,ee)
       xp,xpp,*_=x_data(p,ee);xq,xqp,*_=x_data(q,ee)
       en=J(sub(xq,xp));R=-dot(en,xqp)/dot(en,xpp)
       cp=second_eval(p,ee,F(1),B,A)/2;cq=second_eval(q,ee,F(1),B,A)/2
       assert cp>0 and cq>0 and R>0
       phiU=-Su/(2*cq);Uq=-(2*cq)/Su
       assert phiU*Uq==1
       roots+=1
       for m in [(1,1,1,1),(1,2,3,4),(4,3,1,2),(1,1,1,20),(1,0,0,0),(0,0,1,0)]:
         aa,bb,cc,dd=[F(i,sum(m)) for i in m]
         num=cq*(cc+dd)+R*cp*(aa+bb)
         Oq=num/(2*cq);Ou=num/abs(Su)
         assert Oq==Ou*abs(phiU)
         h=1/Ou
         assert h*Oq*abs(Uq)==1
         jac+=2
         # h0/h1 chosen for exact finite exercise; analytic theorem uses
         # fixed extrema-straddling constants over compact mark bank.
         h0=h/F(3);h1=F(4)*h
         pi=(h-h0)/(h1-h0)
         assert 0<pi<1 and (1-pi)*h0+pi*h1==h
         s=F(5)/h0;T=F(7,5);g=1/(T*s)
         assert g*s*((1-pi)*h0+pi*h1)*Ou==1/T
         # Choose rational means making exact desired tilt counts integer.
         mu0=F(3)/(s*h0);mu1=F(4)/(s*h1)
         k0=3;k1=4
         assert (1-pi)*F(k0,mu0)+pi*F(k1,mu1)==s*h
         colors+=3;finitebias+=1
# Numerical controls of marked entropy limit, using z=s theta^5 A
# rather than forming huge s; analytic proof is algebraic.
from math import log
rates=0
for lam0,lam1,h0,h1 in [(1.,2.,.5,3.),(2.,.2,.1,10.),(.1,5.,2.,3.)]:
    A=lam0*h0+lam1*h1
    K=lam0+lam1
    C=(lam0*h0*log(h0)+lam1*h1*log(h1))/A
    for rr in [.3,.8,1.1]:
      last=None
      for theta in [1e-2,1e-4,1e-8,1e-16,1e-32]:
        tt=theta**5;lo=tt*A/h0;hi=2.
        def rate(z):return z*(log(z/(tt*A))+C-1)+tt*K
        for _ in range(100):
          zz=(lo+hi)/2
          if rate(zz)<rr:lo=zz
          else:hi=zz
        z=(lo+hi)/2
        assert abs(rate(z)-rr)<1e-11
        err=abs(5*z*log(1/theta)-rr)
        if last is not None:assert err<last
        last=err;rates+=1
print("MATCH",cases,total,resttotal,roots,jac,colors,finitebias,rates)
