from fractions import Fraction as F

def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,c): return tuple(x*c for x in a)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def cm(a,b): return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def conj(a): return (a[0],-a[1])
def J(a): return (-a[1],a[0])
def circ(t): t=F(t);return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def cp(z,k):
    a=(F(1),F(0))
    for _ in range(k):a=cm(a,z)
    return a
def det(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def solve(A,b):
    M=[list(r)+[x] for r,x in zip(A,b)]
    for j in range(len(b)):
        k=next(i for i in range(j,len(b)) if M[i][j])
        M[j],M[k]=M[k],M[j]
        v=M[j][j];M[j]=[y/v for y in M[j]]
        for i in range(len(b)):
            if i!=j:
                v=M[i][j];M[i]=[x-v*y for x,y in zip(M[i],M[j])]
    return tuple(r[-1] for r in M)
def hval(H,z,k=0):
    v=F(0)
    for j,a,b in H:
        w=cp(z,j)
        for _ in range(k):w=mul(J(w),j)
        v+=a*w[0]+b*w[1]
    return v

def Hjet(H,m,d):
    p=cm(m,d);q=cm(m,conj(d))
    def A(i,j):
        return (hval(H,p,i+j)-(-1)**j*hval(H,q,i+j))/2
    c=d[0]/d[1];c1=-1/d[1]**2;c2=-2*c*c1
    K=1/(2*d[1]**2);K1=-2*c*K;K2=(-2*c1+4*c*c)*K
    N=A(0,1)-c*A(0,0)
    Nm=A(1,1)-c*A(1,0)
    Nd=A(0,2)-c*A(0,1)-c1*A(0,0)
    Nmm=A(2,1)-c*A(2,0)
    Nmd=A(1,2)-c*A(1,1)-c1*A(1,0)
    Ndd=A(0,3)-c*A(0,2)-2*c1*A(0,1)-c2*A(0,0)
    H0=K*N;Hm=K*Nm;Hd=K*Nd+K1*N
    Hmm=K*Nmm;Hmd=K*Nmd+K1*Nm;Hdd=K*Ndd+2*K1*Nd+K2*N
    return H0,Hm,Hd,Hmm,Hmd,Hdd
def rankrows(H,m,d):
    S=cm(m,m);x,y=S
    H0,Hm,Hd,Hmm,Hmd,Hdd=Hjet(H,m,d)
    Hp=(Hm+Hd)/2;Hq=(Hm-Hd)/2
    Hpp=(Hmm+2*Hmd+Hdd)/4;Hqq=(Hmm-2*Hmd+Hdd)/4
    L=(y,-x,H0);Lp=(x,y,Hp);Lq=(x,y,Hq)
    Lpp=(-y,x,Hpp);Lqq=(-y,x,Hqq)
    vals=(det(L,Lp,Lq),det(L,Lp,Lpp),det(L,Lq,Lqq))
    assert vals==(-Hd,Hpp+H0,Hqq+H0)
    return L,vals

def matv(A,v):return tuple(dot(r,v) for r in A)
def trans(A):return tuple(zip(*A))
def mm(A,B):return tuple(tuple(dot(a,b) for b in trans(B)) for a in A)
def inv(A):
    a,b=A[0];c,d=A[1];D=a*d-b*c
    return ((d/D,-b/D),(-c/D,a/D))
def quad(Q,x):return dot(x,matv(Q,x))
def family(e):
    A=((1+e,e/2),(e*e,1-e/3));v=(e*e,-e)
    Ai=inv(A);Q=mm(trans(Ai),Ai)
    s=2/(Q[0][0]+Q[1][1])
    Q=tuple(mul(row,s) for row in Q)
    b=mul(matv(Q,v),-2);c=quad(Q,v)-s
    return A,v,Q,b,c,s,e**4
def point(H,z,e):
    A,v,Q,b,c,s,delta=family(e)
    g=hval(H,z)/2;gp=hval(H,z,1)/2
    r=1+delta*g;rp=delta*gp
    x=add(matv(A,mul(z,r)),v)
    xp=matv(A,add(mul(z,rp),mul(J(z),r)))
    hv=s*(2*g+delta*g*g);hp=s*(2+2*delta*g)*gp
    return x,xp,hv,hp
def base(H,z,e,alpha,B):
    x,xp,h,hp=point(H,z,e)
    u,v=x;du,dv=xp
    G=B[0]*(u*u-v*v)+2*B[1]*u*v+alpha*h
    Gp=2*B[0]*(u*du-v*dv)+2*B[1]*(du*v+u*dv)+alpha*hp
    return x,xp,G,Gp
def fit(H,p,q,e,alpha,B):
    x,v,g,gp=base(H,p,e,alpha,B)
    y,w,h,hp=base(H,q,e,alpha,B)
    a=solve([(*x,F(1)),(*y,F(1)),(*v,F(0))],[-g,-h,-gp])
    return a,hp+dot(a[:2],w)
def val(H,z,e,B,a):
    x,xp,g,gp=base(H,z,e,F(1),B)
    return g+dot(a[:2],x)+a[2],gp+dot(a[:2],xp)
def project(H,p,q,e,B,target):
    f0=fit(H,p,q,e,F(1),(F(0),F(0)))[1]
    f1=fit(H,p,q,e,F(0),(F(1),F(0)))[1]
    f2=fit(H,p,q,e,F(0),(F(0),F(1)))[1]
    if abs(f1)>abs(f2):
        B=((target-f0-f2*B[1])/f1,B[1])
    else:B=(B[0],(target-f0-f1*B[0])/f2)
    a,Fv=fit(H,p,q,e,F(1),B)
    assert Fv==target
    return B,a
def actual(H,z,e,B,a):
    A,v,Q,b,c,s,delta=family(e)
    Q=((Q[0][0]+delta*B[0],Q[0][1]+delta*B[1]),(Q[1][0]+delta*B[1],Q[1][1]-delta*B[0]))
    assert Q[0][0]>0 and Q[0][0]*Q[1][1]-Q[0][1]**2>0
    x,_,_,_=point(H,z,e)
    return quad(Q,x)+dot(add(b,mul(a[:2],delta)),x)+c+delta*a[2]

profiles=[[(3,F(1),F(0))],[(4,F(0),F(1))],
          [(5,F(2),F(1)),(3,F(-1),F(2))],
          [(3,F(1),F(1)),(6,F(-3,2),F(2)),(2,F(5),F(1)),(0,F(2),F(0))]]
ranks,asymptotic,compat,physical,stricts,marginchecks=0,0,0,0,0,0
for H in profiles:
  for m in [circ(F(t)) for t in [F(0),F(1,7),F(-2,9),F(3,5)]]:
    D=hval(H,m,5)+5*hval(H,m,3)+4*hval(H,m,1)
    h0=(hval(H,m,3)+hval(H,m,1))/6;h2=D/60
    for t in [F(1,11),F(1,1000),F(1,100000)]:
      d=circ(t);p=cm(m,d);q=cm(m,conj(d))
      L,R=rankrows(H,m,d);ranks+=3
      f=tuple(fit(H,p,q,F(0),a,B)[1] for a,B in [(F(0),(F(1),F(0))),(F(0),(F(0),F(1))),(F(1),(F(0),F(0)))])
      assert any(f) and all(f[i]*L[j]==f[j]*L[i] for i in range(3) for j in range(3))
      compat+=9
      if t<=F(1,1000):
        H0,Hm,Hd,Hmm,Hmd,Hdd=Hjet(H,m,d)
        sd=d[1]
        assert abs(H0-h0-h2*sd*sd)<=10**8*sd**4
        assert abs(Hd/sd-D/30)<=10**8*sd*sd
        assert abs(R[1]-D/20)<=10**8*sd and abs(R[2]-D/20)<=10**8*sd
        asymptotic+=4
        if t==F(1,100000) and D:
            assert all(R)
            asymptotic+=3

    # Selected macro pairs with arbitrary profiles, true full-stock near-contact signs
    # for high-order, non-radial moving ellipse perturbation.
    d=circ(F(1,7));p=cm(m,d);q=cm(m,conj(d))
    L,_=rankrows(H,m,d);S=cm(m,m)
    B0=mul(L[:2],-L[2]);direction=mul(S,2)
    a0,err=fit(H,p,q,F(0),F(1),B0);assert err==0
    hgap=F(1,10000);tiny=F(1,10**9)
    stock=[circ(F(i,17)) for i in range(-65,66)]+[(F(-1),F(0))]
    far=[z for z in stock if dot(sub(z,p),sub(z,p))>(4*hgap)**2 and dot(sub(z,q),sub(z,q))>(4*hgap)**2]
    std=far+[cm(v,circ(t)) for v in [p,q] for t in [-hgap,-tiny,tiny,hgap]]
    C=F(1)
    while True:
        B=add(B0,mul(direction,C));a,err=fit(H,p,q,F(0),F(1),B)
        assert err==0
        if all(val(H,z,F(0),B,a)[0]>0 for z in std):break
        C*=2
        assert C<10**7
    B=add(B0,mul(direction,2*C))
    for e in [F(1,10**8),F(1,10**35)]:
        BB,a=project(H,p,q,e,B,F(0))
        assert val(H,p,e,BB,a)==(0,0) and val(H,q,e,BB,a)==(0,0)
        for z in std:
            v=val(H,z,e,BB,a)[0];assert v>0 and actual(H,z,e,BB,a)==e**4*v
            marginchecks+=1
        physical+=1
        for mark in [0,1]:
          for side in [-1,1]:
            BB,a=project(H,p,q,e,B,-side*hgap/F(10**6))
            if mark==0:a,err=fit(H,q,p,e,F(1),BB)
            assert val(H,(p,q)[mark],e,BB,a)[1]*side<0
            assert val(H,(p,q)[1-mark],e,BB,a)[1]==0
            assert val(H,p,e,BB,a)[0]==val(H,q,e,BB,a)[0]==0
            st=list(far)
            for i,v in enumerate([p,q]):
                ts=(side*hgap,-side*tiny) if i==mark else (-tiny,tiny)
                st.extend(cm(v,circ(t)) for t in ts)
            margins=[]
            for z in st:
                vv=val(H,z,e,BB,a)[0];ac=actual(H,z,e,BB,a)
                assert vv>0 and ac==e**4*vv
                margins.append(ac);marginchecks+=1
            shift=min(margins)/2
            assert actual(H,p,e,BB,a)-shift<0 and actual(H,q,e,BB,a)-shift<0
            assert all(a-shift>0 for a in margins)
            stricts+=1
print("MATCH",ranks,asymptotic,compat,physical,stricts,marginchecks)
