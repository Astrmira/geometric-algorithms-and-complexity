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

contacts,feasible,far_checks,bound_checks,incidences=0,0,0,0,0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
    p=circle(pt);q=circle(qt);r=muls(conj(cmul(p,q)),-1)
    assert len({p,q,r})==3
    E=add(add(p,q),r);Bs=(-4*E[0],4*E[1])
    aa,f=fit(p,q,F(0),F(1),Bs);assert f==0
    S=cmul(p,q);D=muls(S,2);N=(S[1],-S[0])
    # pair chord-affine free component.
    elln=J(sub(q,p))
    for z in [circle(F(i,13)) for i in range(-30,31)]+[p,q,r]:
        f6=dot(sub(z,p),sub(z,p))*dot(sub(z,q),sub(z,q))*dot(sub(z,r),sub(z,r))
        assert evaluate(z,F(0),F(1),Bs,aa)[0]==f6
    for H in [F(1,10**3),F(1,10**5),F(1,10**7)]:
        near=lambda z,t:cmul(z,circle(t))
        base=[circle(F(i,23)) for i in range(-70,71)]+[(F(-1),F(0))]
        P=[z for z in base if dot(sub(z,p),sub(z,p))>(2*H)**2 and dot(sub(z,q),sub(z,q))>(2*H)**2]
        P.extend([near(p,-H/5),near(p,H/5),near(q,-H/5),near(q,H/5),near(r,H/7)])
        P=list(set(P));assert p not in P and q not in P
        contacts+=1
        for t in [-2*H,-H/5,F(0),H/5,H,F(1),1/H]:
          R=1+abs(t)
          for v in [-H*R/200,H*R/200,F(0),-H*R/5,H*R/5]:
            B=add(add(Bs,muls(D,t)),muls(N,v))
            a,f=fit(p,q,F(0),F(1),B)
            lo=[];hi=[]
            for z in P:
                u=evaluate(z,F(0),F(1),B,a)[0]
                ell=dot(elln,sub(z,p))
                assert ell
                (lo if ell>0 else hi).append(-u/ell)
            if not lo or not hi or max(lo)>=min(hi):continue
            tau=(max(lo)+min(hi))/2
            assert max(F(0),-t)<=100*H
            assert abs(v)+abs(tau)<=200*H*(1+abs(t))
            bound_checks+=2
            def U(z):return evaluate(z,F(0),F(1),B,a)[0]+tau*dot(elln,sub(z,p))
            assert U(p)==U(q)==0 and all(U(z)>0 for z in P)
            feasible+=1
            for x in base:
                if min(dot(sub(x,z),sub(x,z)) for z in [p,q,r])<10000*H:continue
                assert U(x)>0
                far_checks+=1
# Direct rare-bank cubic strong triple isometry exact count:
# r=−conj(pq), hence q→r reflection isometric. A finite set of active
# endpoints, all affected pairs near insertion location bounded by
# active count times its maximal local interval occupancy.
for n in [32,64,128]:
    A=[circle(F(i,11)) for i in range(-n,n+1,2)]
    w2=F(1,2000)
    occ=max(sum(dot(sub(a,b),sub(a,b))<=4*w2 for b in A) for a in A)
    for x in A[::max(1,n//8)]:
        count=0
        for p in A:
            nearp=dot(sub(p,x),sub(p,x))<=w2
            for q in A:
                if p==q:continue
                r=muls(conj(cmul(p,q)),-1)
                if nearp or dot(sub(q,x),sub(q,x))<=w2 or dot(sub(r,x),sub(r,x))<=w2:
                    count+=1
        assert count<=3*len(A)*occ
        incidences+=count
print("MATCH",contacts,feasible,far_checks,bound_checks,incidences)
