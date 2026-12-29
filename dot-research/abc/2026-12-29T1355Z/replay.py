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
root=Path(__file__).resolve().parent
neg=json.loads((root/'negative-certificates.json').read_text())
pos=json.loads((root/'positive-certificates.json').read_text())
def intervals(w,a,b,t):
 ix=[i for i,c in enumerate(w) if c in(a,b)]
 return [(t[i],t[j-1]) for i,j in zip(ix,ix[1:]) if w[i]!=w[j]]
def bounds(I,s):
 lo=F(1);hi=F(1)
 for a,b in I:
    assert a<=b
    lo*=0 if a<=s<=b else min(abs(s-a),abs(s-b))
    hi*=max(abs(s-a),abs(s-b))
 return lo,hi
def delta(a,b):
 z=[F(0)]*5;z[ord(a)-65]-=1;z[ord(b)-65]+=1;return z
def forced(w,a,b):
 v=proj(w,a,b);assert len(v)==4
 return delta(v[0],v[1]),intervals(w,a,b,[F(i) for i in range(1,len(w))])
def getrow(w,desc):
 typ=desc[0]
 if typ=='strict':
    a,b=desc[1];assert proj(w,a,b)==a+b+a+b
    return delta(a,b),True
 if typ=='tail':
    a,b=desc[1:];assert a==w[0] or b==w[-1]
    return delta(a,b),False
 assert typ=='ratio'
 i,x,y,z,m,M=desc[1:];assert {x,y}=={w[i-1],w[i]}
 dx,IX=forced(w,x,z);dy,IY=forced(w,y,z)
 mx,MX=bounds(IX,F(i));my,MY=bounds(IY,F(i))
 assert mx==F(m)>0 and MY==F(M)
 return [MY*b-mx*a for a,b in zip(dx,dy)],False
words=list(generate());assert len(words)==16823
assert set(neg)<=set(words)
stat=Counter()
for w,(desc,weights,nstrict) in neg.items():
 rows=[];strict=0
 for r in desc:
    z,s=getrow(w,r);rows.append(z);strict+=s
 assert strict==nstrict>0 and min(weights)>0
 assert all(v==0 for v in lc(rows,weights))
 assert rank(rows)==4 and len(rows)==5
 stat['negative_banks']+=1;stat['negative_rows']+=len(rows);stat['strict_rows']+=strict;stat['coefficient_identities']+=5
stat['rank4_negative_banks']=stat['negative_banks']
assert stat['negative_banks']==32
def canon(w):
 m={}
 for c in w:
    if c not in m:m[c]='ABCDE'[len(m)]
 return ''.join(m[c] for c in w),m
def check_positive(w,t,p):
 E=[row(a,b,t[i]) for i,(a,b) in enumerate(zip(w,w[1:]))]
 assert rank(E)==len(w)-1
 for tail,dir in ((w[0],-1),(w[-1],1)):
    for c in p:
        if c==tail:continue
        dd=sub(p[tail],p[c]);assert len(dd)==4 and dir*dd[3]>0
        stat['strict_cubic_tail_gaps']+=1
 for i,(a,b) in enumerate(zip(w,w[1:])):
    x=t[i];assert ev(p[a],x)==ev(p[b],x) and ev(der(sub(p[b],p[a])),x)>0
    assert all(ev(p[a],x)>ev(p[c],x) for c in p if c not in (a,b))
    stat['switches']+=1
 z=[None]+t+[None]
 for i,a in enumerate(w):
    l,r=z[i],z[i+1];x=r-1 if l is None else l+1 if r is None else (l+r)/2
    for b in p:
        if b==a:continue
        d=sub(p[a],p[b]);assert ev(d,x)>0
        S=sturm(d);assert var(S,l,1 if l is not None else -1)==var(S,r,-1 if r is not None else 1)
        stat['sturm']+=1
        if l is None or r is None:stat['tails']+=1
 stat['positive_banks']+=1
C=set()
for w,z in pos.items():
 assert w in neg
 t=list(map(F,z['times']))
 assert [F(y-x)*sum(z['gaps'])/2 for x,y in zip(t,t[1:])]==list(map(F,z['gaps']))
 q=list(map(F,z['coefficients']));p={'A':[F(0)]};p.update({c:trim(q[4*i:4*i+4]) for i,c in enumerate('BCDE')})
 check_positive(w,t,p);C.add(w)
 v,m=canon(w[::-1]);C.add(v);assert v in neg
 pp={m[c]:[x*(-1)**i for i,x in enumerate(a)] for c,a in p.items()}
 check_positive(v,[-x for x in t[::-1]],pp)
assert len(pos)==18 and len(C)==30 and set(neg)-C=={'ABCDBDAEACED','ABCDBDCAEACED'}
print(json.dumps(dict(controls=stat,negative_histogram=dict(Counter(map(len,neg))),positive_orbits=len(pos),timing_dependent=len(C),all_schedule_forbidden=sorted(set(neg)-C)),indent=2))
