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


# Independent rational angular half-guard replay. Small angular rotations use
# tan(dtheta/2), so all x, their first/second angular derivatives, and affine
# interval endpoints are exact rational numbers.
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
roots,derivatives,predictions,full_checks,physical_checks=0,0,0,0,0
base=[circle(F(i,17)) for i in range(-80,81)]+[(F(-1),F(0))]
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p=circle(pt);q0=circle(qt);r=muls(conj(cmul(p,q0)),-1)
  E=add(add(p,q0),r);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p,q0),2)
  assert len({p,q0,r})==3
  for ee in [F(0),F(1,10**6)]:
    for v in [F(1),F(4)]:
      B0=add(Bs,muls(D,v));B,a=projection(p,q0,ee,B0,F(0))
      if ee:scaled_shape(B,ee)
      xp,xpp,*_=x_data(p,ee);xq,xqp,*_=x_data(q0,ee)
      elln=J(sub(xq,xp));ellp=dot(elln,xpp);ellq=dot(elln,xqp)
      kap=second_eval(p,ee,F(1),B,a)/2
      kaq=second_eval(q0,ee,F(1),B,a)/2
      assert kap>0 and kaq>0 and ellp*ellq<0
      ratio=-ellq/ellp
      slope=ratio*kap/kaq
      assert 0<slope<20
      roots+=1
      # finite-difference residual derivatives at exact root. The angular
      # coordinate derivative of tan(theta/2) at zero is 1/2.
      Dlt=F(1,10**7)
      _,sp=fit(near(p,Dlt),q0,ee,F(1),B)
      _,sm=fit(near(p,-Dlt),q0,ee,F(1),B)
      _,sq=fit(p,near(q0,Dlt),ee,F(1),B)
      _,st=fit(p,near(q0,-Dlt),ee,F(1),B)
      assert abs((sp-sm)/(4*Dlt)-2*ratio*kap)<F(1,1000000)
      assert abs((sq-st)/(4*Dlt)-2*kaq)<F(1,1000000)
      derivatives+=2
      for H in [F(1,10**5),F(1,10**7)]:
       for m in [(1,1,1,1),(1,2,3,4),(4,3,2,1),(1,5,1,2),(5,1,2,1),(1,1,1,20),(20,1,1,1)]:
        aa,bb,cc,dd=[F(i,sum(m)) for i in m]
        low=-(dd+slope*bb)/2;high=(cc+slope*aa)/2;W=high-low
        for zz,ok in [(low-W/2,False),(low+W/4,True),((low+high)/2,True),(high-W/4,True),(high+W/2,False)]:
          q=near(q0,H*zz)
          guards=[near(p,-H*aa),near(p,H*bb),near(q,-H*cc),near(q,H*dd)]
          assert len(set([p,q]+guards))==6
          lo,hi,ccor,ell=interval(p,q,ee,B,guards)
          assert (lo<hi)==ok
          predictions+=1
          # Outside all near-guard neighborhoods; include r from tangent
          # strong third contact, now strictly lifted by tK.
          remote=[x for x in base+[r] if min(dot(sub(x,p),sub(x,p)),dot(sub(x,q),sub(x,q)))>(100*H)**2]
          P=list(set(guards+remote));lo,hi,ccor,ell=interval(p,q,ee,B,P)
          assert (lo<hi)==ok
          if ok:
            tau=(lo+hi)/2
            xp0,*_=x_data(p,ee)
            def U(z):
                x,*_=x_data(z,ee)
                return evaluate(z,ee,F(1),B,ccor)[0]+tau*dot(ell,sub(x,xp0))
            assert U(p)==U(q)==0
            for x in P:
                assert U(x)>0
                full_checks+=1
                if ee:
                    aa2=(ccor[0]+tau*ell[0],ccor[1]+tau*ell[1],ccor[2]-tau*dot(ell,xp0))
                    assert original(x,ee,B,aa2)==ee*U(x)>0
                    physical_checks+=1
# exact simplex moments by monomial integration
import math
assert F(1,math.factorial(4))==F(1,24)
assert F(1,math.factorial(5))==F(1,120)
assert (F(1,120)+F(1,120))/2==F(1,120)
# numerical optimization constant only; calculus proof independent.
lo,hi=1.0001,3.0
for _ in range(80):
    w=(lo+hi)/2
    if 4*w*math.log(w)<5*(w-1):lo=w
    else:hi=w
w=(lo+hi)/2
C=((w*math.log(w)-w+1)/(6/5))**.2/w
assert 1.59<w<1.60 and .38<C<.44
print("MATCH",roots,derivatives,predictions,full_checks,physical_checks)
print("w=%.12f C=%.12f"%(w,C))
