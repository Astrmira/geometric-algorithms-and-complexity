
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
def pocket(Q,P,a,b,c,d):
    f=sub(P,Q);A=roots(a,b)
    rc=ev(f,c)/ev(A,c);rd=ev(f,d)/ev(A,d);s=(rd-rc)/(d-c);L=[rc-s*c,s]
    return add(Q,mul(A,L))
def build(w,t):
    A=[F(0)]
    if w=="ABACACBDBDCD":
        P=roots(t[1],t[2]);C=roots(t[3],t[4],t[5]);J=roots(t[7],t[8],t[9])
        r6=ev(C,t[6])/ev(P,t[6]);r10=ev(C,t[10])/ev(P,t[10]);r11=ev(C,t[11])/ev(P,t[11])
        s10=ev(J,t[10])/ev(P,t[10]);s11=ev(J,t[11])/ev(P,t[11])
        d10=t[10]-t[6];d11=t[11]-t[6];den=d10*s11-d11*s10
        lam=(d10*(r11-r6)-d11*(r10-r6))/den
        m=((r10-r6)*s11-(r11-r6)*s10)/den
        assert den>0 and lam>0
        assert m>(ev(der(C),t[6])*ev(P,t[6])-ev(C,t[6])*ev(der(P),t[6]))/ev(P,t[6])**2
        assert m>(ev(C,t[7])/ev(P,t[7])-r6)/(t[7]-t[6])
        B=mul(P,[r6-m*t[6],m]);D=add(B,sc(J,lam))
    else:
        D=roots(t[5],t[6],t[7])
        if w=="ABACADADBDCD":B=pocket(A,D,t[1],t[2],t[8],t[9]);C=pocket(A,D,t[3],t[4],t[10],t[11])
        elif w=="ABACADADCDBD":B=pocket(A,D,t[1],t[2],t[10],t[11]);C=pocket(A,D,t[3],t[4],t[8],t[9])
        elif w=="ABACADADCBCD":C=pocket(A,D,t[3],t[4],t[8],t[11]);B=pocket(A,C,t[1],t[2],t[9],t[10])
        elif w=="ABCBADADBDCD":B=pocket(A,D,t[1],t[4],t[8],t[9]);C=pocket(B,D,t[2],t[3],t[10],t[11])
        else:raise ValueError(w)
    return dict(A=A,B=B,C=C,D=D)
checks=0;switches=0;tail=0;maps=0;sturmCounts=0
words=["ABACACBDBDCD","ABACADADBDCD","ABACADADCBCD","ABACADADCDBD","ABCBADADBDCD"]
rng=random.Random(29423)
schedules=[]
for j in range(100):
    if j==0:g=[1]*10
    elif j==1:g=[1,1,1,1,1,95,1,1,1,1]
    else:g=[rng.choice([F(1,101),F(1,7),F(1),F(2),F(7),F(100),F(10**4)])for _ in range(10)]
    z=[F(rng.randint(-10,10))]
    for d in g:z.append(z[-1]+d)
    schedules.append([None]+z+[None])
for w in words:
 for t in schedules:
    p=build(w,t)
    for i in range(1,12):
        a,b=w[i-1],w[i];x=t[i]
        assert ev(p[a],x)==ev(p[b],x)
        assert ev(der(sub(p[b],p[a])),x)>0,(w,i,"switch derivative")
        for c in p:
            if c!=a and c!=b: assert ev(p[a],x)>ev(p[c],x),(w,i,"strict switch")
        switches+=1
    for i,a in enumerate(w):
        l,r=t[i],t[i+1]
        v=r-1 if l is None else l+1 if r is None else (l+r)/2
        for b in p:
            if b==a:continue
            d=sub(p[a],p[b]);assert ev(d,v)>0,(w,i,b)
            S=sturm(d);assert var(S,l,1 if l is not None else -1)-var(S,r,-1 if r is not None else 1)==0,(w,i,b,"extra root")
            # side arguments: None denotes unbounded tail with its prescribed direction.
            sturmCounts+=1;checks+=1
            if l is None or r is None:tail+=1
    maps+=1
print(json.dumps(dict(maps=maps,switches=switches,strictSamples=checks,sturmCounts=sturmCounts,tailChecks=tail,schedules=len(schedules),words=words),indent=2))
