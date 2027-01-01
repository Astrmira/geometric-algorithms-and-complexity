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




# Actual finite-outside interval of transverse physical shape, exact
# elimination of affine chord variable. Controls expectation coarea width.
bands,ineqs,vols=0,0,0
def exact_u_interval(p,q,e,B,N,P):
    a,res=fit(p,q,e,F(1),B);assert res==0
    aa,su=fit(p,q,e,F(0),N);assert su
    xp,*_=x_data(p,e);xq,*_=x_data(q,e)
    ell=J(sub(xq,xp));lo=[];hi=[]
    for z in P:
      x,*_=x_data(z,e);l=dot(ell,sub(x,xp));assert l
      U=evaluate(z,e,F(1),B,a)[0];Jv=evaluate(z,e,F(0),N,aa)[0]
      (lo if l>0 else hi).append((-U/l,-Jv/l))
    low=[];high=[]
    for b,m in lo:
      for c,k in hi:
        A=m-k;rhs=c-b
        if A>0:high.append(rhs/A)
        elif A<0:low.append(rhs/A)
        else:assert rhs>0
    assert low and high
    return max(low),min(high),len(lo)*len(hi)
for pt in [F(0),F(1,5),F(-1,7)]:
    p=circle(pt)
    for ch in [F(1,5),F(1,100),F(1,1000)]:
      q=near(p,ch);r=muls(conj(cmul(p,q)),-1)
      S=cmul(p,q);N=(S[1],-S[0]);E=add(add(p,q),r)
      B0=add((-4*E[0],4*E[1]),muls(S,10))
      for ee in [F(0),F(1,10000000)]:
        B,a=projection(p,q,ee,B0,F(0))
        if ee:scaled_shape(B,ee)
        su=fit(p,q,ee,F(0),N)[1]
        xp,xpp,*_=x_data(p,ee);xq,xqp,*_=x_data(q,ee)
        en=J(sub(xq,xp));R=-dot(en,xqp)/dot(en,xpp)
        kp=second_eval(p,ee,F(1),B,a)/2;kq=second_eval(q,ee,F(1),B,a)/2
        assert kp>0 and kq>0 and R>0
        for hh in [F(1,10**7),F(1,10**9)]:
          for mv in [(1,1,1,1),(1,2,3,4),(4,3,2,1)]:
            aa,bb,cc,dd=[F(i,sum(mv)) for i in mv]
            G=[near(p,-hh*aa),near(p,hh*bb),near(q,-hh*cc),near(q,hh*dd)]
            remote=[z for z in [circle(F(i,9)) for i in range(-20,21)]+[r] if min(dot(sub(z,p),sub(z,p)),dot(sub(z,q),sub(z,q)))>(100*hh)**2]
            P=list(set(G+remote))
            lo,hi,num=exact_u_interval(p,q,ee,B,N,P)
            assert lo<hi
            omega=(kq*(cc+dd)+R*kp*(aa+bb))/abs(su)
            # angular H≈2hh; exact projection width tends H omega
            assert abs((hi-lo)/(2*hh*omega)-1)<F(1,100)
            # Width times reciprocal cancels to H, no f involved.
            assert abs((hi-lo)/omega-2*hh)<F(1,50)*hh
            bands+=1;ineqs+=num;vols+=2
# Deterministic lattice-offset averaging for discontinuous step density on
# a rational refined grid: exact finite Fubini identity.
offsets=0
for Q in [3,5,7]:
 for R in [4,5,8]:
  def g(x,y):
    i=int(x*Q*R);j=int(y*Q*R)
    return F((i*17+j*13)%11,7)
  fine=sum((g(F(i,Q*R),F(j,Q*R)) for i in range(Q*R) for j in range(Q*R)),F(0))/(Q*R)**2
  vals=[]
  for i0 in range(R):
   for j0 in range(R):
    vals.append(sum((g(F(i*R+i0,Q*R),F(j*R+j0,Q*R)) for i in range(Q) for j in range(Q)),F(0))/Q**2)
  assert sum(vals,F(0))/len(vals)==fine and min(vals)<=fine
  offsets+=len(vals)
# exact dyadic cumulative mark-volume geometric cancellation
series=0
r=F(1,16)
for J in range(1,50):
    assert (1-r)*sum((r**j for j in range(J)),F(0))==1-r**J
    assert (1-r)*sum((j*r**j for j in range(J)),F(0)) <= r/(1-r)
    series+=2
print("MATCH",bands,ineqs,vols,offsets,series)
