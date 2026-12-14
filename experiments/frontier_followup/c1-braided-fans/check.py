from fractions import Fraction as F
from collections import Counter
def dig(s,b):
    v=0
    for q in bin(s)[2:]:v=v*b+int(q)
    return v
def pairs(a,h):
    return dig(a,4)*2
def v(x):
    return ((1-x*x)/(1+x*x),2*x/(1+x*x))
def check(P,c,R2,yes):
    f=R2-sum((x-y)**2 for x,y in zip(P,c))
    assert f and (f>0)==yes
for g in (4,5,6):
    d=4*g; D=4**g; B=4096*D*D; H=B**d; W=4096*H*H; R=H*W**(2*d)
    delta=F(1,B**(6*g)*D**6)
    small=F(1,2**(100*g**3))
    i=2*g+1; m=i-1
    def ang(y):return F(dig(y,B),B**m)
    masks=range(1<<m)
    def time(c):return c/delta**2
    scale=time(1<<m)
    labels=[(j,a,v0) for j in range(1,g) for a in range(0,1<<(g-j),2) for v0 in range(0,1<<g,2<<(g-j))]
    def L(j,a):return (pairs(a,g-j)+1)<<(m-2*(g-j))
    mass=Counter(c^L(j,a) for c in masks for j,a,w in labels)
    assert len(mass)==1<<m and set(mass.values())=={(g-1)*2**(g-2)}
    theta=W**i//16; X=theta*(1-F(1,4*B**(2*i))); rad=F(theta**2,2*R)
    X2=(W**(i+1)//16)*(1-F(1,4*B**(2*i+2)))
    def point(c,j,a,w):
        h=g-j; x=ang(c^L(j,a)); U=F(1,B**(2*h)); T=D+dig(w,4)
        z0=U**2/(T*T-F(4**(2*h),4)); b=time(c)
        r=z0*T-b*z0-delta*b*b; z=(z0+2*delta*b)*scale
        eps=small/(1+x*x)
        return (X+rad*eps*z,*(rad*(1-eps*r)*k for k in v(x)))
    def ball(c,s,t):
        x=ang(c^pairs(s,g)); T=D+dig(t,4)
        b=time(c)-F(T,2)
        C=F(-1,2*T); A=C*x*x-delta*b*b
        u=(A-C)/2; w=-C*x
        rho=1+(b/scale)**2+small**2*(u*u+w*w)+small*(A+C)
        return (X+rad*b/scale,rad*small*u,rad*small*w),rad*rad*rho
    for s in range(1<<g):
        ls=[L(j,s>>j) for j in range(1,g) if not (s>>j)&1]
        assert len(ls)==len(set(ls))
    print(g,'masks',len(mass),'fine per fibre',len(labels),flush=True)
    if g>4:continue
    num=0
    keep=[0,85,255]
    for c in keep:
        for j,a,w in labels:
            y=c^L(j,a); P=point(c,j,a,w)
            for S,T in [(0,y<<(d-m)),(2**i-1,(y<<(d-m))+(2**(d-i)-1)),(2**i,y<<(d-m)),(0,(y<<(d-m))+2**(d-i))]:
                ctr=(dig(S,W),*(R*t for t in v(F(dig(T,B),H))))
                check(P,ctr,R*R,S<2**i and T>>(d-i)==2*y)
                num+=1
            for cc,s,t in [(c,a<<j,w),(c,((a+1)<<j)-1,w+(1<<(g-j))-1),(c,(a+1)<<j,w),(c,a<<j,w+(1<<(g-j))),(c^1,a<<j,w)]:
                ctr,rr=ball(cc,s,t)
                check(P,ctr,rr,c==cc and s>>j==a and t>>(g-j)==w>>(g-j))
                assert (X2-ctr[0])**2>rr
                num+=1
    print('actual rational power controls',num,flush=True)
for p in (32,64,128,256,512,1024):
    N=1<<(3*p)
    ks,kl=1<<p,1<<(2*p)
    d=(N//kl).bit_length()-3
    m=(d-d//2-1)*(1<<(d-2))
    g=(N//(m*ks)).bit_length()-3
    a0=min(g//2,d//4)
    n=a0*(1<<(g-2))
    q=N//(m*n)
    assert q*m*n>=max(kl*(1<<d),N//2)
    assert q*n>=ks*(1<<g)
    assert 2*a0<=d//2
    assert m*n*32*ks>=a0*N
    print('endpoints',3*p,d,g,a0,q.bit_length())
