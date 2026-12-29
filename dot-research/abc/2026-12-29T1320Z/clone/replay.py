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

from collections import defaultdict
def types(w):
    valid=set()
    for v in (w,w[::-1]):
        for X in 'ABCDE':
            ix=[i for i,c in enumerate(v) if c==X]
            if len(ix)!=2 or any(i in (0,len(v)-1) for i in ix):continue
            ns={v[j] for i in ix for j in (i-1,i+1)}
            if len(ns)!=2:continue
            Q,P=sorted(ns,key=v.index)
            if proj(v,Q,P)!=Q+P+Q+P:continue
            runs={};k=-1;prev=None
            for i,c in enumerate(v):
                if c not in (Q,P):continue
                if c!=prev:k+=1;prev=c
                runs[i]=k
            ty=[]
            for i in ix:
                l,r=runs[i-1],runs[i+1]
                assert r in (l,l+1)
                ty.append(('p' if l==r else 'b')+str(l))
            pair=','.join(ty)
            if pair in ('p0,p3','b0,p3','p0,b2','b0,b2','b0,p1'):valid.add(pair)
    return valid

def split_cert(w):
    hits=[]
    for rev in range(2):
        u=w[::-1] if rev else w
        for X in 'ABCDE':
            ix=[i for i,c in enumerate(u) if c==X]
            if len(ix)!=2 or any(i==0 or i==len(u)-1 or u[i-1]!=u[i+1] for i in ix):continue
            i,j=ix;Q,P=u[i-1],u[j-1]
            if Q==P or proj(u,Q,P)!=Q+P:continue
            for k in range(i+1,j):
                Z=u[k]
                if Z in (X,Q,P):continue
                a=set(u[:k+1])-set(X);b=set(u[k:])-set(X)
                if a&b!={Z} or Q not in a or P not in b:continue
                if proj(u[k:],Z,P)==Z+P+Z+P and u.rindex(Z)<j:
                    hits.append(dict(reversed=bool(rev),deleted=X,Q=Q,P=P,connector=Z,split_index=k,left=contract(u[:k+1].replace(X,'')),right=contract(u[k:].replace(X,''))))
    return hits

from itertools import combinations,product

def variation(v):return sum(a!=b for a,b in zip(v,v[1:]))
def possible(w,d):
    m=len(w)-1;bad=0;supports=0;checked=0
    for k in range((3*(d+2)+1)//2,m+1):
      for I in combinations(range(m),k):
        D={a:[(j,1 if w[i]==a else -1) for j,i in enumerate(I) if w[i]==a or w[i+1]==a] for a in set(w)}
        if any(0<len(v)<d+2 for v in D.values()):continue
        supports+=1
        for s0 in product((-1,1),repeat=k-1):
            s=(1,)+s0;checked+=1
            if variation(s)<d-1:continue
            if all(not v or variation([s[j]*sign for j,sign in v])>=d+1 for v in D.values()):bad+=1
    return bad,supports,checked

def gen4():
    def visit(w):
        if len(set(w))==4 and w[0]!=w[-1]:yield w
        for c in 'ABCD'[:min(4,len(set(w))+1)]:
            if c!=w[-1] and all(len(proj(w+c,c,d))<=4 for d in 'ABCD' if d!=c):
                yield from visit(w+c)
    yield from visit('A')
def canon(w):
    m={}
    for c in w:
        if c not in m:m[c]='ABCD'[len(m)]
    return ''.join(m[c] for c in w)
def merge(w,X,Y):
    v=contract(w.replace(X,Y))
    if v[0]==v[-1] or len(set(v))!=4:return None
    if any(len(proj(v,a,b))>4 for a,b in combinations(set(v),2)):return None
    return canon(v)
def projection_strict(v):
    return all(len(proj(v,a,b))==4 for a in (v[0],v[-1]) for b in v if b!=a)
W4=list(gen4());assert len(W4)==491
rankstats=Counter()
for v in W4:
    k,s,p=possible(v,3)
    assert k==0,(v,k)
    rankstats['words']+=1;rankstats['incidence_supports']+=s;rankstats['signed_assignments']+=p
res=[w for w in generate() if len(w)==12 and not can_remove(w)]
left=[w for w in res if not types(w) and not split_cert(w) and w!='ABCDBDAEACED']
assert len(left)==162
special=set('ABACACBDBDC ABCBCADADCD ABACADBDCD ABACADCDBD ABACABDBDCD ABACACDBDCD ABACACDCDBD ABACACDBDC ABCBADADCD ABACDADCBC ABACDCADBD ABACDCDADBD ABACADADCBC'.split())
cache={}
merges={}
projW=set();quadW=set();explicitW=set()
for w in left:
    found=[]
    for X in 'ABCDE':
        if X in (w[0],w[-1]):continue
        for Y in 'ABCDE':
            if X==Y:continue
            v=merge(w,X,Y)
            if not v:continue
            assert v in W4
            if v not in cache:
                cache[v]=possible(v,2) if len(v)<=10 else (1,0,0)
            a=projection_strict(v)
            b=cache[v][0]==0
            c=v in special
            if a:projW.add(w)
            if b:quadW.add(w)
            if c:explicitW.add(w)
            if a or b or c:found.append(dict(X=X,Y=Y,old_word=v,projection=a,quadratic_rank=b,explicit=c))
    assert found,w
    merges[w]=min(found,key=lambda x: (not x['projection'],not x['quadratic_rank'],x['old_word']))
assert len(projW)==136 and len(quadW)==90 and len(projW|quadW)==141
assert len(set(left)-(projW|quadW))==21
assert set(left)-(projW|quadW)<=explicitW
assert not any(merge('ABCDBDAEACED',X,Y) for X in 'BCE' for Y in 'ABCDE' if Y!=X)
qstats=Counter()
for v,r in cache.items():
    if len(v)<=10:
      qstats['tested_words']+=1;qstats['rank_certified_words']+=(r[0]==0);qstats['incidence_supports']+=r[1];qstats['signed_assignments']+=r[2]
print(json.dumps(dict(cubic_rank=rankstats,quadratic_rank=qstats,residual=len(left),projection_covered=len(projW),quadratic_rank_covered=len(quadW),combined_tests=len(projW|quadW),explicit_needed=len(set(left)-(projW|quadW)),cloning_covered=len(merges),merge_witnesses=merges),separators=(',',':')))
