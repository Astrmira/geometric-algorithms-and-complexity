from fractions import Fraction as F
from random import Random
from collections import Counter,defaultdict
R=Random(400)
counts=[0]*5
def powers(m):return [1<<i for i in range(m.bit_length())]
def classes(m,P):
    pay=Counter()
    C={}
    for d in powers(m):
        for i in P:
            if i<=d:continue
            g=max([a for a in range(1,d+1) if i-a in P]+[0])
            b=max(powers(min(d,1+g)));q=d//b
            p=((i-1)//b)*b+1
            assert i-g in P and i-g<=p
            C[d,i]=(q,p,i-g)
            if q>=4:pay[q]+=q
    assert max(pay.values(),default=0)<=8*m
    counts[0]+=1
    return C
for m in range(1,13):
    for mask in range(1,2**m):
        classes(m,{i+1 for i in range(m) if mask>>i&1})
for m in [8,17,63,129,257]:
    for _ in range(4):
        P=[{i for i in range(1,m+1) if R.random()<prob} for prob in [1,.9,.45,.2,.07,.01]]
        r=sorted(R.sample(range(1,10*m),m))
        C=[classes(m,A) for A in P]
        T=defaultdict(list)
        for u,T0 in enumerate(C):
            for (d,i),(q,p,v) in T0.items():T[d,q,p].append((i,u,v))
        for coef in [-20,0,r[m//3]**2,r[0]*r[1],r[-1]**2*10]:
            f=[None]+[F(x*x+coef,2*x) for x in r]
            j=min(range(1,m+1),key=f.__getitem__)
            scores=[F(R.randrange(-50,25*m),2) for _ in P]
            prev=set()
            for a in sorted(range(1,m+1),key=lambda i:(f[i],i)):
                prev.add(a)
                assert max(prev)-min(prev)+1==len(prev)
                for score in scores:
                    if sum(x<score for x in f[1:])>=len(prev):
                        assert all(f[z]<score for z in prev)
                counts[1]+=1
            cnt=Counter()
            for (d,q,p),T0 in T.items():
                band=[(i,u,v) for i,u,v in T0 if 2*d<=i-j<4*d]
                if not band:continue
                cnt[d,q]+=1
                for i,u,v in T0:
                    assert j<=v<=p<=i and f[v]<=f[p]<=f[i]
                    if scores[u]>f[p]:assert scores[u]>f[v];counts[2]+=1
                    counts[3]+=1
                for i,u,v in band:
                    if scores[u]>f[i]:assert scores[u]>f[p];counts[4]+=1
            assert all(x<=4*q for (d,q),x in cnt.items())
assert all(counts)
print('column budgets, common blocks, valid projected hits, guard comparisons, band hits:',*counts)
