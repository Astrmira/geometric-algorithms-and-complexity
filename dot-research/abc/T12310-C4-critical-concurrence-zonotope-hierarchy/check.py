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

# Exact affine shape rows and physical strip feasibility polygon.
def line(p,q,e):
    _,f0=fit(p,q,e,F(1),(F(0),F(0)))
    _,f1=fit(p,q,e,F(0),(F(1),F(0)))
    _,f2=fit(p,q,e,F(0),(F(0),F(1)))
    return (f1,f2),-f0

def band(p,q,e,B,marks):
    a,_=fit(p,q,e,F(1),B)
    kap=second_eval(p,e,F(1),B,a)/2
    kq=second_eval(q,e,F(1),B,a)/2
    xp,xp1,*_=x_data(p,e);xq,xq1,*_=x_data(q,e)
    ln=J(sub(xq,xp));R=-dot(ln,xq1)/dot(ln,xp1)
    assert kap>0 and kq>0 and R>0
    ap,bp,aq,bq=marks
    return -kq*bq-R*kap*bp,kq*aq+R*kap*ap,2*kq

def clip(P,c,b):
    # retain c.z+b >= 0
    out=[]
    for x,y in zip(P,P[1:]+P[:1]):
        fx,fy=dot(c,x)+b,dot(c,y)+b
        if fx>=0:out.append(x)
        if (fx<0<fy) or (fy<0<fx):
            out.append(add(x,muls(sub(y,x),fx/(fx-fy))))
    return out

def actual_feasible(pq,e,B,H,stock):
    # Each actual outsider imposes affine lower or upper on chord parameter.
    # Compare every lower-upper, then exact convex clipping in z=(B'-B)/H.
    K=F(10000)
    P=[(-K,-K),(K,-K),(K,K),(-K,K)]
    comparisons=0
    for p,q in pq:
        xp,*_=x_data(p,e);xq,*_=x_data(q,e)
        ln=J(sub(xq,xp))
        a,_=fit(p,q,e,F(1),B)
        au,_=fit(p,q,e,F(0),(H,F(0)))
        av,_=fit(p,q,e,F(0),(F(0),H))
        los=[];his=[]
        for x in stock:
            if x in [p,q]:continue
            z,*_=x_data(x,e)
            ell=dot(ln,sub(z,xp))
            assert ell
            b=-evaluate(x,e,F(1),B,a)[0]/ell
            c=(-evaluate(x,e,F(0),(H,F(0)),au)[0]/ell,
               -evaluate(x,e,F(0),(F(0),H),av)[0]/ell)
            (los if ell>0 else his).append((c,b))
        assert los and his
        for u,ub in his:
          for l,lb in los:
            c=sub(u,l);b=ub-lb
            P=clip(P,c,b);comparisons+=1
            if len(P)<3:return False,comparisons
        if not P:return False,comparisons
    area=sum(cross(x,y) for x,y in zip(P,P[1:]+P[:1]))
    if area<=0:return False,comparisons
    z=tuple(sum(p[i] for p in P)/len(P) for i in range(2))
    BB=add(B,muls(z,H))
    if e:scaled_shape(BB,e)
    for p,q in pq:
      lo,hi,_,_=interval(p,q,e,BB,[x for x in stock if x not in [p,q]])
      assert lo<hi
    return True,comparisons

