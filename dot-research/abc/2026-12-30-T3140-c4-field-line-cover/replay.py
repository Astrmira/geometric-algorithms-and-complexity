from fractions import Fraction as Q
from itertools import product
import random

def cover(p,L):
    return len({(x,(a*x+b)%p) for a,b in L for x in range(p)})==p*p

def poly_mul_root(poly,a,p):
    out=[0]*(len(poly)+1)
    for i,v in enumerate(poly):
        out[i]=(out[i]-a*v)%p
        out[i+1]=(out[i+1]+v)%p
    return out

def comps(n,total,cap):
    if n==0:
        if total==0:yield ()
        return
    for i in range(min(cap,total)+1):
        for rest in comps(n-1,total-i,cap):yield (i,)+rest

exhaust=coverbanks=lead=sharp=0
for p in [2,3]:
    L=list(product(range(p),repeat=2))
    for mask in range(1<<len(L)):
        xs=[q for i,q in enumerate(L) if mask>>i&1]
        if cover(p,xs):
            assert len(xs)>=p+len({a for a,b in xs})-1
            coverbanks+=1
        exhaust+=1
for p in [2,3,5,7]:
    for L in range(p,2*p-1):
        for counts in comps(p,L,p):
            K=sum(c>0 for c in counts)
            if L>=p+K-1:continue
            h=[1]
            for a,k in enumerate(counts):
                for _ in range(k):h=poly_mul_root(h,a,p)
            assert any(h[j] for j in range(L-p+1,p))
            lead+=1
    for K in range(1,p+1):
        lines=[(0,b) for b in range(p)]+[(a,0) for a in range(1,K)]
        assert len(lines)==p+K-1 and cover(p,lines)
        sharp+=1
    if p>=3:
        lines=[(0,b) for b in range(1,p)]
        for x in range(p):
            a=1+x%(p-1)
            lines.append((a,-a*x%p))
        assert cover(p,lines) and len(set(lines))==2*p-1
        assert len({a for a,b in lines})==p and all(sum(a==j for a,b in lines)<p for j in range(p))
        sharp+=1

def gap(xs):
    z=sorted(set(x%1 for x in xs))
    return max(b-a for a,b in zip(z,z[1:]+[z[0]+1]))

def circdist(x):
    x%=1
    return min(x,1-x)

rg=random.Random(72917)
phasebanks=chambers=grid_lines=exact_integrals=fieldpoints=0
for p in [2,3,5,7,11,17]:
    stocks=[[Q(rg.randrange(0,121),121) for _ in range(p)] for j in range(7)]
    if p==2:stocks.append([Q(0),Q(1,4)])
    if p==3:stocks.append([Q(0),Q(1,2),Q(1,2)])
    for al in stocks:
        G=max(gap([a-Q(m*i,p) for i,a in enumerate(al)]) for m in range(p))
        assert G>=Q(1,p)
        h=Q(1,p);ev={Q(0),h}
        for a in al:
            ev.add((a-G/2)%h);ev.add((a+G/2)%h)
        ev=sorted(ev);I=Q(0)
        for lo,hi in zip(ev,ev[1:]):
            if hi==lo:continue
            u=(lo+hi)/2;lines=[]
            for i,a in enumerate(al):
                ks=[k for k in range(p) if circdist(u+Q(k,p)-a)<=G/2]
                assert ks
                lines.extend(((-i)%p,k) for k in ks)
            assert len(set(lines))==len(lines) and len(lines)>=2*p-1 and cover(p,lines)
            I+=(hi-lo)*len(lines)
            chambers+=1;grid_lines+=len(lines);fieldpoints+=p*p
        assert I/h==p*p*G and p*p*G>=2*p-1
        exact_integrals+=1;phasebanks+=1
print('actual exhaustive small field line systems',exhaust,'cover systems',coverbanks,'leading missing-root pattern controls',lead,'actual sharp field covers',sharp)
print('actual uniform-prime geometric phase banks',phasebanks,'exact grid event chambers',chambers,'real field lines',grid_lines,'covered field points',fieldpoints,'exact shifted-grid integrals',exact_integrals,'ALL PASS')
