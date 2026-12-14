"""Rotated ordinary balls: integer lattice rounding with exact, rational construction."""
from fractions import Fraction as F
from math import isqrt
def gap(i,k,C,x):
    return 16*max(1,x)*(1 if i and i%3==0 else C)*(4**(i+1) if i%3==2 else 1)*(k if i==k-1 and k%3==0 else 1)

def sizes(k):
    n=1<<k
    C=65536*k
    L,G=[0],[]
    for i in range(k):
        G.append(gap(i,k,C,L[i]))
        L.append(2*L[i]+G[i])
    M=2*k*n
    H=1024*M*M
    P=(4096*M*k*C*n*n*L[k]).bit_length()
    return n,C,L,G,M,H,P


def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sq(a):return dot(a,a)
def cross(a,b):
    return tuple(a[i-2]*b[i-1]-a[i-1]*b[i-2] for i in range(3))
def mul(c,a):return tuple(x*c for x in a)
def add(*u):return tuple(map(sum,zip(*u)))
def frame(k):
    n,C,L,G,M,H,P=sizes(k)
    R=1<<P
    B=[(1,0,0),(0,1,0),(0,0,1)]
    while sq(B[0])**3<R**4:
        B=[(z,x+z,y) for x,y,z in B]
    det=dot(B[0],cross(B[1],B[2]))
    assert det==1
    J=1<<40
    while True:
        A=mul(J*M*M,B[0]);D=cross(B[0],(1,0,0))
        Z=cross(B[0],D)
        def base(w,f):
            mult=isqrt((sq(A)*R*R)//(sq(w)*f*f))+1
            return mul(mult*f,w)
        U,V=base(D,M),base(Z,2*M*M)
        assert all(not dot(a,b) for a,b in ((A,U),(A,V),(U,V)))
        if max(sq(U),sq(V))<=4*sq(A)*R*R and all(max(sq(b),R*R*F(sq(cross(b,A)),sq(A)))*(2**25*M*M)**2<sq(A) for b in B):break
        J*=2
    return A,U,V,B

def control(k):
    n,C,L,G,M,H,P=sizes(k)
    R=1<<P
    A,U,V,B=frame(k)
    adj=[cross(B[j-2],B[j-1]) for j in range(3)]
    def point(a,y,z):
        p=add(mul(a,A),mul(F(sq(A)*R,sq(U))*y,U),mul(F(sq(A)*R,sq(V))*z,V))
        q=add(*(mul(round(dot(w,p)),b) for w,b in zip(adj,B)))
        err=add(q,mul(-1,p))
        assert sq(err)*(2**24*M*M)**2<sq(A)
        assert sq(cross(err,A))*(R*2**24*M*M)**2<sq(A)**2
        return q
    def centre(a,b,c):
        t=b/R
        X=add(mul(a,A),mul(t,U),mul(-t*t/2,V))
        assert all(y.denominator==1 for y in X)
        return tuple(map(int,X)),int(sq(X)-a*a*sq(A))
    return point,centre

def small(k,pyt):
    n,C,L,G,M,H,P=sizes(k);point,centre=control(k)
    R=1<<P
    A=[sum((L[i]+G[i]) for i in range(k) if s>>i&1) for s in range(n)]
    T=[1+F(sum((k+i)*(1<<i) for i in range(k) if t>>i&1),M) for t in range(n)]
    v=[(6+t)/4 for t in T]
    if pyt:T=[x-1/x for x in v]
    centres=[]; points=[]
    factor=2*H*2*M*M*R
    for a in A:
        for t,x in zip(T,v):
            b,c=R*t,-R*t*t/2
            if pyt:
                assert (b*(x+1/x)/2)**2==b*b+c*c
            else: assert all((z*factor).denominator==1 for z in (a,b,c))
            centres.append(centre(a,b,c))
    for i in range(k+1):
        U,V=1<<i,n>>i
        for u in range(0,n,U):
            sign=1 if u//U%2 else -1
            if i%3!=1:sign=-sign
            edge=A[u+U-1] if sign==1 else A[u]
            for w in range(0,n,V):
                tau=(T[w]+T[w+V-1])/2
                b=(T[w+V-1]-T[w])/2
                delta=F(V,8*M)
                z=(tau*tau-(b+delta)**2)*H**2
                m=F(isqrt(int(z)),H)
                if i and i%3==0:
                    y=G[i-1]/(2*m)
                    dd=1<<max(0,G[i-1].bit_length()-H.bit_length()-1)
                    theta=-((-y)//dd)*dd
                    x=F(A[u+U//2-1]+A[u+U//2],2)
                else:
                    y=C*U**2*max(1,L[i])*(k if i==k else 1)
                    dd=1<<max(0,y.bit_length()-H.bit_length()-1)
                    theta=y//dd*dd
                    x=edge+sign*m*theta
                z=F(theta*theta,R)
                xyz=[x,tau*z,z]
                if not pyt:assert all((z*factor).denominator==1 for z in xyz)
                points.append((point(*xyz),i,u,w))
    return points,centres
for k in range(1,7):
    n=1<<k
    points,centres=small(k,False)
    for (x,y,z),i,u,w in points:
        for j,((a,b,c),r) in enumerate(centres):
            s,t=divmod(j,n)
            power=r-(x-a)**2-(y-b)**2-(z-c)**2
            assert power and (power>0)==(u<=s<u+(1<<i) and w<=t<w+(n>>i))
    print('rotated',k,len(points)*len(centres))
for k in [32,64,128]:
    A,U,V,B=frame(k)
    print('frame',k,sizes(k)[-1],max(max(abs(x).bit_length() for x in w) for w in (U,V)))
