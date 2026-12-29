#!/usr/bin/env python3
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
import json
def contract(w):return ''.join(c for i,c in enumerate(w) if i==0 or w[i-1]!=c)
def proj(w,a,b):return contract(''.join(c for c in w if c in (a,b)))
def generate():
 def rec(w):
    m=len(set(w))
    if m==5 and w[0]!=w[-1]:yield w
    for x in 'ABCDE'[:min(5,m+1)]:
        if x!=w[-1] and all(len(proj(w+x,x,y))<=4 for y in 'ABCDE' if y!=x):
            yield from rec(w+x)
 yield from rec('A')
def can_remove(w):
 return any(w.count(c)==1 for c in w) or w.count(w[0])<=2 or w.count(w[-1])<=2
def can_pocket(w):
 for x in 'ABCDE':
    ix=[i for i,c in enumerate(w) if x==c]
    if len(ix)!=2 or any(i==0 or i==len(w)-1 or w[i-1]!=w[i+1] for i in ix):continue
    i,j=ix;Q,P=w[i-1],w[j-1]
    if Q!=P and proj(w,Q,P)==Q+P+Q+P and w.index(P)>i and w.rindex(Q)<j:return True
 return False
def row(a,b,t=None):
 z=[F(0)]*20
 for c,sg in ((a,1),(b,-1)):
    k=(ord(c)-65)*4
    for j in range(4):z[k+j]+=sg*((1 if j==3 else 0) if t is None else F(t)**j)
 return z
def lc(S,w):return [sum(a*b for a,b in zip(col,w)) for col in zip(*S)]
def rank(A):
 A=[list(a) for a in A];k=0
 for j in range(len(A[0])):
    i=next((i for i in range(k,len(A)) if A[i][j]),None)
    if i is None:continue
    A[k],A[i]=A[i],A[k]
    v=A[k][j];A[k]=[x/v for x in A[k]]
    for i in range(k+1,len(A)):
        if A[i][j]:
            u=A[i][j];A[i]=[x-u*y for x,y in zip(A[i],A[k])]
    k+=1
    if k==len(A):break
 return k


from fractions import Fraction as F
import random,json
def trim(p):
    p=list(p)
    while len(p)>1 and p[-1]==0:p.pop()
    return p
def add(p,q):
    n=max(len(p),len(q));return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(n)])
def mul(p,q):
    r=[F(0)]*(len(p)+len(q)-1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):r[i+j]+=a*b
    return trim(r)
def sc(p,a):return trim([x*a for x in p])
def sub(p,q):return add(p,sc(q,-1))
def roots(*a):
    p=[F(1)]
    for x in a:p=mul(p,[-x,F(1)])
    return p
def ev(p,x):
    s=F(0)
    for a in reversed(p):s=s*x+a
    return s
def der(p):return trim([F(0)] if len(p)==1 else [a*i for i,a in enumerate(p) if i])
def rem(p,q):
    r=list(p)
    while len(r)>=len(q) and any(r):
        h=r[-1]/q[-1];d=len(r)-len(q)
        for j in range(len(q)):r[j+d]-=h*q[j]
        r=trim(r)
    return r
def sturm(p):
    assert any(p)
    S=[p]
    q=der(p)
    if not any(q):return S
    S.append(q)
    while True:
        r=sc(rem(S[-2],S[-1]),-1)
        if not any(r):break
        S.append(r)
    return S
def sg(x):return 1 if x>0 else -1 if x<0 else 0
def side(p,x,d):
    if x is None:return sg(p[-1])*(-1 if d<0 and (len(p)-1)%2 else 1)
    k=0
    while ev(p,x)==0:p=der(p);k+=1;assert any(p)
    return sg(ev(p,x))*(-1 if d<0 and k%2 else 1)
def var(S,x,d):
    z=[side(p,x,d) for p in S];return sum(a!=b for a,b in zip(z,z[1:]))

from pathlib import Path
def row_der(a,b,t=None):
    return row(a,b,t)
def neg_certificate(w,G,v,u):
    E=[row(a,b,i) for i,(a,b) in enumerate(zip(w,w[1:]),1)]
    assert min(v)>0 and lc(G,v)==lc(E,u)
    assert rank(E)==12 and rank(E+G)==16
U='ABCBDBDAEACED';V='ABCADACEBECDE'
forbidden12='ABCDBDAEACED';forbidden13='ABCDBDCAEACED'
neg_certificate(U,[row('B','A'),row('D','B'),row('D','E'),row('D','C',7),row('A','E',10)],
    [4602,2796,918,126,387],[10,-84,-135,199,417,177,73,-141,-411,180,105,-12])
neg_certificate(V,[row('B','A',2),row('A','B',6),row('C','D',7),row('E','C',8),row('C','E',11)],
    [225,168,126,70,160],[-72,105,180,-90,-180,105,56,240,120,-100,90,54])
def motif(w):
 for v in (w,w[::-1]):
    A,D=v[0],v[-1]
    for i in range(len(v)-4):
        B,C,d,b,dd=v[i:i+5]
        if d!=D or dd!=D or b!=B or len({A,B,C,D})!=4:continue
        for j in range(i+5,len(v)-4):
            a,E,aa,c,e=v[j:j+5]
            if a!=A or aa!=A or c!=C or e!=E or len({A,B,C,D,E})!=5:continue
            assert all(proj(v,x,y)==x+y+x+y for x,y in [(A,C),(C,D),(B,D),(A,E)])
            return True
 return False
