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

# Physical three-color triple sharing: exact intersection of first two
# compatibility lines, rational third-root approximation, all real guards.
trip,serv,nearInt=0,0,0
def line(p,q,e):
    _,f0=fit(p,q,e,F(1),(F(0),F(0)))
    _,f1=fit(p,q,e,F(0),(F(1),F(0)))
    _,f2=fit(p,q,e,F(0),(F(0),F(1)))
    return (f1,f2),-f0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p0=circle(pt);q0=circle(qt);rr=muls(conj(cmul(p0,q0)),-1)
  E=add(add(p0,q0),rr);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p0,q0),2)
  for ee in [F(0),F(1,1000000)]:
    B0=projection(p0,q0,ee,add(Bs,muls(D,3)),F(0))[0]
    for off in [F(1,1000),F(1,500)]:
      ps=[near(p0,-off),p0,near(p0,off)]
      qs=[root(ps[i],q0,ee,B0) for i in [0,1]]
      lines=[line(ps[i],qs[i],ee) for i in [0,1]]
      B12=solve([lines[0][0],lines[1][0]], [lines[0][1],lines[1][1]])
      if ee:scaled_shape(B12,ee)
      qs.append(root(ps[2],q0,ee,B12));lines.append(line(ps[2],qs[2],ee))
      assert len(set(ps+qs))==6
      hh=F(1,10**7)
      P=set()
      for x in ps+qs:P|={near(x,-hh/10),x,near(x,hh/9)}
      assert len(P)==18
      for x in [circle(F(i,13)) for i in range(-25,26)]+[rr]:
        if min(dot(sub(x,z),sub(x,z)) for z in ps+qs)>(100*hh)**2:P.add(x)
      for p,q in zip(ps,qs):
        lo,hi,_,_=interval(p,q,ee,B12,[x for x in P if x not in [p,q]])
        assert lo<hi
        serv+=1
      for i,j in [(0,2),(1,2)]:
        Bij=solve([lines[i][0],lines[j][0]],[lines[i][1],lines[j][1]])
        assert dot(sub(Bij,B12),sub(Bij,B12))<(100*hh)**2
        nearInt+=1
      trip+=1
# Product-order chains on small planar grids: exact max visited boxes.
chains=0
for K in [2,3,4]:
  P=[(i,j) for i in range(K) for j in range(K)]
  mx=0
  for mask in range(1<<(K*K)):
    S=[P[i] for i in range(K*K) if mask>>i&1]
    if all((p[0]-q[0])*(p[1]-q[1])>=0 for p,q in combinations(S,2)):
      S=sorted(S);assert all(S[i][1]<=S[i+1][1] for i in range(len(S)-1))
      assert len(S)<=2*K-1
      mx=max(mx,len(S));chains+=1
  assert mx==2*K-1
# Deterministic exact credit formula when all residual pairs feasible.
from functools import lru_cache
credit=0
for n in range(3,9):
    singles=[1<<i for i in range(n)]
    pairs=[(1<<i)|(1<<j) for i,j in combinations(range(n),2)]
    ts=[sum(1<<i for i in t) for t in combinations(range(n),3)]
    for sample in range(25):
      tri=[t for j,t in enumerate(ts) if (j*13+sample*17+j*sample)%17 < sample%17]
      @lru_cache(None)
      def pack(mask):
        return max([0]+[1+pack(mask^t) for t in tri if t&mask==t])
      @lru_cache(None)
      def cover(mask):
        if not mask:return 0
        u=mask&-mask
        return 1+min(cover(mask&~t) for t in singles+pairs+tri if t&u)
      allmask=(1<<n)-1;v=pack(allmask)
      assert cover(allmask)==(n-v+1)//2
      credit+=1
# Critical triple and overlap volume scales.
vol=0
for k in range(2,30):
  n=F(k**3);H=F(1,k**4);D=n**6*H**4;mu=n**6*H**5;lam=mu**2/H
  assert n**18*H**13==D*lam
  assert n**30*H**22==D*lam*lam
  assert n**24*H**18==lam*lam
  vol+=3
print("MATCH",trip,serv,nearInt,chains,credit,vol)
