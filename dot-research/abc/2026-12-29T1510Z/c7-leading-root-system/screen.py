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

from pathlib import Path
root=Path(__file__).resolve().parent
neg=json.loads((root/'negative-certificates.json').read_text())
vectors=json.loads((root/'leading-vectors-1.json').read_text())+json.loads((root/'leading-vectors-2.json').read_text())
ids=json.loads((root/'leading-vector-ids.json').read_text())
assert len(vectors)==2842 and len(ids)==9824 and len(neg)==32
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
stats=Counter()
for w in generate():
 stats['total_words']+=1
 if len(w)<12:stats['shorter_universal_words']+=1;continue
 if w in neg:stats['exact_rejections']+=1;continue
 t=[F(i) for i in range(1,len(w))]
 v=vectors[ids[stats['positive_leading_vectors']]]
 ell={w[0]:F(0),w[-1]:F(1)}
 ell.update(dict(zip([a for a in 'ABCDE' if a not in ell],map(F,v))))
 assert all(0<=x<=1 for x in ell.values())
 stats['tail_order_checks']+=8
 pairs={}
 for a,b in combinations('ABCDE',2):
    z=proj(w,a,b)
    if len(z)==4:
        d=ell[z[1]]-ell[z[0]];assert d>0
        pairs[frozenset((a,b))]=(d,intervals(w,a,b,t))
        stats['strict_leading_checks']+=1
 for i,(x,y) in enumerate(zip(w,w[1:])):
    for z in 'ABCDE':
        if z in (x,y):continue
        X=pairs.get(frozenset((x,z)));Y=pairs.get(frozenset((y,z)))
        if X and Y:
            mX,MX=bounds(X[1],t[i]);mY,MY=bounds(Y[1],t[i])
            assert MY*Y[0]>=mX*X[0] and MX*X[0]>=mY*Y[0]
            stats['ratio_inequality_checks']+=2
 stats['positive_leading_vectors']+=1
assert stats['positive_leading_vectors']==9824 and stats['total_words']==16823 and stats['exact_rejections']==32
print(json.dumps(dict(stats),indent=2))
