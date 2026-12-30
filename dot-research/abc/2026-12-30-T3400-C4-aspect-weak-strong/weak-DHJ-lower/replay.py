from fractions import Fraction as Q
from itertools import product, combinations
from math import gcd
import random

def det(x,y):return x[0]*y[1]-x[1]*y[0]
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def norm(x):return dot(x,x)
def bank(m,d):
    P=list(product(range(1,m+1),repeat=d)); idx={p:i for i,p in enumerate(P)}
    lines=[]
    for mask in product((0,1),repeat=d):
        if not any(mask):continue
        fixed=[j for j in range(d) if not mask[j]]
        for val in product(range(1,m+1),repeat=len(fixed)):
            w=dict(zip(fixed,val))
            ps=[tuple(t if mask[j] else w[j] for j in range(d)) for t in range(1,m+1)]
            lines.append((mask,tuple(idx[p] for p in ps)))
    rng=random.Random(1009*m+d)
    for attempt in range(1,101):
        A=tuple(tuple(rng.randrange(1,10001) for _ in range(d)) for j in range(2))
        proj=lambda p:tuple(dot(row,p) for row in A)
        X=[proj(p) for p in P]; Xset=set(X)
        if len(Xset)!=len(P):continue
        ds={mask:proj(mask) for mask,_ in lines}
        if any(not det(v,w) for v,w in combinations(ds.values(),2)):continue
        H=1+max(abs(z) for x in X for z in x)
        L=[]
        for mask,ls in lines:
            v=ds[mask]
            h=(v[1],-v[0]); g=gcd(h[0],h[1]);h=tuple(z//g for z in h)
            c=dot(h,X[ls[0]])
            if {j for j,x in enumerate(X) if dot(h,x)==c}!=set(ls):break
            L.append((v,h,c,ls))
        if len(L)!=len(lines):continue
        ok=True
        for i,j in combinations(range(len(L)),2):
            _,h,c,_=L[i];_,k,e,_=L[j];D=det(h,k)
            if not D:
                if c==e:ok=False;break
                continue
            p=(Q(c*k[1]-e*h[1],D),Q(e*h[0]-c*k[0],D))
            if p not in Xset and any(dot(l,p)==f for _,l,f,_ in L): 
                if sum(dot(l,p)==f for _,l,f,_ in L)>2:ok=False;break
        if ok:break
    else:raise AssertionError("failed generic projection")
    a=4*H;b=Q(1,1000*H**5)
    table=0
    for v,h,c,ls in L:
        C=tuple(Q(y+z,2) for y,z in zip(X[ls[0]],X[ls[-1]]))
        for j,x in enumerate(X):
            q=sub(x,C)
            val=Q(dot(q,v)**2,a*a*norm(v))+Q(det(v,q)**2,b*b*norm(v))
            assert val<1 if j in ls else val>1
            if j not in ls:assert (dot(h,x)-c)**2>=Q(norm(h),9*H*H)
            table+=1
    pairs=parallel=triples=concurrent=0
    for i,j in combinations(range(len(L)),2):
        _,h,c,_=L[i];_,k,e,_=L[j];D=det(h,k)
        assert norm(h)<=9*H*H and norm(k)<=9*H*H
        if not D:
            assert h==k and c!=e and Q((c-e)**2,norm(h))>4*b*b
            parallel+=1;continue
        assert abs(D)<=8*H*H
        p=(Q(c*k[1]-e*h[1],D),Q(e*h[0]-c*k[0],D));pairs+=1
        for kidx in range(j+1,len(L)):
            _,l,f,_=L[kidx]
            gap=dot(l,p)-f
            if gap:
                assert Q(gap*gap,norm(l))>=Q(1,24*24*H**6)
                assert Q(gap*gap,norm(l))>(21*H*H*b)**2
                triples+=1
            else:
                assert p in Xset
                assert all(X.index(p) in L[t][3] for t in (i,j,kidx))
                concurrent+=1
    tau=None
    if len(P)<=16:
        masks=[sum(1<<j for j in L[i][3]) for i in range(len(L))]
        for k in range(len(P)+1):
            if any(all(sum(1<<j for j in S)&v for v in masks) for S in combinations(range(len(P)),k)):
                tau=k;break
    print(f"m={m} d={d} N={len(P)} lines={len(L)} attempt={attempt} H={H} strict incidences={table} parallel pairs={parallel} nonparallel pairs={pairs} nonconcurrent triples={triples} concurrent triples={concurrent} strong_tau={tau} aspect={4000*H**6}")
for m,d in ((2,3),(3,2),(3,3),(2,4)):bank(m,d)
print("PASS: exact rational congruent ellipse incidences and projected triple separation; finite controls only.")
