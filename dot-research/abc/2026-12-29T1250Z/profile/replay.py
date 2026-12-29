
from fractions import Fraction as F
import random,json
def trim(p):
    p=list(p)
    while len(p)>1 and p[-1]==0:p.pop()
    return p
def add(p,q):
    n=max(len(p),len(q));return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(n)])
def mul(p,q):
    r=[F(0)]*(len(p)+len(q)-1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):r[i+j]+=a*b
    return trim(r)
def sc(p,a):return trim([x*a for x in p])
def sub(p,q):return add(p,sc(q,-1))
def roots(*a):
    p=[F(1)]
    for x in a:p=mul(p,[-x,F(1)])
    return p
def ev(p,x):
    s=F(0)
    for a in reversed(p):s=s*x+a
    return s
def der(p):return trim([F(0)] if len(p)==1 else [a*i for i,a in enumerate(p) if i])
def rem(p,q):
    r=list(p)
    while len(r)>=len(q) and any(r):
        h=r[-1]/q[-1];d=len(r)-len(q)
        for j in range(len(q)):r[j+d]-=h*q[j]
        r=trim(r)
    return r
def sturm(p):
    assert any(p)
    S=[p]
    q=der(p)
    if not any(q):return S
    S.append(q)
    while True:
        r=sc(rem(S[-2],S[-1]),-1)
        if not any(r):break
        S.append(r)
    return S
def sg(x):return 1 if x>0 else -1 if x<0 else 0
def side(p,x,d):
    if x is None:return sg(p[-1])*(-1 if d<0 and (len(p)-1)%2 else 1)
    k=0
    while ev(p,x)==0:p=der(p);k+=1;assert any(p)
    return sg(ev(p,x))*(-1 if d<0 and k%2 else 1)
def var(S,x,d):
    z=[side(p,x,d) for p in S];return sum(a!=b for a,b in zip(z,z[1:]))

def reversed_poly(p):
    return [a*(-1)**i for i,a in enumerate(p)]
def middle(Q,P,a,e,c,d):
    J=roots(e,c,d);lam=ev(sub(P,Q),a)/ev(J,a)
    if lam<=0:return None
    return sub(P,sc(J,lam))
def rev_middle(Q,P,a,e,c,d):
    # Original window labels described in decreasing time.
    R=middle(reversed_poly(Q),reversed_poly(P),-a,-e,-c,-d)
    return None if R is None else reversed_poly(R)
def check(w,t,p):
    try:
      for i in range(1,len(w)):
        a,b=w[i-1],w[i];x=t[i]
        assert ev(p[a],x)==ev(p[b],x)
        assert ev(der(sub(p[b],p[a])),x)>0
        for c in p:
            if c!=a and c!=b:assert ev(p[a],x)>ev(p[c],x)
      for i,a in enumerate(w):
        l,r=t[i],t[i+1]
        x=r-1 if l is None else l+1 if r is None else (l+r)/2
        for b in p:
            if b==a:continue
            d=sub(p[a],p[b]);assert ev(d,x)>0
            S=sturm(d);assert var(S,l,1 if l is not None else -1)==var(S,r,-1 if r is not None else 1)
      return True
    except AssertionError:return False
def W4(t):
    A=[F(0)];h=t[6];rho3=(t[10]+t[11])/2
    for j in range(2,50):
        e=t[2]+(t[3]-t[2])/2**j;c=t[10]-(t[10]-t[9])/2**j
        rho1=e-(e-t[1])/2**(2*j)
        D=roots(rho1,h,rho3)
        a,d=t[1],t[11]
        k=ev(D,e)*(d-a)*(d-c)/(ev(D,d)*(e-a)*(e-c))
        b=(e-k*d)/(1-k)
        if not e<b<h:continue
        PP=roots(a,b,c);B=sc(PP,ev(D,d)/ev(PP,d))
        C=middle(B,D,t[2],t[3],t[4],t[5])
        E=rev_middle(B,A,t[10],t[9],t[8],t[7])
        if C is None or E is None:continue
        p=dict(A=A,B=B,C=C,D=D,E=E)
        if check("ABCDCDAEAEBD",t,p):return p,j
    raise AssertionError(t)
def W2(t):
    A=[F(0)];h=t[6]
    # Choose a first, uniformly for all q<t10.
    a=t[1]+(t[2]-t[1])/4
    while (a-t[1])*(h-t[1])*(t[10]-t[1]) >= (t[2]-t[1])*(t[4]-t[1])*(t[5]-t[1])/4:
        a=(a+t[1])/2
    for j in range(2,50):
      q=t[10]-(t[10]-t[9])/2**j;u=(h+q)/2
      V=roots(t[3],u,t[11]);b=h-(h-t[3])/2**(2*j)
      C0=roots(a,b,q);gamma=-ev(V,h)/ev(C0,h)
      assert gamma>0
      C=sc(C0,gamma);D=add(C,V)
      M=ev(D,t[1])/ev(V,t[2])*(t[4]-t[2])*(t[5]-t[2])/((t[4]-t[1])*(t[5]-t[1]))
      if M<=1:continue
      r=(M*t[2]-t[1])/(M-1)
      if not t[2]<r<t[3]:continue
      J=roots(r,t[4],t[5]);lam=ev(V,t[2])/ev(J,t[2])
      if not 1<lam<1+gamma:continue
      B=sub(D,sc(J,lam))
      E=rev_middle(C,A,t[10],t[9],t[8],t[7])
      if E is None:continue
      p=dict(A=A,B=B,C=C,D=D,E=E)
      if check("ABCDBDAEAECD",t,p):return p,j
    raise AssertionError(t)
def canon(w):
    m={}
    for c in w:
        if c not in m:m[c]='ABCDE'[len(m)]
    return ''.join(m[c] for c in w),m
rng=random.Random(8840211)
stat=dict(banks=0,switches=0,sturm=0,tails=0,max_refinement=0)
for k in range(100):
    t=[None,F(rng.randint(-100,100))]
    for i in range(10):
        t.append(t[-1]+(1 if k==0 else rng.choice([F(1,31),F(1,5),F(1),F(3),F(50),F(1000)])))
    t.append(None)
    for w,build in [('ABCDBDAEAECD',W2),('ABCDCDAEAEBD',W4)]:
        p,j=build(t);assert check(w,t,p)
        stat['max_refinement']=max(stat['max_refinement'],j)
        stat['banks']+=1;stat['switches']+=11;stat['sturm']+=48;stat['tails']+=8
        if build==W2:
            z,m=canon(w[::-1]);assert z=='ABCDCDAEABED'
            pp={m[c]:reversed_poly(poly) for c,poly in p.items()}
            tt=[None]+[-x for x in t[1:-1][::-1]]+[None]
            assert check(z,tt,pp)
            stat['banks']+=1;stat['switches']+=11;stat['sturm']+=48;stat['tails']+=8
print(json.dumps(stat,indent=2))
