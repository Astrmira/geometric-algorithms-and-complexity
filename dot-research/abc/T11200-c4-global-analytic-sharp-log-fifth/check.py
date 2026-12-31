from fractions import Fraction as F
import random
rng=random.Random(506189)
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def rot(a):return (-a[1],a[0])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def sc(a,s):return (a[0]*s,a[1]*s)
def gamma(t,eps):
    C=(1-t*t)/(1+t*t);S=2*t/(1+t*t)
    return (2*C,S+eps*S**3)
def tangent(t,eps):
    Cp=-4*t/(1+t*t)**2;Sp=2*(1-t*t)/(1+t*t)**2;S=2*t/(1+t*t)
    return (2*Cp,Sp*(1+3*eps*S*S))
def frame(p,q,eps):
    P=gamma(p,eps);Q=gamma(q,eps);d=sub(Q,P);n=rot(d);l2=dot(d,d)
    tp=tangent(p,eps);tq=tangent(q,eps)
    ss=dot(tp,d)/dot(tp,n)+dot(tq,d)/dot(tq,n)
    return P,Q,d,n,l2,ss
def symip(Q,a,b):
    return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def traceip(Q,L):return Q[0]*L[0]+2*Q[1]*L[1]+Q[2]*L[2]
def Lraw(p,q,eps):
    _,_,d,n,l2,s=frame(p,q,eps)
    return ((s*d[0]**2+2*d[0]*n[0])/l2,
            (s*d[0]*d[1]+d[0]*n[1]+n[0]*d[1])/l2,
            (s*d[1]**2+2*d[1]*n[1])/l2)
def tensor(t,u,v,d,n,l2):
    return ((t*d[0]**2+2*u*d[0]*n[0]+v*n[0]**2)/l2,
            (t*d[0]*d[1]+u*(d[0]*n[1]+n[0]*d[1])+v*n[0]*n[1])/l2,
            (t*d[1]**2+2*u*d[1]*n[1]+v*n[1]**2)/l2)
def comparator(Q,p,q,eps,outs):
    pp,qq,d,n,l2,s=frame(p,q,eps)
    cc=sc(add(pp,qq),F(1,2))
    # sqrt-free coordinate transform, common positive scaling.
    Qc=(symip(Q,d,d),symip(Q,d,n),symip(Q,n,n))
    U=[];V=[]
    for t in outs:
        w=sub(gamma(t,eps),cc);x=dot(w,d);y=dot(w,n)
        assert y
        val=-Qc[2]*y-2*Qc[1]*x-Qc[0]*(x*x-l2*l2/4)/y
        (U if y>0 else V).append(val)
    assert U and V
    return max(U)<min(V),len(U)+len(V)
# True short-chord signed SPD physical selector against both tiny guards
# and far actual rational points on one fixed analytic curved oval.
A=0;O=0;S=0;K=0
for eps in [F(0),F(1,100),F(1,20)]:
    for j in range(2,13):
        ell=F(1,10*2**j);h=ell**4/100
        a=F(1,10000)
        for _ in range(12):
            p=F(rng.randint(-7,7),15);q=p+ell
            P,Q,d,n,l2,s=frame(p,q,eps)
            outsiders=[p-h,p+h,q-h,q+h,p+ell/4,p+ell/2,p+3*ell/4]
            for i in range(-20,21):
                z=F(i,7)
                if min(abs(z-p),abs(z-q))>2*h and z not in outsiders:
                    outsiders.append(z)
            for sign in [-1,1]:
                t=a*ell**2;Fval=sign*h/10000
                u=(Fval-s*t)/2
                QQ=tensor(t,u,1-t,d,n,l2)
                assert QQ[0]+QQ[2]==1 and QQ[0]*QQ[2]-QQ[1]**2>0
                assert traceip(QQ,Lraw(p,q,eps))==Fval
                ok,cnt=comparator(QQ,p,q,eps,outsiders)
                assert ok, (eps,j,p,sign)
                A+=1;O+=cnt
            # Scaled shape rectangle t~ell², transverse shape coordinate
            # width ~ell, tiny macro angle shift: exact moving Qee and SPD.
            for ss in [-1,0,1]:
                for tt in [F(11,8),F(3,2),F(13,8)]:
                    t=tt*a*ell**2;u=ss*ell/100000-s*t/2
                    QQ=tensor(t,u,1-t,d,n,l2)
                    assert QQ[0]*QQ[2]-QQ[1]**2>0
                    p1=p+ss*ell/100000;q1=q-ss*ell/100000
                    _,_,dd,nn,ll,_=frame(p1,q1,eps)
                    moving=symip(QQ,dd,dd)/ll
                    assert a*ell**2<=moving<=2*a*ell**2
                    S+=1
            # Exact anchor-line cancellation on an independent true chord:
            # choose t_e making F=0 on it, verify A=-L_nn/t_e.
            Q0=tensor(F(0),F(0),F(1),d,n,l2)
            V=tensor(F(1),-s/2,F(-1),d,n,l2)
            L2=Lraw(p+ell/7,q+ell/19,eps)
            Ln=traceip(Q0,L2);Ac=traceip(V,L2)
            if Ac and Ln:
                te=-Ln/Ac
                QQ=tuple(x+te*y for x,y in zip(Q0,V))
                assert traceip(QQ,Lraw(p,q,eps))==0
                assert traceip(QQ,L2)==0 and Ac==-Ln/te
                K+=1
