from itertools import combinations,product
from collections import Counter
W=list(product(range(3),repeat=3));idx={a:i for i,a in enumerate(W)}
def word_roster():
 T=set()
 for A0,B0,l,r in product(W,W,range(2),range(2)):
  A=(0,)+A0+(0,);B=(l,)+B0+(r,)
  c=tuple(27*h+idx[(A[1:h+1]+B[h+1:4])[:3]] for h in range(5) if A[h]==B[h])
  if len(c)==3:T.add(c)
 return sorted(T)
T=word_roster()
E=sorted(set(e for t in T for e in combinations(t,2))); ei={e:i for i,e in enumerate(E)}
def hard_blocks():
 for k in range(3):
  for other in product(range(3),repeat=2):
   t=[m for m,w in enumerate(W) if tuple(v for j,v in enumerate(w) if j!=k)==other]
   iset=[(27*k+i,27*(k+2)+j) for i in t for j in t if i!=j]
   J=[(27*l+i,27*(l+1)+i)for i in t for l in [k,k+1]]
   yield k,other,iset+J
def core():
 for k,t in enumerate(T):
  yield ('size',k),{**{ei[e]:-1 for e in combinations(t,2)},len(E)+k:2},0
  for i in t:yield ('vertex',k,i),{**{ei[e]:-1 for e in combinations(t,2)if i in e},len(E)+k:1},0
 for k,a,b in hard_blocks():
  assert len(set(b))==12
  yield ('K33',k,*a),{ei[e]:1 for e in b},11
def planar():
 for M in range(1,32):
  S={i for i in range(5)if M>>i&1};nm=27*len(S)
  if len(S)>2:yield ('Euler',M),{i:1 for i,e in enumerate(E)if all(j//27 in S for j in e)},3*nm-6
  for m in range(1,M):
   if m&M!=m or not(m&1<<min(S)):continue
   yield ('bipartite',M,m),{i:1 for i,e in enumerate(E)if all(j//27 in S for j in e)and bool(m>>(e[0]//27)&1)!=bool(m>>(e[1]//27)&1)},2*nm-4
