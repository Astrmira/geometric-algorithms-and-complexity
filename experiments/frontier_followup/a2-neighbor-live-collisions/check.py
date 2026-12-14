from itertools import combinations,product
from fractions import Fraction as F
from random import Random
R=Random(9754); good=0
fixtures=[
 ((-400,F(-799,2),0,2,4,40,140,180),500,1),
 ((-400,0,2,40,140,178,180,580),500,1)]
fixtures += [(tuple(sorted(set(R.randrange(-160,170) for _ in range(11)))),R.randrange(2,420),R.randrange(1,50)) for _ in range(2000)]
def pays(dx,dy,X,Y):return 2*(dx*X+dy*Y)>dx*dx+dy*dy
for X,b,c in fixtures:
 for z in (-1,1):
  C=sorted(z*x for x in X)
  for i,s in enumerate(C[:-2]):
   a=C[i+1]-s
   if not a>c:continue
   A=[x-s for x in C[i+1:] if x-s<F(a)+F(b*c,a)]
   for t in range(i+2,len(C)):
    d=C[t]-s; gap=C[t]-C[t-1]
    for y in (-c,0,b):
     hit=[v for v in A if pays(d,y,v,b)]
     if not hit or len(hit)==len(A) or not pays(-d,-y,-gap,0):continue
     assert y!=b and b>c
     assert d>2*a and min(hit)>=d and a*a<b*c
     assert C[i+2]-C[i+1]<b and 0<a*a-c*c<2*b*c
     good+=1
assert good
print(good,'literal shared-suffix witnesses force an exceptional nearest neighbor')
# Two disjoint blocks, one two-suffix block with just one live prefix, one smaller block.
n=0
for _ in range(1000):
 C=[[R.randrange(1,30) for _ in range(3)] for t in range(3)]
 # Choice of remote vertex assignments encoded by candidate mask, and price.
 # Cut block A (two S's): one live P picks old ordinary vertex p; the other P is private.
 offersA=[[(p,t,R.randrange(1,21),R.randrange(1,21),R.randrange(1,21)) for p,t in product(range(3),repeat=2)] for u in range(2)]
 # Block B has one live P at potentially the same ordinary vertex as A.
 B=[(p,t,R.randrange(1,21)) for p,t in product(range(3),repeat=2)]
 flat=[e for V in offersA for e in V]
 brute=min(a+s+priv+C[t][2]+b+C[u][1] for p,t,a,s,priv in flat for q,u,b in B if p!=q and t!=u)
 packed=min(min(a+s+priv+C[t][2] for pp,t,a,s,priv in flat if pp==p and h[t]==ca)
            +min(b+C[u][1] for qq,u,b in B if qq==q and h[u]==cb)
            for p,q in product(range(3),repeat=2) if p!=q
            for h in product((0,1),repeat=3) if len(set(h))==2
            for ca,cb in ((0,1),(1,0)))
 assert brute==packed
 n+=1
print(n,'exact private-prefix multi-suffix block overlays against joint enumeration')
