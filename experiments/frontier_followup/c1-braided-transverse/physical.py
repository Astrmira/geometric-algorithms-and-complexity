# Small row-injective instance: each child table keeps j=p-1.
from fractions import Fraction as F
def frac(t,b,n):return sum(F((t>>j)&1,b**(n-j)) for j in range(n))
def v(x):return ((1-x*x)/(1+x*x),2*x/(1+x*x))
def power(Y,C,S):
    return S-sum((a-b)**2 for a,b in zip(Y,C))
D=16; E=4096*D*D; B=4096*E**8; lam=F(1,B**3)
p1=8; H=B**3*E**8; W=4096*H**2; R=H*W**(2*p1)
theta=W**7//16; radius=F(theta**2,2*R)
s7=lam/E**5
X0=theta*(1-s7**2/4)
assert radius< F(1,100)
# For this finite test use smaller bank-separation powers, but still tiny
# relative to all finite leading errors. The theorem uses more slack.
dd=F(1,B**8); dq=F(1,E**12)
U=F(1,B**2); V=F(1,E**3)
ep=F(1,2**8000); ef=F(1,2**30000)
def b2(c):return c/dd**2
def b3(z):return z/dq**2
def tau(beta):return (beta+2)*8/dq**2-32
def beta(t):return (t+32)*dq**2/8-2
K=F(1,E**4*(D*D-4))
bound=64/dd**2
def mask(c):return frac((c>>4)^1,B,2)
def T(c,w):return 1+frac((c%16)^w,E,4)
def x(c,u):return mask(c)+lam*(T(c,(u^1)<<2)-1)
def site(c,u):
    tw=T(c,(u^1)<<2)
    def score(b):
        t=tau(b-b2(c))
        return dd*(2*b*b2(c)-b2(c)**2)+U**2*(2*tw-(b-b2(c))*(tw**2-V**2/4))+ep*(K*(D+t-b3(u))+dq*(2*t*b3(u)-b3(u)**2))
    r=score(0); z=(score(1)-r)*bound
    a=x(c,u); l=ef/(1+a*a)
    return (X0+radius*l*z,*(radius*(1-l*r)*s for s in v(a)))
def query(c,u,bank):
    t=b3(u)-D//2
    b=b2(c)+(1/T(c,(u^1)<<2) if bank==2 else beta(t))
    def negative(y):
        if bank==2:
            return -dd*b**2-T(c,(u^1)<<2)*(y-frac(c>>4,B,2))**2
        ty=1+(y-mask(c))/lam
        Ys=frac((c%16)^(u<<2),E,4)
        return -(dd*(2*b*b2(c)-b2(c)**2)+U**2*(2*ty-(b-b2(c))*(ty**2-V**2/4))+ep*(dq*t*t+((ty-1)-Ys)**2/(2*D)))
    A=negative(0); C=(negative(1)+negative(-1))/2-A; F1=negative(1)-A-C
    a=ef*(A-C)/2; w=ef*F1/2; h=b/bound
    r2=1+h*h+a*a+w*w+ef*(A+C)
    assert 0<r2<4 and h*h+a*a+w*w<2
    return (X0+h*radius,a*radius,w*radius),r2*radius**2
tests=0
for c,u in [(0,0),(21,3)]:
    y=site(c,u)
    for cc,uu in [(c,u),(c^1,u),(c,u^1)]:
        for bank in [2,3]:
            ctr,r2=query(cc,uu,bank)
            p=power(y,ctr,r2)
            assert p and (p>0)==(cc==c and uu==u)
            tests+=1
    for q in [0,1]:
        ctr=(0,*(R*s for s in v(x(c,u)+q*s7)))
        p=power(y,ctr,R**2)
        assert p and (p>0)==(not q)
        tests+=1
print('physical squared powers',tests)
