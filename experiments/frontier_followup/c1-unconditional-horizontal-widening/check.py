from fractions import Fraction as F
from itertools import product
from collections import defaultdict,Counter
from random import Random
R=Random(98911)
nc=0
for n in range(1,8):
    for pairs in product(range(4),repeat=n):
        act=[s//2 for s in pairs]
        skip=[s%2 for s in pairs]
        clock=[sum(act[:i])+sum(skip[i:]) for i in range(n+1)]
        for i in range(n):
            assert clock[i+1]-clock[i]==act[i]-skip[i]
            for j in range(i+1,n+1):
                for h in (1,2,3):
                    if clock[j]-clock[i]>=h:
                        assert {clock[k+1]%h for k in range(i,j) if act[k] and not skip[k]}==set(range(h))
                        nc+=1
print("all upward clock intervals",nc)
def binof(p):
    z=p.numerator.bit_length()-p.denominator.bit_length()
    return z-(p<2**z if z>=0 else p*2**(-z)<1)
def pre(x,d):return x>>(N-d)
m=vcount=0
for N in range(1,8):
 for _ in range(30):
    W=[R.randrange(16)**3 for i in range(2**N)]
    if sum(W)==0:continue
    mass=[F(x,sum(W)) for x in W]
    active=[i for i,x in enumerate(mass) if x]
    law=[]
    for d in range(N+1):
        freq=Counter()
        for x in active:freq[pre(x,d)]+=mass[x]
        law.append(freq)
    Z={x:binof(mass[x]) for x in active}
    Q=[]
    for d in range(N+1):
        pred=defaultdict(Counter)
        for x in active:
            p=pre(x,d)
            pred[p][Z[x]]+=mass[x]/law[d][p]
        Q.append(pred)
    def discrepancy(c,f,x):
        return sum((Q[c][pre(x,c)][k]-Q[f][pre(x,f)][k])**2 for k in Q[c][pre(x,c)])
    E=[sum(mass[x]*sum(y*y for y in Q[d][pre(x,d)].values()) for x in active) for d in range(N+1)]
    assert E[-1]==1
    for d in range(N):
        assert sum(mass[x]*discrepancy(d,d+1,x) for x in active)==E[d+1]-E[d]
        m+=1
    rho=F(1,5);sig=F(1,3)
    for c in range(N):
        f=R.randrange(c+1,N+1)
        err=Counter();skip=Counter()
        for x in active:
            z=pre(x,c);z1=pre(x,f)
            bins=[k for k,p in Q[c][z].items() if p>=rho]
            err[z]+=mass[x]*discrepancy(c,f,x)
            if any(Q[f][z1][k]<rho/2 for k in bins) or mass[x]<law[f][z1]*sig**2/2**(N-f):
                skip[z]+=mass[x]
            else:
                for k in bins:
                    assert mass[x]>=sig**2/F(2**(N-f+1)*F(2)**(-k-1))
                    vcount+=1
        for z,p in law[c].items():
            if err[z]<=p*rho**2*sig**2/4:
                assert skip[z]<=p*2*sig**2
print('martingale identities',m,'significant-bin transfers',vcount)
for n in range(32,101):
    e=F(1,n);s=e**2
    for l in range(1,30):
        L=128*2**l/s**5
        assert 8/(e*L)*2**(l+3)/(s**2*e)<=e
        assert (1-e)*e*L/2-e*L/8-1>e*L/8
print("tower crossing guards passed")
