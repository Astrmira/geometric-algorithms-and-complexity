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
banks,loads,shared,helpers=0,0,0,0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p=circle(pt);q=circle(qt);r=muls(conj(cmul(p,q)),-1)
  E=add(add(p,q),r);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p,q),2)
  for ee in [F(0),F(1,1000000)]:
    B=[projection(p,q,ee,add(Bs,muls(D,t)),F(0))[0] for t in [F(1),F(8)]]
    for V in B:
       if ee:scaled_shape(V,ee)
    h=F(1,10**8);cosH=circle(h)[0]
    def cluster(x):return {near(x,-h/10),x,near(x,h/9)}
    P=cluster(p)|cluster(q);pcenters=[]
    for j in range(1,5):
      pp=near(p,F(j,2000));pcenters.append(pp);P|=cluster(pp)
      for V in B:
        qq=root(pp,q,ee,V);P|=cluster(qq)
    # Add remote outsiders.
    for z in [circle(F(i,11)) for i in range(-30,31)]+[r,(-F(1),F(0))]:
      if max(dot(z,p),dot(z,q))<circle(F(1,8))[0]:P.add(z)
    # All target and helper clusters geometrically separated; exact guard
    # checks determine which are actually tight.
    L=[load(P,p,q,ee,V,cosH) for V in B]
    assert all((p,q) in X for X in L)
    for X in L:
      assert len({x for x,y in X})==len(X)==len({y for x,y in X})
      loads+=len(X);helpers+=len(X)-1
    assert L[0]&L[1]=={(p,q)}
    shared+=len({x for x,y in L[0]}&{x for x,y in L[1]})-1
    banks+=1
assert helpers>0
# Exact algebraic scales for plateau pair weights and covariance.
scales=0
for k in range(2,20):
  S=F(k*k);H=F(1,k**12);mu=H*S*S;d0=F(1,k**3)
  assert H/(d0*mu)==F(1,k)
  assert S*d0==F(1,k)
  assert (S*d0)**2==F(1,k*k)
  scales+=3

# True shared-endpoint triad near-resonance with same fixed shape.
# Actual full-stock selector tests at p,q and p,r' by exact rational
# affine interval. Check common affine difference algebra and when both
# served, third proximity. This finite control does not replace proof.
tri,cases2,feas,affine=0,0,0,0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p=circle(pt);q=circle(qt);r=muls(conj(cmul(p,q)),-1)
  E=add(add(p,q),r);Bs=(-4*E[0],4*E[1]);D=muls(cmul(p,q),2)
  for h in [F(1,10**5),F(1,10**7)]:
    for t in [F(0),h,F(1,100),F(1)]:
      B=add(Bs,muls(D,t))
      for off in [F(0),h/10,h,10*h,F(1,1000),F(-1,1000),F(1,100)]:
        rr=near(r,off)
        if rr in [p,q]:continue
        pp0=F(0)
        a,Fq=fit(p,q,pp0,F(1),B)
        b,Fr=fit(p,rr,pp0,F(1),B)
        assert Fq==0
        diff=sub(b,a)
        # affine difference vanishes at p and derivative p.
        assert dot(diff[:2],p)+diff[2]==0 and dot(diff[:2],J(p))==0
        assert cross(diff[:2],p)==0
        affine+=3
        def cl(x):return {near(x,-h/12),x,near(x,h/10)}
        P=cl(p)|cl(q)|cl(rr)
        for x in [circle(F(i,13)) for i in range(-28,29)]:
          if min(dot(sub(x,z),sub(x,z)) for z in [p,q,rr])>(100*h)**2:P.add(x)
        l1,u1,_,_=interval(p,q,pp0,B,[z for z in P if z not in [p,q]])
        l2,u2,_,_=interval(p,rr,pp0,B,[z for z in P if z not in [p,rr]])
        if l1<u1 and l2<u2:
          assert dot(sub(rr,r),sub(rr,r)) <= (1000*h)**2
          assert t<=1000*h
          feas+=1
        cases2+=1
  tri+=1
assert feas>0
# Exhaustive order-reversing matchings on finite ordered bipartite sets:
# union components distinct edges are paths; repeated edges isolated.
from itertools import combinations
mpairs,paths,repeats=0,0,0
for n in range(2,6):
 M=[]
 for j in range(n+1):
   for P in combinations(range(n),j):
    for Q in combinations(range(n),j):
      M.append(set(zip(P,reversed(Q))))
 for A in M:
  for B in M:
    rep=A&B;U=A|B
    for p,q in rep:
      assert sum(1 for x,y in U if x==p or y==q)==1
      repeats+=1
    adj={}
    for p,q in U-rep:
      x=(0,p);y=(1,q)
      adj.setdefault(x,set()).add(y);adj.setdefault(y,set()).add(x)
    seen=set()
    for v in adj:
      if v in seen:continue
      stack=[v];seen.add(v);verts=0;edges=0
      while stack:
        x=stack.pop();verts+=1;edges+=len(adj[x]);assert len(adj[x])<=2
        for y in adj[x]:
          if y not in seen:seen.add(y);stack.append(y)
      assert edges//2==verts-1
      paths+=1
    mpairs+=1
# Exact rational staircase boundaries and path exponent identity.
plateau=0
for k in range(2,80):
  al=F(6*k,5*k-1);hi=F(6*(k-1),5*(k-1)-1)
  alpha=(al+hi)/2
  assert (k-1)*(5*alpha-6)<alpha<k*(5*alpha-6)
  for l in [2,3,k]:
    v=l+1
    exponent=3*v-alpha*(3*l+2)-l*(6-5*alpha)
    assert exponent==-(l-1)*(3-2*alpha)
    plateau+=1
print("MATCH",banks,loads,shared,helpers,scales,tri,cases2,feas,affine,mpairs,paths,repeats,plateau)
