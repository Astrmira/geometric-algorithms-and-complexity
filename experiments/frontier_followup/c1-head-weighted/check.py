from random import Random
from collections import defaultdict
from itertools import product
rng=Random(85803)
def bits(n):return ''.join(rng.choices('01',k=n))
def hit(p,q):
    i,x,y,w=p
    a,s,t,l,r=q
    return l<=i<=r and i>a and x[a:i]==s[a:i] and y==t[:len(y)]
nexc=ntog=nsub=0
for L in (3,4,5,6):
    ell=5
    d=L+ell
    P=[]
    for _ in range(240):
        i=ell+rng.randint(1,L)
        P.append((i,bits(i),bits(d-i),2**rng.randrange(12)))
    P+=P[:30]
    def symbol(j):
        i,x,y,_=P[j]
        return (i,x[ell:],y)
    pool=defaultdict(lambda:defaultdict(set))
    for j,(i,x,y,w) in enumerate(P):
        for a in range(ell+1):
            pool[x[a:ell]][symbol(j)].add(j)
    assert sum(sum(P[j][3] for ids in X.values() for j in ids) for X in pool.values())==(ell+1)*sum(p[3] for p in P)
    tests={}
    for _ in range(90):
        l,r=sorted([ell+rng.randint(1,L),ell+rng.randint(1,L)])
        if rng.randrange(2)==1:l,r=ell+1,d
        sig=(bits(L),bits(L),l,r)
        for Q in pool:
            if rng.random()<.4:
                a=ell-len(Q)
                tests[Q,sig]=(a,bits(a)+Q+sig[0],sig[1]+bits(ell),l,r)
    exceptional=defaultdict(set)
    seen={}
    for (Q,sig),q in tests.items():
        path=[]
        for U,ids in pool[Q].items():
            if not hit(P[min(ids)],q):continue
            assert all(hit(P[j],q) for j in ids)
            path.append(U)
            extra=[Q[b:] for b in range(1,len(Q)+1) if pool[Q[b:]][U]-ids]
            reps=[R for R in extra if (R,sig) in tests]
            if not reps:
                exceptional[sig,U].add(frozenset(ids))
                nexc+=1
            else:
                mark=min(pool[extra[0]][U]-ids)
                assert not hit(P[mark],q)
                for R in reps:
                    qr=tests[R,sig]
                    assert hit(P[mark],qr)
                    for V,Vids in pool[Q].items():
                        if Vids:
                            p=P[min(Vids)]
                            assert hit(p,q)==hit(p,qr)
                    ntog+=1
        path.sort()
        for i in range(len(path)):
            for j in range(i,len(path)):
                key=Q,path[i],path[j]
                assert seen.setdefault(key,path[i:j+1])==path[i:j+1]
                nsub+=1
    for sets in exceptional.values():
        assert sum(map(len,sets))==len(set().union(*sets))
assert min(nexc,ntog,nsub)>0
print('exceptional',nexc,'ancestor toggles',ntog,'subpaths',nsub)
from math import log2,ceil
from fractions import Fraction as F
for p in range(4,20):
    L=2**p
    D=F(L,p)
    A=ceil(log2(2*p))
    for w in range(1,101):
        hs=[F(2)**j/14 for j in range(-60,40)]
        assert sum(h for h in hs if w>=h/D)<=2*D*w
        assert sum(h/(2*L)<=w<h/D for h in hs)<=A+1
print('price checks',1600)