W=list(generate())
assert len(W)==16823 and set(w for w in W if motif(w))=={forbidden12,forbidden13}
def canon(w):
 m={}
 for c in w:
    if c not in m:m[c]='ABCDE'[len(m)]
 return ''.join(m[c] for c in w),m
assert canon(U[::-1])[0]=='ABCDBDAEAECED' and canon(V[::-1])[0]==V
P={U:[proj(U,a,b) for a,b in combinations('ABCDE',2)], V:[proj(V,a,b) for a,b in combinations('ABCDE',2)]}
assert all(len(s)<=4 for q in P.values() for s in q)
cert=json.loads((Path(__file__).resolve().parent/'positive-certificates.json').read_text())
counts=Counter()
for w,z in cert.items():
 assert w in (U,V)
 t=list(map(F,z['times']))
 assert all(x<y for x,y in zip(t,t[1:]))
 assert [F(y-x)*(sum(z['gaps']))/2 for x,y in zip(t,t[1:])]==list(map(F,z['gaps']))
 q=list(map(F,z['coefficients']));p={'A':[F(0)]};p.update({c:trim(q[4*i:4*i+4]) for i,c in enumerate('BCDE')})
 for rev in (False,True):
    if rev:
        w,m=canon(w[::-1]);t=[-x for x in t[::-1]]
        p={m[c]:[x*(-1)**i for i,x in enumerate(a)] for c,a in p.items()}
    E=[row(a,b,t[i]) for i,(a,b) in enumerate(zip(w,w[1:]))]
    assert rank(E)==12
    for tail,direction in ((w[0],-1),(w[-1],1)):
        for c in p:
            if c!=tail:
                dd=sub(p[tail],p[c]);assert len(dd)==4 and direction*dd[3]>0
                counts['strict_tail_leading']+=1
    for i,(a,b) in enumerate(zip(w,w[1:])):
        x=t[i];assert ev(p[a],x)==ev(p[b],x) and ev(der(sub(p[b],p[a])),x)>0
        assert all(ev(p[a],x)>ev(p[c],x) for c in p if c not in (a,b))
        counts['switches']+=1
    ts=[None]+t+[None]
    for i,a in enumerate(w):
        l,r=ts[i],ts[i+1];x=r-1 if l is None else l+1 if r is None else (l+r)/2
        for b in p:
            if b==a:continue
            d=sub(p[a],p[b]);assert ev(d,x)>0
            S=sturm(d);assert var(S,l,1 if l is not None else -1)==var(S,r,-1 if r is not None else 1)
            counts['sturm']+=1
            if l is None or r is None:counts['tails']+=1
    counts['positive_banks']+=1
# Independently varied choices of timing inequalities and weak root inequalities.
rng=random.Random(131312)
def between(x,y):return x+(y-x)*F(rng.randint(1,99),100)
def increments(n):
    t=[F(rng.randint(-30,30))]
    for _ in range(n-1):t.append(t[-1]+rng.choice([F(1,17),F(1,3),F(1),F(10),F(101)]))
    return t
for k in range(2000):
    # Block switches s,p,r1,hL,hR,e2,q,z.
    s,p,r1,hL,hR,e2,q,z=increments(8)
    a=s-rng.choice([F(0),F(1),F(19)]);r=between(s,p) if k%2 else p
    u=hL+(hR-hL)*F(k%5,5);b=hR-(hR-hL)*F(k%3,3)
    d=z+rng.choice([F(0),F(1),F(19)]);sigma=between(q,z) if k%3 else q
    L=(p-s)*(u-s)*(d-s)/((r-s)*(r1-s)*(hL-s))
    M=(z-a)*(z-b)*(z-q)/((z-hR)*(z-e2)*(z-sigma))
    assert L>(d-a)/(hL-a) and M>(d-a)/(d-hR)
    assert (L-1)*(M-1)>1;counts['motif_ratio_controls']+=1
    # Modified block s,p0,r0,r1,hL,hR,e2,q,z.
    s,p0,r0,r1,hL,hR,e2,q,z=increments(9)
    a=s-rng.choice([F(0),F(1),F(19)]);p=between(p0,r0) if k%2 else p0
    u=hL+(hR-hL)*F(k%5,5);b=hR-(hR-hL)*F(k%3,3)
    d=z+rng.choice([F(0),F(1),F(19)]);sigma=between(q,z) if k%3 else q
    L=(p-s)*(u-s)*(d-s)/((r0-s)*(r1-s)*(hL-s))
    M=(z-a)*(z-b)*(z-q)/((z-hR)*(z-e2)*(z-sigma))
    if (p0-s)*(hR-s)>=(r0-s)*(r1-s):
        assert L>1 and M>1 and (L-1)*(M-1)>1;counts['modified_basic_obstruction_checks']+=1
    if (p0-s)*(u-s)*(hR-s)>=(r0-s)*(r1-s)*(hL-s):
        assert L>1 and M>1 and (L-1)*(M-1)>1;counts['modified_strong_obstruction_checks']+=1
print(json.dumps(dict(counters=counts,negative_identities=2,identity_coefficients=40,switch_ranks=[12,12],stack_ranks=[16,16],forbidden_motif_words=[forbidden12,forbidden13],family_size=len(W),pair_projections=P),indent=2))
