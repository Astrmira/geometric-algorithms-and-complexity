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



# True short-chord contact curvature and raw residual cancellation.
roots,curvs,widths,physical=0,0,0,0
for pt in [F(0),F(1,5),F(-1,7),F(2,3)]:
 p=circle(pt)
 for h in [F(1,10),F(1,10**2),F(1,10**4),F(1,10**6),F(1,10**8)]:
  q=near(p,h);r=muls(conj(cmul(p,q)),-1);assert len({p,q,r})==3
  E=add(add(p,q),r);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p,q),2)
  S=cmul(p,q);N=(S[1],-S[0]);d2=dot(sub(p,q),sub(p,q))
  for ee in [F(0),F(1,10**7)]:
   # Project near tangent robust positive kernel increment to exact double line.
   B,a=projection(p,q,ee,add(Bs,muls(D,5)),F(0))
   if ee:scaled_shape(B,ee)
   _,Su=fit(p,q,ee,F(0),N)
   xp,xpp,*_=x_data(p,ee);xq,xqp,*_=x_data(q,ee)
   elln=J(sub(xq,xp));R=-dot(elln,xqp)/dot(elln,xpp)
   kp=second_eval(p,ee,F(1),B,a)/2;kq=second_eval(q,ee,F(1),B,a)/2
   assert F(1,10)<kp/d2<100 and F(1,10)<kq/d2<100
   assert F(1,100)<abs(Su)/d2<100
   assert F(1,5)<R<5
   curvs+=6
   for m in [(1,1,1,1),(1,2,3,4),(1,0,0,0),(0,0,0,1)]:
      aa,bb,cc,dd=[F(z,sum(m)) for z in m]
      Ou=(kq*(cc+dd)+R*kp*(aa+bb))/abs(Su)
      Oq=(kq*(cc+dd)+R*kp*(aa+bb))/(2*kq)
      assert Ou>F(1,1000) and Ou<1000
      assert Oq==Ou*abs(Su)/(2*kq)
      assert F(1,1000)<abs(Su)/(2*kq)<1000
      widths+=3
   # Sample strong positive restriction at actual outsider angles.
   for z in [circle(F(i,13)) for i in range(-25,26)]:
      if z in [p,q]:continue
      assert evaluate(z,ee,F(1),B,a)[0]>0
      if ee:assert original(z,ee,B,a)==ee*evaluate(z,ee,F(1),B,a)[0]
      physical+=1
   roots+=1
# Exact dyadic layer-cake log-scale accounting on analytic high-order
# toy rank fields; this is a finite combinatorial control, not a proof
# of the analytic sublevel statement (proved separately).
from math import log
layers,areas=0,0
for power in [1,2,3]:
  Q=[(F(0),F(0),F(1))]
  accepted=F(0);depthsum=F(0);tailcum=F(0)
  for j in range(10):
    nextQ=[]
    before=sum((s*s for x,y,s in Q),F(0))
    tailcum+=before
    for x,y,s in Q:
       p=x+s/2;q=y+s/2
       # two analytic rank zero lines, plus ordinary diagonal/seams.
       rank=abs((p-q)**power*(p+q-1))
       if (min(p,1-p,q,1-q,abs(p-q))>2*s and rank>=s):
          accepted+=s*s;depthsum+=(j+1)*s*s
       else:
          for dx in [F(0),s/2]:
            for dy in [F(0),s/2]:nextQ.append((x+dx,y+dy,s/2))
    Q=nextQ
    remain=sum((s*s for x,y,s in Q),F(0))
    assert accepted+remain==1 and depthsum+(j+1)*remain==tailcum
    layers+=2;areas+=len(Q)
print("MATCH",roots,curvs,widths,physical,layers,areas)
