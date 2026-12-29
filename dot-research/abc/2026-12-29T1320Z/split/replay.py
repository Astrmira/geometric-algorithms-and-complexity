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
res=[w for w in generate() if len(w)==12 and not can_remove(w)]
left=[w for w in res if not types(w) and w!='ABCDBDAEACED'];assert len(left)==171
hit={w:split_cert(w) for w in left if split_cert(w)}
assert set(hit)==set('ABACABDEDECE ABACACDEBEDC ABACACDEBEDE ABACACDEDEBE ABACDADCEBEC ABACDCADEBED ABCBADEAEDCD ABCBADEDAECE ABCDCBAEAEDE'.split())
assert len(hit)==9
for cert in hit.values():
    for h in cert:assert len(set(h['left']))<=4 and len(set(h['right']))<=4
print(json.dumps(dict(new_universal=len(hit),certificates=hit,total_universal=4149+len(hit),remaining_positive=sorted(set(left)-set(hit))),indent=2))
