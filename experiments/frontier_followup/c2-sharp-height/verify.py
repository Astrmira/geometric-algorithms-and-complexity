from fractions import Fraction as F
from math import isqrt, lcm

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

def lattice(v):
    u=lcm(*(x.denominator for x in v))
    return u,tuple(int(x*u) for x in v)

def small(k,pyt):
    n,C,L,G,M,H,P=sizes(k)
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
            centres.append(lattice([a,b,c]))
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
                points.append((*lattice(xyz),i,u,w))
    for p,(x,y,z),i,u,w in points:
        for j,(t,(a,b,c)) in enumerate(centres):
            s,r=divmod(j,n)
            power=p*p*(b*b+c*c)-(x*t-a*p)**2-(y*t-b*p)**2-(z*t-c*p)**2
            assert power and (power>0)==(u<=s<u+(1<<i) and w<=r<w+(n>>i))
    print(k,'radius' if pyt else 'squared',len(centres)*len(points))

for k in range(1,7):
    for p in (False,True):small(k,p)
for k in [32,64,128,256,512]:
    P=sizes(k)[-1]
    print(k,P,2*P,4*P,2*P-2*P//3)
