"""Integer and rational controls for the stated B4 rank/entropy obstructions."""
from fractions import Fraction as F
from math import comb, factorial
from itertools import combinations, combinations_with_replacement
from pathlib import Path
from random import Random
import sys

W=(0,4225,325,3925)
def normal(p):
    arr=[comb(3,k)*p**k*(1-p)**(3-k)*W[k] for k in range(4)]
    return [x/sum(arr) for x in arr]
def qrep(n,c,u,v):
    p=F(c,n); a=F(u,c); b=F(v,n-c)
    f=normal(p); A=1-2*a; B=1-2*b
    return F(1,2)*(1-f[1]*A*B**2-f[2]*A**2*B-f[3]*A**3)
def qdistinct(n,c,u,v):
    # Groups: C1,C0,U1,U0. Each 4-tuple lists how many selected slots came from each group.
    group=(u,c-u,v,n-c-v)
    total=odd=0
    for edge in combinations_with_replacement(range(4),3):
        occ=[edge.count(i) for i in range(4)]
        mass=W[occ[0]+occ[1]]
        for g,k in zip(group,occ):mass*=comb(g,k)
        total+=mass
        if (occ[0]+occ[2])&1:odd+=mass
    return F(odd,total)
def qbrute(n,c,u,v):
    covered=set(range(c));marks=set(range(u))|set(range(c,c+v))
    numerator=denominator=0
    for e in combinations(range(n),3):
        w=W[sum(x in covered for x in e)]
        denominator+=w
        numerator+=w*(sum(x in marks for x in e)%2)
    return F(numerator,denominator)
def cert():
    P=F(53,100)
    assert 3*F(51,100)*(1-P)**2 > F(1,3)
    assert F(325,4225)*P/(1-P)<F(1,9)
    assert F(3925,3*4225)*(P/(1-P))**2<F(1,2)
    assert sum(F(18,5)**k/factorial(k) for k in range(13))>F(73,2)
    assert (2*(F(1,3)+F(1,81)))/25-F(2,73)==F(38,147825)
    assert normal(F(13,25)) == [0,F(432,625),F(36,625),F(157,625)]
    k=0;mx=F(0);brute=0
    for n in (23,25,37,51,99):
        for c in range((51*n+99)//100,53*n//100+1):
            p=F(c,n)
            f=normal(p);C=f[1]+f[3]
            om=(C*p-f[3])/f[1]
            assert 0<=om<=1 and C>=F(9,10)
            for u in range(c+1):
                for v in range(n-c+1):
                    r,d=qrep(n,c,u,v),qdistinct(n,c,u,v)
                    delta=F(u+min(v,n-c-v),n)
                    bound=F(9,10)*(delta if 2*u<=c else F(1,2))
                    assert r>=bound and abs(r-d)<=F(9,n)
                    mx=max(mx,n*abs(r-d));k+=1
                    if n<=25 and u in (0,1,c//2,c-1,c) and v in (0,1,(n-c)//2,n-c-1,n-c):
                        assert d==qbrute(n,c,u,v);brute+=1
    print('exact planted label parity cells',k,'direct triple count cross-checks',brute,
          'max observed n * |replacement error|',mx)
    print('rational log-rate slack >= 38/147825 before label concentration')

def rank(X):
    p={}
    for a in X:
        while a:
            i=a.bit_length()-1
            if i in p:a^=p[i]
            else:p[i]=a;break
    return len(p)
def source_controls(repo):
    sys.path.insert(0,str(repo/'experiments'/'parity_weight'))
    import verify as v
    rng=Random(130523)
    for k in (0,3,5,10,50):
        E=(list(combinations(range(4),2)) if k==0 else
           [(i,(i+1)%k) for i in range(k)]+[(i+k,(i+1)%k+k) for i in range(k)]+[(i,i+k) for i in range(k)])
        small=4 if k==0 else 2*k
        n,raw=v.core(small,E)
        n,raw=v.attach_padding(n,raw)
        raw=[sum(1<<j for j in e) for e in raw]
        rho=rank(raw)
        assert len(raw)==4*n and n-rho==2*small and n<=20*small+6
        touched=8;V=rng.sample(range(n),touched)
        rows=list(raw); exchange=[]
        count=0
        for j in range(600):
            a,b=rng.sample(V,2)
            L=[i for i,r in enumerate(rows) if (r>>a&1) and not (r>>b&1)]
            R=[i for i,r in enumerate(rows) if (r>>b&1) and not (r>>a&1)]
            if not L or not R:continue
            i,j=rng.choice(L),rng.choice(R)
            exc=(1<<a)|(1<<b)
            oldrank=rank(rows)
            rows[i]^=exc;rows[j]^=exc;exchange.append(exc);count+=1
            assert rank(rows)<=oldrank+1
            assert rank(rows)<=rho+rank(exchange)
            assert all(r.bit_count()==3 for r in rows)
        span=rank(exchange);assert span<=touched-1
        print('padded source n, initial nullity, accepted local swaps, exchange dimension:',
              n,n-rho,count,span)

if __name__=='__main__':
    cert()
    source_controls(Path(sys.argv[1]).resolve())
