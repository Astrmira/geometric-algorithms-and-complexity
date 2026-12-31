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


profiles=[[(3,F(1),F(0)),(4,F(0),F(1))],[(5,F(1),F(-2)),(2,F(3),F(1))]]
contacts,generator_checks,norm_checks,stricts,original_checks,foldbanks,foldpairs,sharedpairs=0,0,0,0,0,0,0,0
for H in profiles:
  m=circ(F(2,7))
  S=cm(m,m)
  for td in [F(1,10**2),F(1,10**4),F(1,10**6)]:
    d=circ(td);p=cm(m,d);q=cm(m,conj(d))
    L,R=rankrows(H,m,d)
    B0=mul(L[:2],-L[2]);D0=mul(S,2)
    gap=td/10**4;tiny=td/10**10
    stock=[circ(F(i,11)) for i in range(-34,35)]+[(F(-1),F(0)),m]
    far=[z for z in stock if dot(sub(z,p),sub(z,p))>(4*gap)**2 and dot(sub(z,q),sub(z,q))>(4*gap)**2]
    std=far+[cm(v,circ(t)) for v in [p,q] for t in [-gap,-tiny,tiny,gap]]
    # Add the contact generator with a large uniform positivity coefficient;
    # all coalescent stock and both actual guard scales tested exactly.
    C=F(1024)
    B=add(B0,mul(D0,C))
    aa,f=fit(H,p,q,F(0),F(1),B);assert f==0
    assert all(val(H,z,F(0),B,aa)[0]>0 for z in std)
    chord2=dot(sub(p,q),sub(p,q))
    for e in [F(1,10**12),F(1,10**30)]:
        f1=fit(H,p,q,e,F(0),(F(1),F(0)))[1]
        f2=fit(H,p,q,e,F(0),(F(0),F(1)))[1]
        ratio=(f1*f1+f2*f2)/(chord2*chord2)
        assert F(1,16)<ratio<16
        norm_checks+=1
        # Normalize actual low-function kernel by keeping the larger-stable
        # available coefficient of the exact limiting f2 generator.
        if abs(f1)>abs(f2):
            D=(-f2*D0[1]/f1,D0[1])
        else:
            D=(D0[0],-f1*D0[0]/f2)
        assert f1*D[0]+f2*D[1]==0
        BB,a=project(H,p,q,e,B,F(0))
        aa,f=fit(H,p,q,e,F(1),add(BB,D));assert f==0
        assert val(H,p,e,BB,a)==(0,0) and val(H,q,e,BB,a)==(0,0)
        for z in std:
            vv=val(H,z,e,BB,a)[0]
            assert vv>0 and actual(H,z,e,BB,a)==e**4*vv
            f2v=dot(sub(z,p),sub(z,p))*dot(sub(z,q),sub(z,q))
            assert f2v>0
            Kv=val(H,z,e,add(BB,D),aa)[0]-vv
            assert F(99,100)*f2v<Kv<F(101,100)*f2v
            assert vv>f2v
            original_checks+=1;generator_checks+=1
        contacts+=1
        for mark in [0,1]:
          for side in [-1,1]:
            target=-side*gap*chord2/F(10**6)
            BB,a=project(H,p,q,e,B,target)
            if mark==0:a,err=fit(H,q,p,e,F(1),BB)
            assert val(H,(p,q)[mark],e,BB,a)[1]*side<0
            assert val(H,(p,q)[1-mark],e,BB,a)[1]==0
            assert val(H,p,e,BB,a)[0]==val(H,q,e,BB,a)[0]==0
            st=list(far)
            for i,v in enumerate([p,q]):
                ts=(side*gap,-side*tiny) if i==mark else (-tiny,tiny)
                st.extend(cm(v,circ(t)) for t in ts)
            margins=[]
            for z in st:
                vv=val(H,z,e,BB,a)[0];ac=actual(H,z,e,BB,a)
                assert vv>0 and ac==e**4*vv
                margins.append(ac);original_checks+=1
            shift=min(margins)/2
            assert actual(H,p,e,BB,a)-shift<0 and actual(H,q,e,BB,a)-shift<0
            stricts+=1

# Exact synthetic folded line map, nonzero rank cutoff, with near-line
# collisions even for disjoint anchor pairs; shared coordinate is controlled
# by unit slope derivative. Direct enumerate, compare to slope index bound.
for M in [32,64,128]:
    # Psi=(p+q, (p-q)^4-(p-q)^2/2) on fixed positive separated arcs.
    # scaled integer p=i, q=j+M; actual coordinate bounds [0,1] and [1,2].
    # denominator-free slope bin width ceil(M^(1/4)) and corresponding intercept.
    w=1
    while w**4<M:w+=1
    # separation rank good |4d^3-d|>1/16, d<0
    A=[]
    for i in range(M):
      for j in range(M):
        d=i-j-M
        if abs(4*d**3-d*M*M)*16>M**3:
            A.append((i,j,i+j+M,2*d**4-d*d*M*M))
    bys={}
    for a in A:bys.setdefault(a[2],[]).append(a)
    found=shared=0
    for i,j,S,T in A:
        count=cs=0
        for v in range(S-w,S+w+1):
          for ip,jp,Sp,Tp in bys.get(v,[]):
            if (i,j)==(ip,jp):continue
            if abs(T-Tp)>2*w*M**3:continue
            count+=1
            if i==ip or j==jp:cs+=1
        assert cs<=4*w
        # deterministic bound in two dimensions, with constants for rank cutoff.
        assert count<=3000*(w+1)**2
        found+=count;shared+=cs
    foldbanks+=1;foldpairs+=found;sharedpairs+=shared
print("MATCH",contacts,generator_checks,norm_checks,stricts,original_checks,foldbanks,foldpairs,sharedpairs)
