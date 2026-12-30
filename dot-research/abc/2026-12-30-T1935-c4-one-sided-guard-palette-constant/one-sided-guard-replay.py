from pathlib import Path
from fractions import Fraction as F
from itertools import combinations
from random import Random
from math import factorial,comb
ns={'__file__':str(Path(__file__).with_name('higher-subset-replay.py'))};exec(Path(ns['__file__']).read_text().split('\nfor d,n,kk in ')[0],ns)
sub=ns['sub'];dot=ns['dot'];affdet=ns['affdet'];verify_core=ns['verify_core'];verify=ns['verify']

def run(d,k,ng,nu):
    n=ng+nu;rng=Random(20261230+100*d+n)
    if d==2:
        xx=[(2*n*n+1)*i+i*i for i in range(1,n+1)];core=[(x,x*x) for x in xx]
    else:core=[tuple(rng.randrange(1,10**7) for _ in range(d)) for _ in range(n)]
    forest,_=verify_core(core);M=max(abs(a-b) for p in core for q in core for a,b in zip(p,q));C=2*(d+1)**3;K=d*factorial(d)*M**(d-1);B=(d+1)**2+C*d*M
    delta=F(1,16*K*K*B);assert delta*B==F(1,16*K*K)
    H=10**5;L=4*d*(d+1)*H;S=delta.denominator*L
    P=[tuple(x*S for x in p) for p in core];count=comb(n,d+1);gnom=[tuple(int(j==i) for j in range(d)) for i in range(d)]+[(-1,)*d]
    for p in core[:ng]:
        for g in gnom:
            while True:
                off=tuple(rng.randrange(-H,H+1) for _ in range(d));assert 4*(d+1)**2*dot(off,off)<L*L
                G=tuple(gj*L+oj for gj,oj in zip(g,off));assert dot(G,G)<(d+1)**2*L*L
                q=tuple(x*S+gj for x,gj in zip(p,G))
                if all(affdet(old+(q,)) for old in combinations(P,d)):break
            count+=comb(len(P),d);P.append(q)
    N=len(P);assert N==(d+2)*ng+nu and count==comb(N,d+1)
    target=comb(n,k)-comb(nu,k);assert target==sum(any(x<ng for x in Cc) for Cc in combinations(range(n),k))
    print(f'one-sided d={d} k={k} guarded={ng} unguarded={nu} N={N} forests={forest} affine={count} designated={target} lower={(target+comb(d,k)-1)//comb(d,k)} delta_bits={delta.denominator.bit_length()} PASS',flush=True)
    verify(P,S,k)

for d,k,ng,nu in [(2,2,2,6),(2,2,3,9),(2,2,4,12),(3,3,2,4),(4,4,2,4)]:run(d,k,ng,nu)
