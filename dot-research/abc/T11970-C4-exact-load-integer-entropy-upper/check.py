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

# exact subset thinning and uniform dummy padding, including empty subsets.
from math import comb,ceil
def dc(V,W):
    D={v:sum((w for e,w in W.items() if v in e),F(0)) for v in V}
    C={(v,u):sum((w for e,w in W.items() if v in e and u in e),F(0)) for v in V for u in V if u!=v}
    return D,C
trim,pad,pairs=0,0,0
for V,edges in [
    (list(range(5)),{(0,1,2):F(1),(2,3,4):F(1),(0,1,3,4):F(1,2)}),
    (list(range(4)),{(0,1):F(3,2),(1,2,3):F(3,2),(0,2,3):F(1,2)}),
    (list(range(3)),{(0,1):F(1),(1,2):F(1),(0,2):F(1),():F(1,3)})
]:
    D,C=dc(V,edges);assert all(x>=1 for x in D.values());W=sum(edges.values());B={}
    for e,w in edges.items():
      for k in range(len(e)+1):
        for s in combinations(e,k):
          v=w
          for x in e:v*=1/D[x] if x in s else 1-1/D[x]
          B[s]=B.get(s,F(0))+v
    Db,Cb=dc(V,B);assert sum(B.values())==W and all(x==1 for x in Db.values())
    for x,y in C:assert Cb[x,y]==C[x,y]/D[x]/D[y];trim+=1
    R=max(map(len,edges))+2;ND=ceil(R*W-len(V));assert ND>=R
    dum=list(range(len(V),len(V)+ND));P={}
    for s,w in B.items():
      if not w:continue
      for d in combinations(dum,R-len(s)):
        z=tuple(sorted(s+d));P[z]=P.get(z,F(0))+w/comb(ND,R-len(s))
    Dp,Cp=dc(V+dum,P);assert sum(P.values())==W and all(Dp[x]==1 for x in V)
    for x in dum:assert Dp[x]==(R*W-len(V))/ND and 1-F(1,ND)<=Dp[x]<=1;pad+=1
    for x,y in Cp:
      if x in V and y in V:assert Cp[x,y]==Cb[x,y]
      elif x in V or y in V:assert Cp[x,y]<=F(R,ND)
      else:assert Cp[x,y]<=F(R,ND-1)
      pairs+=1
# finite Poisson point insertion exact mass ratio without evaluating exp.
odds=0
for mu in [F(3,2),F(17),F(100,3)]:
    for k in range(1,30):
      from math import factorial
      assert (mu**(k-1)/factorial(k-1))/(mu**k/factorial(k))==k/mu
      odds+=1

# Exact thin-window catalog coverage and packing control.
# All shape coordinates here rational and grid strips closed (a counting
# envelope only, not asserted physically sufficient).
wins,winpts,balls,pckt=0,0,0,0
for A in [3,4,5]:
  H=F(1,A**3);d0=F(1,A**2);ell=F(1,A)
  dnear=2*H
  lines=[(F(i,7),F(j,11)) for i in [-4,-2,0,2,4] for j in [1,4,7]]
  for i,(a,b) in enumerate(lines):
    for c,d in lines[i+1:]:
      if (a-c)**2+(b-d)**2<d0*d0:continue
      P=[]
      for it in range(A**3+1):
        t=it*H
        low=max(a*t+b-H,c*t+d-H,F(0))
        high=min(a*t+b+H,c*t+d+H,F(1))
        if low>high:continue
        for iu in range(ceil(low/H),int(high/H)+1):P.append((t,iu*H))
      if not P:continue
      assert abs(a-c)>=d0/4
      ts=[x[0] for x in P]
      assert max(ts)-min(ts)<=4*H/abs(a-c)
      aa=F(round(a/H))*H;bb=F(round(b/H))*H
      start=int(min(ts)/ell)*ell
      # fixed deterministic catalog window of length 18 ell covers intersection.
      assert all(start<=x[0]<=start+18*ell and abs(x[1]-(aa*x[0]+bb))<=2*H for x in P)
      wins+=1;winpts+=len(P)
      S=[x for j,x in enumerate(P) if (13*j+5*i)%4!=0]
      pack=[]
      for x in S:
        if all(dot(sub(x,y),sub(x,y))>=dnear*dnear for y in pack):pack.append(x)
      assert all(any(dot(sub(x,y),sub(x,y))<dnear*dnear or x==y for y in pack) for x in S)
      for y in pack:
        inside=[x for x in P if dot(sub(x,y),sub(x,y))<=dnear*dnear]
        assert len(inside)<=30*dnear/H
        balls+=1
      # Every chosen m-subset of a d-separated packing is valid.
      mm=min(3,len(pack))
      assert all(all(dot(sub(x,y),sub(x,y))>=dnear*dnear for x,y in combinations(C,2)) for C in combinations(pack,mm))
      pckt+=comb(len(pack),mm)
# Fine-annulus rate z log(1/lambda) converges to fixed rate, z→0.
from math import log
ratechecks=0
for R in [F(1,5),F(3,5),F(6,5)]:
    last=None
    for theta in [1e-2,1e-4,1e-8,1e-16,1e-32]:
        lam=2*theta**5;lo=lam;hi=2.
        for _ in range(100):
            zz=(lo+hi)/2
            if zz*log(zz/lam)-zz+lam<float(R):lo=zz
            else:hi=zz
        z=(lo+hi)/2
        assert z>=lam and abs(z*log(z/lam)-z+lam-float(R))<1e-12
        err=abs(z*log(1/lam)-float(R))
        if last is not None:assert err<last
        last=err;ratechecks+=1
print("MATCH",cases,total,resttotal,trim,pad,pairs,odds,wins,winpts,balls,pckt,ratechecks)
