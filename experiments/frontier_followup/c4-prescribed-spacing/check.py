from fractions import Fraction as Q
from itertools import product
from collections import defaultdict
from random import Random

B=Q(9,4);xi=Q(59,100);kappa=Q(12,7)
assert Q(54,77)**2+Q(40,59)**2<1<Q(78,77)**2

def digits(n,k):
    return tuple((n>>(k-1-j))&1 for j in range(k))

def run(T,r,rho,seed):
    U=[(h,j) for h in range(2**(T-1)) for j in range(4*r)]
    yh={h:digits(h,T-1) for h,j in U}
    D={p:() for p in U}; rng=Random(seed);ct=0
    for t in range(1,T+1):
        groups=defaultdict(list)
        for p in U:groups[yh[p[0]][:T-t],D[p]].append(p)
        assert len(groups)==2**(T-1) and all(len(v)==4*r for v in groups.values())
        for G in groups.values():
            left=set(rng.sample(G,2*r))
            for p in G:D[p]+=(int(p not in left),)
    V=[xi*B**j for j in range(T)]
    A=[v/w for v,w in zip(V,rho)]; W=[kappa*a for a in A]
    Y=[B**(T-2-j) for j in range(T-1)]
    yspan=lambda t:sum(Y[T-t:],Q(0))+Q(1,2)
    X={p:sum(d*w for d,w in zip(D[p],W)) for p in U}
    H={p:sum(d*w for d,w in zip(yh[p[0]],Y))+Q(p[1],2*(4*r-1)) for p in U}
    assert len(set(H.values()))==len(U)
    for t in range(1,T+1):
        yy=list(product((0,1),repeat=T-t)); xx=list(product((0,1),repeat=t))
        for y,x in product(yy,xx):
            yc=sum(d*w for d,w in zip(y,Y))+yspan(t)/2
            xc=sum(d*w for d,w in zip(x,W))+sum(W[t:])/2
            inside=0
            for p in U:
                a=((X[p]-xc)/A[t-1])**2+((H[p]-yc)/V[t-1])**2
                case=(D[p][:t]==x and yh[p[0]][:T-t]==y)
                assert a!=1 and (a<1)==case
                inside+=case;ct+=1
            assert inside==2*r
    return ct
ct=0
for T,r in ((1,1),(2,1),(3,1),(4,2),(5,2),(6,1)):
    for seed in range(3):
        arr=[Q(2,3) if seed==1 else Q(1)]
        for j in range(T-1):arr.append(arr[-1]*([Q(5),Q(11,2),Q(5+j,1)][seed]))
        ct+=run(T,r,arr,seed)
amp=0
for T in (256,257,511,512,65536):
    r=(T.bit_length()-1)//8
    assert r>=1 and T>=2**(8*r) and T>=16*r*2**(4*r)
    N=2**T; n=2*r*N
    for a,b in ((2,1),(21,10),(399,100),(4,1),(55,6)):
        R=Q(a*N,b);q=R//(2*N)
        assert q*N>=R/4 and Q(q*n,R)<=r<2*r
        assert Q(q*n,4)>=Q(R*r,8)
        amp+=1
print(f'{ct} strict ellipse incidence controls; {amp} exact large-parameter amplification checks.')