cases=inside=outside=comps=corners=0
for pt,qt in [(F(0),F(2,5)),(F(-1,7),F(7,13)),(F(1,4),F(-3,5))]:
  p0=circle(pt);q0=circle(qt);rr=muls(conj(cmul(p0,q0)),-1)
  E=add(add(p0,q0),rr);Bs=(-4*E[0],4*E[1]);DD=muls(cmul(p0,q0),2)
  for e in [F(0),F(1,1000000)]:
    B0=projection(p0,q0,e,add(Bs,muls(DD,3)),F(0))[0]
    off=F(1,500)
    ps=[near(p0,-off),p0,near(p0,off)]
    qs=[root(ps[i],q0,e,B0) for i in [0,1]]
    rows=[line(ps[i],qs[i],e) for i in [0,1]]
    AA=[r[0] for r in rows]
    B12=solve(AA,[r[1] for r in rows])
    if e:scaled_shape(B12,e)
    qs.append(root(ps[2],q0,e,B12))
    A3=line(ps[2],qs[2],e)[0]
    lam=solve(list(zip(*AA)),A3)
    assert tuple(sum(lam[j]*AA[j][i] for j in range(2)) for i in range(2))==A3
    # Marks not symmetric, all in positive sum<=1.
    marks=[(F(1,8),F(1,7),F(1,6),F(1,5)),(F(1,9),F(1,4),F(1,8),F(1,7)),(F(1,5),F(1,6),F(1,7),F(1,8))]
    bands=[band(p,q,e,B12,m) for p,q,m in zip(ps,qs,marks)]
    W=[u-l for l,u,_ in bands]
    vals=[]
    for x in bands[0][:2]:
      for y in bands[1][:2]:
        z=solve(AA,[x,y]);vals.append(dot(A3,z));corners+=1
    mn,mx=min(vals),max(vals)
    assert mx-mn==sum(abs(lam[i])*W[i] for i in range(2))
    l,u,sq=bands[2]
    low,high=(l-mx)/sq,(u-mn)/sq
    assert high-low==(W[2]+abs(lam[0])*W[0]+abs(lam[1])*W[1])/sq
    H=F(1,10**7)
    for delta,inclusion in [(F(-1,4),False),(F(1,4),True),(F(1,2),True),(F(3,4),True),(F(5,4),False)]:
      zz0=low+delta*(high-low)
      zz=F(round(zz0*10**6),10**6)
      assert abs(zz-zz0)<(high-low)/100
      qq=qs[:2]+[near(qs[2],H*zz/2)]
      P=set()
      for p,q,m in zip(ps,qq,marks):
        ap,bp,aq,bq=m
        P|={p,near(p,-H*ap/2),near(p,H*bp/2),q,near(q,-H*aq/2),near(q,H*bq/2)}
      assert len(P)==18
      for x in [circle(F(i,4)) for i in range(-4,5)]+[rr]:
        if min(dot(sub(x,z),sub(x,z)) for z in ps+qq)>(100*H)**2:P.add(x)
      got,c=actual_feasible(list(zip(ps,qq)),e,B12,H,sorted(P))
      assert got==inclusion,(pt,qt,e,delta,got)
      comps+=c
      if inclusion:inside+=1
      else:outside+=1
    cases+=1
# Independent zonotope area and determinant alternatives.
from itertools import product
from math import prod
def convex_hull(S):
    S=sorted(set(S))
    def half(seq):
        out=[]
        for p in seq:
            while len(out)>=2 and cross(sub(out[-1],out[-2]),sub(p,out[-1]))<=0:out.pop()
            out.append(p)
        return out
    return half(S)[:-1]+half(S[::-1])[:-1]
def determinant(M):
    M=[list(map(F,row)) for row in M];ans=F(1)
    for j in range(len(M)):
        piv=next((i for i in range(j,len(M)) if M[i][j]),None)
        if piv is None:return F(0)
        if piv!=j:M[piv],M[j]=M[j],M[piv];ans=-ans
        t=M[j][j];ans*=t
        for i in range(j+1,len(M)):
            f=M[i][j]/t
            M[i]=[a-f*b for a,b in zip(M[i],M[j])]
    return ans
vols=areas=scales=0
for d in range(1,10):
  for seed in range(1,20):
    V=[((i*17+seed*13)%11-5,(i*23+seed*7)%13-6) for i in range(d)]
    w=[(i*seed*17+7)%9+1 for i in range(d+2)]
    G=[tuple(w[0]*v[0] for v in V),tuple(w[1]*v[1] for v in V)]+[tuple(w[i+2] if j==i else 0 for j in range(d)) for i in range(d)]
    a=sum(abs(determinant(list(zip(*[G[i] for i in t])))) for t in combinations(range(d+2),d))
    b=prod(w[2:])+sum((w[0]*abs(V[i][0])+w[1]*abs(V[i][1]))*prod(w[j+2] for j in range(d) if j!=i) for i in range(d))
    b+=w[0]*w[1]*sum(abs(V[i][0]*V[j][1]-V[i][1]*V[j][0])*prod(w[l+2] for l in range(d) if l not in [i,j]) for i,j in combinations(range(d),2))
    assert a==b
    vols+=1
    if d==2:
      hh=convex_hull([tuple(sum(bits[k]*G[k][i] for k in range(d+2)) for i in range(d)) for bits in product([0,1],repeat=d+2)])
      assert sum(cross(x,y) for x,y in zip(hh,hh[1:]+hh[:1]))==2*a
      areas+=1
for r in range(3,16):
    # Choose exact rational H=n^(-6(r-1)/(5r-6)) times constant=1.
    for number in [2,3,5]:
      n=F(number**(5*r-6));H=F(1,number**(6*(r-1)));D=n**6*H**4;mu=D*H;S=n**3*H**2;L=mu**(r-1)/H
      assert L==1 and n**(6*r)*H**(5*r-2)==D*L
      for t in range(1,r):
        overlap=S**(4*r-2*t)*H**(2*(r-2)-max(t-2,0))
        target=D*L*L if t==1 else L*L*mu**(-(t-2))
        assert overlap==target
        if t>=2:assert overlap/(D*L*L)==H/mu**(t-1)
        scales+=1
print("MATCH",cases,corners,inside,outside,comps,vols,areas,scales)
