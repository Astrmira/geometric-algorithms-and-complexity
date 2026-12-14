"""Exact controls: optimum charging and affine labels; universal result in README."""
from fractions import Fraction as F
from itertools import combinations, product
from random import Random
from collections import Counter

from functools import lru_cache

def run(P):
 n=len(P); V=range(n); U=set(combinations(V,2))
 norm=lambda q:sum(x*x for x in q)
 D=[[F(norm(tuple(x-y for x,y in zip(p,q))),(10000-norm(p))*(10000-norm(q))) for q in P] for p in P]
 e=lambda i,j: tuple(sorted((i,j)))
 M={e(i,j) for i in V for j in V if j!=i and D[i][j]==min(D[i][h] for h in V if h!=i)}
 def ok(i,A):return all(t==i or any(D[u][t]<D[i][t] for u in A) for t in V)
 base={i:{j for j in V if j!=i and e(i,j) in M} for i in V}
 C={}
 for i in V:
  L=sorted(set(V)-{i}-base[i]); C[i]=[]
  for k in range(len(L)+1):
   for A in combinations(L,k):
    if any(B<=set(A) for B in C[i]): continue
    if ok(i,base[i]|set(A)):C[i].append(set(A))
 r=[len(C[i][0]) for i in V]
 @lru_cache(None)
 def solve(i,used):
  if i==n:return used
  return min((solve(i+1,used|frozenset(e(i,j) for j in A)) for A in C[i]),key=lambda x:(len(x),sorted(x)))
 W=solve(0,frozenset())
 d=Counter(i for edge in W for i in edge)
 L={i for i in V if r[i]==d[i]==1}
 H={i for i in V if r[i]==d[i] and d[i]>=2}
 k=sum(i in L and j in L for i,j in W)
 S=2*len(W)-sum(r)
 assert len(L)+len(H)+S>=n-len(M)
 high={i for i in V if r[i]>=2}
 pairs={(i,j) for i,j in W if i in L and j in high or j in L and i in high}
 assert len(pairs)>=len(L)-2*k-2*sum(d[i]-r[i] for i in V if i not in high)
 vals=[]
 for mask in range(2*(1<<(n-1).bit_length())):
  centers={i for i in V if (mask & (2*i+1)).bit_count()%2}
  vals.append(sum(i not in centers and any(e(i,j) in W for j in centers) for i in L|H))
 assert F(sum(vals),len(vals))>=F(len(L),4)+F(3*len(H),8)
 return n,len(M),len(W),len(L),len(H),k,S,len(pairs),F(sum(vals),len(vals))
rng=Random(20261214)
count=0
for _ in range(40):
 P=rng.sample(list(product(range(-55,56,5),repeat=2)),8)
 info=run(P)
 if info[4] and info[5]: count+=1; print(P,info)
assert count==5
for n in range(3,80):
 a=1-F(n-1,n)**n
 g=3*a/(9+2*a)
 w=8/(9+2*a)
 assert w*3*a/8==g==w*a/4+(1-w)*a/(1+2*a)
 assert w/2+(1-w)/(1+2*a)>g>a/4
 assert F(12)/(7+g)<F(152,91)
print('40 exact disk controls; 5 with both high tight vertices and low tight pairs; interpolation checks pass')
