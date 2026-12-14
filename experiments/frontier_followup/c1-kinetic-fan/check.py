from fractions import Fraction as F
for d in range(4,8):
    l=(d+1)//2
    n=2**d
    D=4**d
    B=4096*D*D
    def digit(j,b):
        return sum(((j>>a)&1)*b**a for a in range(d))
    A=[digit(j,B) for j in range(n)]
    T=[D+digit(j,4) for j in range(n)]
    par={}
    for i in range(l,d+1):
        U,V=B**i,4**(d-i)
        for u in range(0,n,2<<i):
            x=A[u]+U//16
            assert x not in par
            par[x]=[]
            for w in range(0,n,2<<(d-i)):
                z=F(4*U*U,4*T[w]**2-V*V)
                par[x].append((i,u,w,z*T[w],z))
    M=sum(map(len,par.values()))
    assert len(par)==2**(d-l) and M==(d-l+2)*n//4
    assert min(map(len,par.values()))==2**(l-1)
    assert max(map(len,par.values()))==2**(d-1)
    # s,t enumerated exhaustively d<=4, deterministic sparse controls later.
    eps=F(1,2**(40*d*d))
    def grid(a): return range(a) if d<=4 else sorted({0,1,a//2,a-1})
    tests=0
    for s in grid(n):
        for t in grid(n):
            b=F(-T[t],2)
            C=F(-128,T[t])
            a=C*A[s]**2
            c=(eps*(a-C)/2,-eps*C*A[s],b)
            R=1+sum(v*v for v in c)+eps*(a+C)
            assert R>0
            for x,rows in par.items():
                h=1+x*x
                hits=0
                for i,u,w,r,z in rows:
                    alpha=(1-eps*r/h)/h
                    p=(alpha*(1-x*x),alpha*2*x,eps*z/h)
                    power=R-sum((v-k)**2 for v,k in zip(c,p))
                    hit=u<=s<u+(1<<i) and w<=t<w+(1<<(d-i))
                    assert (power>0)==hit and power!=0
                    hits+=hit
                    tests+=1
                assert hits<=1
    print(d,len(par),M,tests)
