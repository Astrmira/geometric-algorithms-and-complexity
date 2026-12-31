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
pairs,rank,lim_eq,ell_count,selectors,original_checks,directions=0,0,0,0,0,0,0
bulk=[circle(F(i,9)) for i in range(-99,100)]+[(F(-1),F(0))]
epss=[F(1,10**5),F(1,10**12),F(1,10**50)]
h=F(1,5000)
for pt in [F(-1,25),F(0),F(1,25)]:
  p=circle(pt)
  for qt in [F(2,5),F(5,12),F(3,7)]:
    q=circle(qt)
    pairs+=1
    L,Lp,Lq=limits(p,q);rank+=3
    # Exact circle coefficient kernel matches solver. We test three independent shapes.
    coeff=tuple(fit(p,q,F(0),A,B)[1] for A,B in [
        (F(0),(F(1),F(0))),(F(0),(F(0),F(1))),(F(1),(F(0),F(0)))])
    assert all(coeff[i]*L[j]==coeff[j]*L[i] for i in range(3) for j in range(3))
    assert any(coeff)
    rank+=9
    for A in [F(0),F(1),F(3,2)]:
      for C in [F(3),F(7,2),F(4)]:
        B=B_limit(p,q,A,C)
        a,f=fit(p,q,F(0),A,B)
        assert f==0 and dot((*B,A),L)==0
        S=cmul(p,q)
        for z in bulk:
            factor=dot(sub(z,p),sub(z,p))*dot(sub(z,q),sub(z,q))
            rhs=factor*(C+2*A*cmul(z,S)[0])
            assert evaluate(z,F(0),A,B,a)[0]==rhs
            lim_eq+=1
    B0=B_limit(p,q,F(1),F(7,2))
    # Discard only inputs within small chord neighborhoods of either selected site,
    # which will be replaced by explicitly placed true guards.
    far=[z for z in bulk if dot(sub(z,p),sub(z,p))>(4*h)**2 and dot(sub(z,q),sub(z,q))>(4*h)**2]
    for e in epss:
        B,a=projection(p,q,e,B0,F(0))
        scaled_shape(B,e)
        assert evaluate(p,e,F(1),B,a)==(0,0)
        assert evaluate(q,e,F(1),B,a)==(0,0)
        std=far+[near(v,t) for v in [p,q] for t in [F(-1,10**9),-h,h,F(1,10**9)]]
        for z in std:
            val=evaluate(z,e,F(1),B,a)[0]
            assert val>0 and original(z,e,B,a)==e*val
            original_checks+=1
        ell_count+=1
        # Four actual one-sided marked variants.
        for mark in [0,1]:
          for side in [-1,1]:
            target=-side*h/F(10**4)
            B,a0=projection(p,q,e,B0,target)
            scaled_shape(B,e)
            if mark==0:
                a,fp=fit(q,p,e,F(1),B)
                assert fp*side<0 and evaluate(q,e,F(1),B,a)==(0,0)
            else:
                a=a0
                assert evaluate(p,e,F(1),B,a)==(0,0)
                assert evaluate(q,e,F(1),B,a)[1]*side<0
            assert not evaluate(p,e,F(1),B,a)[0] and not evaluate(q,e,F(1),B,a)[0]
            directions+=1
            tiny=F(1,10**9)
            actual=list(far)
            for i,v in enumerate([p,q]):
                if i==mark:
                    actual.extend([near(v,side*h),near(v,-side*tiny)])
                else:
                    actual.extend([near(v,-tiny),near(v,tiny)])
            margins=[]
            for z in actual:
                val=evaluate(z,e,F(1),B,a)[0]
                assert val>0 and original(z,e,B,a)==e*val
                margins.append(e*val)
                original_checks+=1
            shift=min(margins)/2
            assert original(p,e,B,a)-shift<0 and original(q,e,B,a)-shift<0
            assert all(x-shift>0 for x in margins)
            selectors+=1
print("MATCH",pairs,rank,lim_eq,ell_count,selectors,original_checks,directions)
