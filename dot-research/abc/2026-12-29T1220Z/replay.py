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
W='ABCDBDAEACED'
words=list(generate());hist=Counter(map(len,words));assert len(words)==len(set(words))==16823
assert [hist[i] for i in range(5,18)]==[1,9,56,258,871,2120,3652,4321,3373,1645,458,58,1]
assert all(can_remove(w) for w in words if len(w)<=11)
res=[w for w in words if len(w)==12 and not can_remove(w)]
assert len(res)==268
assert sum(can_pocket(w) for w in res)==21 and W in res and not can_pocket(W)
P=[proj(W,a,b) for a,b in combinations('ABCDE',2)]
assert P==['ABA','ACAC','ADAD','AEAE','BCBC','BDBD','BE','CDCD','CECE','DED']
L=[row(a,b,i) for i,(a,b) in enumerate(zip(W,W[1:]),1)]
G=[row('B','A'),row('D','C',4),row('B','D',F(29,6)),row('A','C',F(13,2)),row('A','E',F(17,2)),row('D','E')]
v=[2925,140,7128,128,1080,1335]
u=[10,-145,-320,-1663,5620,-35,-280,-1235,208,115,-10]
assert min(v)>0 and lc(G,v)==lc(L,u)
assert rank(L)==11 and rank(L+G)==16
assert rank([[x for x in r[4:]] for r in L+G])==16
print(json.dumps(dict(word=W,projections=P,total_words=len(words),histogram=dict(sorted(hist.items())),residue_12=len(res),pocket_removable_12=sum(can_pocket(w) for w in res),certificate_coefficients_checked=20,switch_rank=rank(L),stacked_rank=rank(L+G),positive_weights=v,switch_combination=u),indent=2))
