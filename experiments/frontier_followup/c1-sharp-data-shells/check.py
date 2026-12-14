from fractions import Fraction as F
from math import isqrt
from itertools import combinations
def word(n,b):return sum(b**i for i in range(n.bit_length()) if (n>>i)&1)
def norm(p):return sum(a*a for a in p)
def dist(p,q):return norm([a-b for a,b in zip(p,q)])
def hitsets(masks,N):
    for n in range(N+1):
        for inds in combinations(range(N),n):
            S=sum(1<<i for i in inds)
            if all(S&T for T in masks):return n
    raise AssertionError
checks=0
for N,k,m in [(6,1,1),(8,2,2),(11,1,3),(14,1,2),(16,2,3),(20,1,8),(40,3,4),(65,2,5),(80,5,4),(81,4,2),(99,2,7),(1024,100,10)]:
    d=min(m-1,(N//(2*k)).bit_length()-1)
    D=4**d; M=2**d; q=N//(2*M*k); B=4096*D**2; E=B**d
    W=64*(q+1)*E*D**2
    delta=F(1,2**18*W*D**2);eta=F(1,2**20)
    H=1
    while H<max(8*W**2/delta,4*W/eta):H*=2
    L=[]
    for j in range(q):
        for i in range(d+1):
            theta=F(B**i,16*D)
            for u in range(0,M,2**(i+1)):
                for w in range(0,M,2**(d-i+1)):
                    T=D+word(w,4); V=4**(d-i)
                    a=F(isqrt((4*T*T-V*V)*(128*D)**2),256*D)
                    p=(word(u,B)+theta*a+4*j*E,theta**2*T/E,theta**2/E)
                    L.append((p,j,i,u,w))
    assert len(L)==(q*M*(d+3)//4 if d else q)
    P=[];rad=set()
    for rank,(p,j,i,u,w) in enumerate(L):
        for t in range(len(range(rank,N,len(L)))):
            x,y,z=p;r=H-z;x+=t*delta/(8*N)
            b=(x*x+y*y)/(4*r*r)
            near=(x/(1+b),y/(1+b),H-r*(1-b)/(1+b))
            assert dist(near,p)<delta**2
            radius=F(r,H)
            assert norm((near[0]/H,near[1]/H,(near[2]-H)/H))==radius**2
            assert 1-eta<radius<=1
            rad.add(radius)
            P.append((near,j,i,u,w))
    assert len(P)==len({p[0] for p in P})==N and len(rad)<=m
    tests=set()
    for a in range(q):
        for s in range(M):
            for t in range(M):
                T=D+word(t,4)
                c=(word(s,B)+4*a*E,T*E,-F(T*T*E,2))
                r2=norm(c[1:]);mask=0
                for b,(p,j,i,u,w) in enumerate(P):
                    val=r2-dist(p,c)
                    assert val and (val>0)==(j==a and u<=s<u+2**i and w<=t<w+2**(d-i))
                    if val>0:mask|=1<<b
                    checks+=1
                if mask.bit_count()>=k:tests.add(mask)
    opt='-'
    if N<=20:
        opt=hitsets(tests,N)
        assert 2*opt*((N+len(L)-1)//len(L))>=N
    print(N,k,m,'shells',len(rad),'heavy traces',len(tests),'exact specified optimum',opt)
print('strict primal signs',checks)
