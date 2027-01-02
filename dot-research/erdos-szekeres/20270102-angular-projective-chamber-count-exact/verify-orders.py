#!/usr/bin/env python3
"""Exact child/parent directional wall arrangement controls in positive determinant 2x2 cone."""
from fractions import Fraction as F
from math import comb
import itertools,random,json,hashlib
from pathlib import Path
R=random.Random(202701020430)
def cr(a,b,c,d):return F((a-c)*(b-d),(a-d)*(b-c))
def generic(P,Q):return not ({cr(*a) for a in itertools.permutations(P,4)}&{cr(*b) for b in itertools.permutations(Q,4)})
def exact(P,Q):
 m,n=len(P),len(Q);W=list(itertools.product(range(m),range(n)));prefix=[];splits=[];cnt=0;N=len(W);words=set();records=[];word_to_merge={};merge_to_word={}
 for i,j in W:
  # A q_j=p_i representative: A'= [[1,b],[0,c]], c>0 in positively oriented (q_j,e2),(p_i,e2) bases.
  D=[(F(1,P[l]-P[i]),F(-1,Q[k]-Q[j])) for l,k in prefix if l!=i and k!=j];assert len(set(D))==len(D)
  V=[]
  for (a,b),(u,v) in itertools.combinations(D,2):
   if a!=u:
    c=(v-b)/(a-u)
    if c>0:V.append((c,a*c+b))
  assert len(set(V))==len(V);cnt+=len(V)
  C=sorted({v[0] for v in V});C=[F(0)]+C;C=[(a+b)/2 for a,b in zip(C,C[1:])]+[C[-1]+1]
  Z={}
  def word(b,c,e,L):return tuple(( (1+b*(Q[k]-Q[j]))*(P[l]-P[i])-c*(Q[k]-Q[j])-e )>0 for l,k in L)
  for c in C:
   B=sorted({a*c+d for a,d in D});B=([B[0]-1]+[(a+b)/2 for a,b in zip(B,B[1:])]+[B[-1]+1]) if B else [F(0)]
   for b in B:
    # Every prefix wall strict except the newly inserted wall.
    assert all((1+b*(Q[k]-Q[j]))*(P[l]-P[i])-c*(Q[k]-Q[j]) for l,k in prefix)
    z=word(b,c,F(0),prefix);Z[z]=(b,c)
  assert len(Z)==1+len(D)+len(V),(i,j,len(Z),len(D),len(V));splits.append(len(Z));records.append([i,j,len(D),len(V),len(Z)])
  for z,(b,c) in Z.items():
   eps=F(1)
   while True:
    if all(c-b*e>0 and word(b,c,e,prefix)==z and all((1+b*(Q[k]-Q[j]))*(P[l]-P[i])-c*(Q[k]-Q[j])-e for l,k in W) for e in [-eps,eps]):break
    eps/=2
   for e in [-eps,eps]:
    w=word(b,c,e,W);assert w[:len(prefix)]==z and w[len(prefix)]==(e<0);words.add(w)
    # Native actual output slopes after conjugating the two positively oriented bases.
    ray=[(0,F(t),(0,l)) for l,t in enumerate(P)]
    for k,t in enumerate(Q):
     x=1+b*(t-Q[j]);y=P[i]*x+e+c*(t-Q[j]);ray.append((0,y/x,(1,k)) if x else (1,F(0),(1,k)))
    J=[q[2] for q in sorted(ray)];a=J.index((0,0));key=tuple(J[a:]+J[:a]);cw=tuple(not x for x in w)
    for v in (w,cw):assert word_to_merge.setdefault(v,key)==key
    K=merge_to_word.setdefault(key,set());K.update((w,cw));assert len(K)==2
  prefix.append((i,j))
 assert cnt==3*comb(m,3)*comb(n,3),(m,n,cnt);assert len(words)>=1+sum(splits);assert len(words)<=2*sum(comb(m*n-1,k) for k in range(4))
 return dict(P=P,Q=Q,m=m,n=n,virgin_triple_wall_matches=cnt,split_nodes=sum(splits),full_strict_words=len(words),rows=records,strict_merged_orders=len(merge_to_word),oriented_words_with_negatives=len(word_to_merge),word_sha=hashlib.sha256(''.join(''.join('1' if a else '0' for a in w)+'\n' for w in sorted(words)).encode()).hexdigest())
A=[]
for m in range(3,6):
 for n in range(3,6):
  while True:
   P=sorted(R.sample(range(-200,201),m));Q=sorted(R.sample(range(-200,201),n))
   if generic(P,Q):break
  s=exact(P,Q);A.append(s);print(m,n,s['virgin_triple_wall_matches'],s['split_nodes'],s['full_strict_words'],flush=True)
raw=json.dumps(A,separators=(',',':')).encode();Path('angular-gate-chamber-count-orders.json').write_bytes(raw);print('COMPLETE',len(A),sum(a['virgin_triple_wall_matches'] for a in A),sum(a['split_nodes'] for a in A),sum(a['full_strict_words'] for a in A),hashlib.sha256(raw).hexdigest())
