from fractions import Fraction as F
def v(x):return ((1-x*x)/(1+x*x),2*x/(1+x*x))
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def mult(a,x):return tuple(a*b for b in x)
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def rot(t,w):return (t[0]*w[0]-t[1]*w[1],t[1]*w[0]+t[0]*w[1])
def power(y,c,r):
    u=add(y,mult(-1,c))
    return r-dot(u,u)
def base(p,E,b):return 4096*2**(2*b+24)*E**(2*p)
def x(w,B,P):return sum(F((w>>a)&1,B**(P-a)) for a in range(P))
def step(P,p,E,B,lam,c,eps,w):
    # j=p-1, one retained horizontal bit, A=0
    j=p-1
    delta=F(1,2**(P+6)); sig=delta/64; H=1024/delta**2
    U=F(1,B**2); eta=sig**2/E**(2*j)
    ell=U**2/(1-eta)
    e=v(c*delta)
    xi=x(c^(1<<(P-2)),B,P)*lam
    phase=rot(e,v(sig*x(w,E,j-1)))
    r,z=add(mult(H,e),mult(ell,phase))
    t=eps/(1+xi*xi)
    y=(t*z,*mult(1-t*r,v(xi)))
    center=(t*H*e[1],*mult(1-t*H*e[0],v(xi)))
    def vec(u):
        a,b=rot(e,u)
        return (b,*mult(-a,v(xi)))
    b1,b2=vec((1,0)),vec((0,1))
    n=tuple(b1[(a+1)%3]*b2[(a+2)%3]-b1[(a+2)%3]*b2[(a+1)%3] for a in range(3))
    frame=[n,b1,b2]
    assert all(dot(a,b)==(a==b) for a in frame for b in frame)
    def embed(p):
        return tuple(center[a]+t*ell*sum(p[i]*frame[i][a] for i in range(3)) for a in range(3))
    assert embed((0,*v(sig*x(w,E,j-1))))==y
    probes=[]
    for cp,ss,tt in [(c,0,4*w),(c,0,4*w+1),(c,0,4*w+2),(c,1,4*w),(c^1,0,4*w)]:
        ep=v(cp*delta)
        u=rot(ep,v(sig*x(tt,E,p)))
        b=u[1]/u[0]
        X=x(cp^(ss<<(P-1)),B,P)
        A=-(H*dot(u,ep)+X*X)/u[0]
        C=-1/(lam**2*u[0])
        a=(A-C)/2; f=X/(lam*u[0])
        ctr=(b,eps*a,eps*f)
        R=1+dot(ctr,ctr)+eps*(A+C)
        hit=cp==c and ss==0 and tt//2==2*w
        pw=power(y,ctr,R)
        assert pw and (pw>0)==hit
        probes.append((ctr,R,hit))
    return y,embed,sig,probes
p1,p2,p3=7,6,3
E3=16
E2=base(p3,E3,p2)
E1=base(p2,E2,p1)
W=4096*E1**(2*p1)
R=E1**p1*W**(2*p1)
theta=W**6//16
L=F(theta**2,2*R)
X=theta*(1-F(1,4*E1**12))
eps=F(1,2**16000)
for c in (0,5,31):
    w=3
    y,embed,sigma,probes=step(5,p2,E2,E1,F(1),c,eps,w)
    z,_,_,last=step(4,p3,E3,E2,sigma,w^4,eps**2,0)
    k=embed(z)
    for ctr,rr,hit in probes:
        pw=power(k,ctr,rr)
        assert pw and (pw>0)==hit
    iy=c^8
    for a in (y,k):
        Y=add((X,0,0),mult(L,a))
        for T,hit in [(iy*4,True),(iy*4+1,True),(iy*4+2,False)]:
            ctr=(0,*mult(R,v(x(T,E1,p1))))
            pw=power(Y,ctr,R*R)
            assert pw and (pw>0)==hit
    print('mask',c,'inherited',len(probes)+6)
for l in (256,512,1024,2048):
    N=1<<(6*l)
    M=1
    dims=[]; charges=0
    for i in (4,3,2):
        k=1<<(i*l)
        p=(N//(k*M)).bit_length()-8
        a=p//2 if not dims else min(p//2,(dims[-1][0]-2)//4)
        assert a>0 and N//256 < M*2**p*k<=N//128
        charges+=M*2**p*k
        dims.append((p,a))
        M*=a*2**(p-2)
    q=N//M
    assert q*M>=N//2 and 64*charges<=3*q*M
    print('budget',l,dims)
