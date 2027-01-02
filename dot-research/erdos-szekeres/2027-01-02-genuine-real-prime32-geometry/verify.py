from pathlib import Path
from itertools import combinations
from functools import cmp_to_key
from collections import Counter
import json,sys,hashlib
P=Path(__file__).resolve().parent
def det(a,b,c):return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def verify(z):
 X=z['coordinates'];n=z['n'];S=z['signs'];assert n==len(X)==32 and len(set(map(tuple,X)))==n and all(type(v)==int for p in X for v in p);D=dict(zip(combinations(range(n),3),S));assert len(D)==len(S)==4960 and set(S)=={-1,1}
 def ch(a,b,c):return D[tuple(sorted((a,b,c)))]*(-1)**((a>b)+(a>c)+(b>c))
 vals=[ch(a,b,c)*det(X[a],X[b],X[c])for a,b,c in combinations(range(n),3)];assert min(vals)>0
 hull=[(a,b)for a in range(n)for b in range(n)if a!=b and all(ch(a,b,c)>0 for c in range(n)if c not in(a,b))];assert hull==[(0,1),(1,2),(2,3),(3,4),(4,5),(5,0)]
 O=sorted(range(6,n),key=cmp_to_key(lambda a,b:0 if a==b else-ch(0,a,b)));assert all(ch(0,a,b)==-ch(3,a,b)==1 for a,b in combinations(O,2))
 # Independent exact four-subset containment and convex subset recursion.
 bad={}
 for W in combinations(range(n),4):
  fail=False
  for x in W:
   a,b,c=(i for i in W if i!=x)
   if ch(a,b,c)==ch(a,b,x)==ch(b,c,x)==ch(c,a,x):fail=True;break
  if fail:
   for x in W:
    t=tuple(i for i in W if i!=x);bad[t]=bad.get(t,0)|(1<<x)
 counts=[0]*8
 def rec(W,start):
  counts[len(W)]+=1
  if len(W)==7:return
  b=0
  for t in combinations(W,3):b|=bad.get(t,0)
  for i in range(start,n):
   if not b>>i&1:rec(W+(i,),i+1)
 rec((),0);assert counts[7]==0 and counts[6]>0
 # All nontrivial modules must be contiguous in H0 order. Explicit witness outside pair each interval.
 M=[]
 for a in range(len(O)):
  for b in range(a+2,len(O)+1):
   B=O[a:b];F=set(B);p=B[0];witness=None
   for i,j in combinations([x for x in range(n)if x not in F],2):
    q=next((x for x in B if ch(i,j,x)!=ch(i,j,p)),None)
    if q is not None:witness=(i,j,p,q,ch(i,j,p),ch(i,j,q));break
   assert witness is not None;M.append({'interval':[a,b],'outside_and_members':list(witness)})
 assert len(M)==325 and z['modules']==[]
 T=Counter(tuple(ch(a,b,i)for a,b in combinations(range(6),2))for i in O);assert sorted(T.values())==[1,25]
 stats={'n':n,'inner':26,'strict_integer_determinants':len(vals),'min_det_bit_length':min(vals).bit_length(),'max_coordinate_bits':max(abs(x).bit_length()for p in X for x in p),'gate_pairs':325,'convex_counts_0_to_7':counts,'module_intervals_excluded':len(M),'hull_types':[{'signs':list(a),'points':b}for a,b in sorted(T.items())],'inner_order':O}
 return stats,M
if __name__=='__main__':
 z=json.load(open(P/'stock.json'));r,W=verify(z);q=json.load(open(P/'module-witnesses.json'));assert W==q
 print('MATCH REAL INTEGER PRIME32',json.dumps(r,separators=(',',':')),flush=True)
 print('MATCH every nontrivial one-local inner subset fails, including entire inner26',flush=True)
