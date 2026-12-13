from fractions import Fraction as F
from itertools import product, combinations
from functools import lru_cache
import random,json
def panel(X,Y):
    P=list(product(X,Y)); N=len(P); E=list(combinations(range(N),2))
    def d(u,t): return sum((P[u][i]-P[t][i])**2 for i in range(2))
    def pay(s,u,t): return d(u,t)<d(s,t)
    axis=set()
    for s,(x,y) in enumerate(P):
        for j in (0,1):
            for sign in (-1,1):
                ts=[t for t,z in enumerate(P) if z[1-j]==P[s][1-j] and sign*(z[j]-P[s][j])>0]
                if ts: axis.add((s,min(ts,key=lambda t:d(s,t))))
    bad={}; coarse=0
    for i,x in enumerate(X):
        s=P.index((x,0)); dirs=0
        for sign in (-1,1):
            if not 0<=i+sign<len(X):continue
            a=sign*(X[i+sign]-x)
            am=sign*(x-X[i-sign]) if 0<=i-sign<len(X) else float('inf')
            for yy in (Y[0],Y[-1]):
                b=abs(yy);c=abs(sum(Y)-yy)
                T=[t for t,(tx,ty) in enumerate(P) if ty==yy and sign*(tx-x)>0]
                wrong=any(0<2*a*dx-dx**2-c**2<=2*b*c for z in X if (dx:=sign*(z-x))>0)
                if a>c and am<b:dirs+=1
                if a>c and am<b and wrong:
                    bad.setdefault(s,[]).append(T)
                else:
                    xa=P.index((X[i+sign],0));ya=P.index((x,yy))
                    assert all(any(all(not pay(s,u,z) or pay(s,u,t) for u in range(N) if u!=s) for z in (xa,ya)) for t in T)
        coarse+=bool(dirs)
    assert all(len(qs)<=2 for qs in bad.values())
    return P,E,pay,axis,bad,coarse

def compare(X,Y,W=None):
    P,E,pay,ax,bad,coarse=panel(X,Y);N=len(P)
    if W is None:W=[F(rng.randrange(13),rng.randrange(1,5)) for i in E]
    D=[(s,t) for s in range(N) for t in range(N) if s!=t]
    C=[sum(1<<q for q,(s,t) in enumerate(D) if s in (a,b) and pay(s,a+b-s,t)) for a,b in E]
    choices=[[i for i,c in enumerate(C) if c>>j&1] for j in range(len(D))]
    @lru_cache(None)
    def opt(rem):
        if not rem:return 0
        q=min((j for j in range(len(D)) if rem>>j&1),key=lambda j:len(choices[j]))
        return min(W[i]+opt(rem&~C[i]) for i in choices[q])
    def unionbits(xs):
        n=0
        for x in xs:n|=x
        return n
    axmask=unionbits(1<<D.index(st) for st in ax)
    bins=[]
    for s,qs in bad.items():
        need=unionbits(1<<D.index((s,t)) for T in qs for t in T)
        edges=[i for i,e in enumerate(E) if s in e]
        bins.append([set(U) for k in range(1, min(4,len(edges))+1) for U in combinations(edges,k) if unionbits(C[i] for i in U)&need==need])
    result=min(sum(W[i] for i in U)+opt(axmask&~unionbits(C[i] for i in U)) for Z in product(*bins) if (U:=set().union(*Z)) or not bad)
    assert result==opt((1<<len(D))-1)
    return result,opt(axmask),len(bad)

rng=random.Random(1971402)
vals=[]
for _ in range(55):
    X=sorted(F(p,rng.choice([1,2])) for p in rng.sample(range(-22,23),3))
    if len(set(X))!=3: continue
    Y=[-F(rng.randint(1,9),rng.choice([1,2])),0,F(rng.randint(1,12),rng.choice([1,2]))]
    vals.append(compare(X,Y)[2])
X=Y=[-9,0,10]
P,E,_,_,_,_=panel(X,Y);s=P.index((0,0))
free={P.index(x) for x in ((10,-9),(-9,10),(-9,0),(0,-9))}
actual,axis,k=compare(X,Y,[int(s in e and not (set(e)&free)) for e in E]); assert (actual,axis,k)==(1,0,1)
X=[F(0)]
for j in range(11): X.extend([X[-1]+F(1,2),X[-1]+F(1,2)+4**(j+2)])
X.append(X[-1]+F(1,2))
_,_,_,_,bad,coarse=panel(X,[-1,0,1]); assert not bad and coarse==22
print(json.dumps(dict(random_weighted_panels=len(vals),random_refined_exceptions=sum(vals),nine_site=[actual,axis,k],multiscale_points=3*len(X),coarse_exceptions=coarse,refined_exceptions=len(bad),gap_ratio=int(2*4**12)),sort_keys=True))
