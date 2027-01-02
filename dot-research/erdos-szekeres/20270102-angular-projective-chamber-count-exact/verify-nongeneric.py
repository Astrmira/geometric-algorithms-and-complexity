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
 m,n=len(P),len(Q);W=list(itertools.product(range(m),range(n)));prefix=[];splits=[];cnt=0;N=len(W);words=set();records=[];word_to_merge={};merge_to_word={};high={}
 for i,j in W:
  # A q_j=p_i representative: A'= [[1,b],[0,c]], c>0 in positively oriented (q_j,e2),(p_i,e2) bases.
  D=[(F(1,P[l]-P[i]),F(-1,Q[k]-Q[j])) for l,k in prefix if l!=i and k!=j];assert len(set(D))==len(D)
  V=[]
  for (a,b),(u,v) in itertools.combinations(D,2):
   if a!=u:
    c=(v-b)/(a-u)
    if c>0:V.append((c,a*c+b))
  cnt+=len(V)
  rawV=V;V=sorted(set(V));weighted=0
  for c,b in V:
   k=sum(a*c+d==b for a,d in D);assert k>=2 and rawV.count((c,b))==comb(k,2);weighted+=k-1
   matrix=(1-b*Q[j],b,P[i]*(1-b*Q[j])-c*Q[j],P[i]*b+c);assert matrix[0]*matrix[3]-matrix[1]*matrix[2]>0
   s0=next(x for x in matrix if x);key=tuple(x/s0 for x in matrix);nu=sum((matrix[0]+matrix[1]*Q[v])*P[u]-(matrix[2]+matrix[3]*Q[v])==0 for u,v in W);assert nu>=3;assert high.setdefault(key,nu)==nu
  C=sorted({v[0] for v in V});C=[F(0)]+C;C=[(a+b)/2 for a,b in zip(C,C[1:])]+[C[-1]+1]
  Z={}
  def word(b,c,e,L):return tuple(( (1+b*(Q[k]-Q[j]))*(P[l]-P[i])-c*(Q[k]-Q[j])-e )>0 for l,k in L)
  for c in C:
   B=sorted({a*c+d for a,d in D});B=([B[0]-1]+[(a+b)/2 for a,b in zip(B,B[1:])]+[B[-1]+1]) if B else [F(0)]
   for b in B:
    # Every prefix wall strict except the newly inserted wall.
    assert all((1+b*(Q[k]-Q[j]))*(P[l]-P[i])-c*(Q[k]-Q[j]) for l,k in prefix)
    z=word(b,c,F(0),prefix);Z[z]=(b,c)
  assert len(Z)==1+len(D)+weighted,(i,j,len(Z),len(D),len(V));splits.append(len(Z));records.append([i,j,len(D),len(V),weighted,len(Z)])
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
 assert cnt==3*comb(m,3)*comb(n,3)==sum(comb(k,3) for k in high.values()),(m,n,cnt)
 expect=m*n+2*comb(m,2)*comb(n,2)+sum(comb(k-1,2) for k in high.values());deficit=sum(comb(k-1,3) for k in high.values());assert expect+deficit==m*n+2*comb(m,2)*comb(n,2)+3*comb(m,3)*comb(n,3)
 assert len(merge_to_word)==expect,(m,n,len(merge_to_word),expect);assert len(words)<=2*expect;assert len(word_to_merge)==2*expect
 return dict(P=P,Q=Q,m=m,n=n,virgin_triple_wall_matches=cnt,split_nodes=sum(splits),full_strict_words=len(words),rows=records,exact_count=expect,generic_deficit=deficit,multiplicities={k:list(high.values()).count(k) for k in set(high.values())},strict_merged_orders=len(merge_to_word),oriented_words_with_negatives=len(word_to_merge),word_sha=hashlib.sha256(''.join(''.join('1' if a else '0' for a in w)+'\n' for w in sorted(words)).encode()).hexdigest())
A=[]
for P,Q in [(list(range(4)),list(range(4))), ([-2,-1,0,1,2],[-2,-1,0,1,2]), ([-4,-1,0,1,4],[-3,-1,0,1,3]), ([-3,-2,-1,1,2,3],[-1,0,1,2])]:
 s=exact(P,Q);A.append(s);print(s['m'],s['n'],s['exact_count'],s['generic_deficit'],s['multiplicities'],flush=True)
raw=json.dumps(A,separators=(',',':')).encode();Path('angular-gate-chamber-count-nongeneric.json').write_bytes(raw);print('COMPLETE',len(A),sum(a['exact_count'] for a in A),sum(a['generic_deficit'] for a in A),hashlib.sha256(raw).hexdigest())