# Formal exact inverse of tangency graph Y=X²+aX³+bX⁴, analytic root r.
def poly_mul(p,q,N):
    z=[F(0)]*(N+1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):
            if i+j<=N:z[i+j]+=a*b
    return z
def poly_pow(p,k,N):
    z=[F(1)]+[F(0)]*N
    for _ in range(k):z=poly_mul(z,p,N)
    return z
T=0;E=0
for _ in range(350):
    a,b=F(rng.randint(-5,5),7),F(rng.randint(-5,5),11)
    N=11
    x=[F(0)]*(N+1);x[1]=1
    def f(x):
        p2=poly_pow(x,2,N);p3=poly_pow(x,3,N);p4=poly_pow(x,4,N)
        return [p2[i]+a*p3[i]+b*p4[i] for i in range(N+1)]
    for m in range(2,N):
        val=f(x)[m+1];x[m]=-val/2
        assert f(x)[m+1]==0
        T+=1
    y=f(x)
    assert all(y[i]==(1 if i==2 else 0) for i in range(N+1))
    sm=[x[i]*(1+(-1)**i) for i in range(N+1)]
    assert all(sm[i]==0 for i in range(1,N+1,2))
    s=[(i//2)*sm[i] for i in range(2,N+1,2)]
    assert s[0]==2*x[2] and s[1]==4*x[4]
    E+=1
# Finite-degree norm comparison over scaled height intervals. Exact values
# at j+1 interpolation nodes bound whole scaled polynomial values, using
# explicit Lagrange coefficients rather than floating condition estimates.
def val(p,x):
    y=F(0)
    for a in reversed(p):y=y*x+a
    return y
P=0;J=0
for j in range(1,8):
    for _ in range(70):
        p=[F(rng.randint(-11,11),13) for i in range(j+1)]
        start=F(rng.randint(0,12),16);width=F(1,4)
        nodes=[start+width*F(i,j) for i in range(j+1)]
        yn=[val(p,x) for x in nodes]
        norm=max(map(abs,yn))
        for k in range(17):
            x=F(k,16);est=F(0);normL=F(0)
            for i,u in enumerate(nodes):
                Li=F(1)
                for l,v in enumerate(nodes):
                    if i!=l:Li*=(x-v)/(u-v)
                est+=Li*yn[i];normL+=abs(Li)
            assert est==val(p,x) and abs(est)<=norm*normL
            J+=1
        P+=1
# Exact exponent ledger in monomials n^a log(n)^b, for both dyadic axes.
def mul(x,y):return (x[0]+y[0],x[1]+y[1])
def pw(x,k):return(x[0]*k,x[1]*k)
n=(F(1),F(0));log=(F(0),F(1));h0=(F(-6,5),F(0));M0=pw(h0,-1)
target=mul(M0,pw(log,F(-1,5)));L=0
for a in [F(0),F(1,4),F(1,2),F(3,4),F(1)]:
    ell=pw(log,-a)
    for b in [F(-1,20),F(0),F(1,10),F(1,5)]:
        h=mul(h0,pw(log,b));M=mul(ell,pw(h,-1))
        lam=mul(pw(n,6),pw(h,5));Lam=mul(ell,lam)
        rank=pw(mul(Lam,log),F(1,2))
        shape_area=pw(ell,3);strip_area=mul(h,pw(ell,2))
        scale=mul(Lam,pw(mul(strip_area,rank),-1))
        per_patch=mul(shape_area,scale)
        total=mul(per_patch,pw(ell,-1))
        assert per_patch==mul(mul(pw(ell,2),lam),pw(mul(h,rank),-1))
        assert total==mul(mul(pw(ell,F(1,2)),pw(n,3)),mul(pw(h,F(3,2)),pw(log,F(-1,2))))
        assert total[0]==target[0] and total[1]<=target[1]
        L+=1
    cutoff=mul(h0,pw(mul(ell,log),F(-1,5)))
    small=mul(mul(pw(n,6),ell),pw(cutoff,4))
    assert small==mul(M0,mul(pw(ell,F(1,5)),pw(log,F(-4,5))))
print("MATCH",A,O,S,K,T,E,P,J,L)
