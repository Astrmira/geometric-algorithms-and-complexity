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
def control(k,den):
    n,C,L,G,M,H,P=sizes(k); R=1<<P
    h=1<<((P+2)//3)
    s=2*h*h+1
    J=(1<<32)*M*M*den*den
    B=[(-1,2*h*h,2*h),(0,1,0),(0,h,1)]
    A=mul(J,B[0]); U=mul(J*R,(2*h*h,-1,2*h)); V=mul(J*R,(-2*h,-2*h,2*h*h-1))
    assert sq(A)==(s*J)**2 and sq(U)==sq(V)==R*R*sq(A)
    assert all(not dot(a,b) for a,b in ((A,U),(A,V),(U,V)))
    B[1],B[2]=B[2],B[1]
    assert dot(B[0],cross(*B[1:]))==1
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
        r=int(sq(X)-a*a*sq(A)); assert isqrt(r)**2==r; return tuple(map(int,X)),r
    return point,centre

def small(k,pyt):
    n,C,L,G,M,H,P=sizes(k)
    R=1<<P
    A=[sum((L[i]+G[i]) for i in range(k) if s>>i&1) for s in range(n)]
    T=[1+F(sum((k+i)*(1<<i) for i in range(k) if t>>i&1),M) for t in range(n)]
    v=[(6+t)/4 for t in T]
    from math import lcm
    point,centre=control(k,lcm(*(b for a in v for b in (a.numerator,a.denominator))))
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
    points,centres=small(k,True)
    for (x,y,z),i,u,w in points:
        for j,((a,b,c),r) in enumerate(centres):
            s,t=divmod(j,n)
            power=r-(x-a)**2-(y-b)**2-(z-c)**2
            assert power and (power>0)==(u<=s<u+(1<<i) and w<=t<w+(n>>i))
    print('integer radius',k,len(points)*len(centres))
