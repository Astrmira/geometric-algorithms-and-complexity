"""Reduced exhaustive and exact integer checks; not asymptotic proofs."""
from math import isqrt,gcd
from collections import defaultdict
def run():
    tests=wraps=even=0
    for P in range(1,8):
        for word in range(1,1<<P):
            a=word.bit_count()
            for start in (0,1,221,2**75+155):
                for p,D,m in [(3,6,8),(4,6,4),(2,7,16)]:
                    N=59
                    sel=lambda x: word>>(x%P)&1
                    end=start
                    num=0
                    while num<N:
                        num+=sel(end)
                        end+=1
                    assert (end-start)*a <= N*P+P*a
                    cycle=1<<(p+D)
                    assert end-start<=cycle
                    wraps+=start//cycle!=(end-1)//cycle
                    even+=P%2==0 and a==1
                    groups=defaultdict(list)
                    for x in range(start,end):
                        q=x%cycle
                        groups[q%(1<<p),(q>>p)//m].append(x)
                    lost=total=0
                    for xs in groups.values():
                        if len(xs)<m:
                            lost+=len(xs)
                            continue
                        assert all(x==xs[0]+(i<<p) for i,x in enumerate(xs))
                        t=P//gcd(P,1<<p)
                        assert all(sel(x)==sel(x+(t<<p)) for x in xs)
                        total+=sum(map(sel,xs))
                    assert lost<=2*m*(1<<p) and N-lost<=total<=N
                    tests+=1
    print('periodic projections',tests,'wraps',wraps,'even singleton masks',even)
    for q in range(1,100001):
        z=isqrt(2*q*q)
        assert min(abs(y*y-2*q*q) for y in (z,z+1))>=1
        assert z+1<=2*q
    print('conjugation bounds',100000)
    # Number of offending counts after the independent comparison.
    # Upper bound log2 entropy + conditioning vs (e/4)^sum, e/4<2^-1/2.
    for b in range(32,201,2):
        H=1<<b
        d=64
        n=H**(8*d)
        bill=(3*b+2)*(n//H**3)+8*b*d+1+2*(1<<(4*b*d-b//2))
        assert 4*bill<n//(H**2*isqrt(H))
    print('large family entropy controls',85)
if __name__=='__main__':
    run()
