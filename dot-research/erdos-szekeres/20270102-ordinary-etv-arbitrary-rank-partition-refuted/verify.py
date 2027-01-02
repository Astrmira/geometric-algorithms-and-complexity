from random import Random
from itertools import combinations, combinations_with_replacement
from fractions import Fraction
from functools import lru_cache
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def out(P,a,b):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   u=v=1
   for k in range(j+1,n):
    o=orient(P[i],P[j],P[k])
    if not o:return None
    if o>0:u=max(u,U[j][k]+1)
    else:v=max(v,V[j][k]+1)
   U[i][j]=u;V[i][j]=v
 D=[]
 for i in range(n):
  d=[0]*b
  for j in range(i+1,n):
   for k in range(V[i][j]):d[k]=max(d[k],U[i][j])
  D.append(tuple(d))
 return D,U,V
def rank(P,kind=0):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 def edge(i,j):return kind==0 or ((P[j][1]>P[i][1]) if kind==1 else (P[j][1]<P[i][1]))
 for s in range(n):
  a=[[0]*n for _ in P];b=[[0]*n for _ in P]
  for j in range(s+1,n):
   if edge(s,j):a[s][j]=b[s][j]=U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    if not edge(i,j):continue
    for k in range(s,i):
     o=orient(P[k],P[i],P[j])
     if not o:return None
     if o>0 and a[k][i]:a[i][j]=max(a[i][j],a[k][i]+1)
     if o<0 and b[k][i]:b[i][j]=max(b[i][j],b[k][i]+1)
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V
def maxr(M):return max(map(max,M))
def lowjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2) if b[1]>a[1]]
 bound=min(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or max(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)<bound:return L+T
  D*=2
@lru_cache(None)
def full(p,q):
 if not p or not q:return [(0,0)]
 return lowjoin(full(p,q-1),full(p-1,q))

from math import comb
def highjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2)]
 bound=max(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or min(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)>bound:return L+T
  M*=2

from itertools import product
rng=Random(236699)
def rf(a,b):
 if not a or not b:return [(0,0)]
 return highjoin(rf(a-1,b),rf(a,b-1)) if rng.randrange(2) else lowjoin(rf(a,b-1),rf(a-1,b))
def word(D,p):
 t=0;s=''
 for r in reversed(D):s+='H'*(r-t)+'V';t=r
 return s+'H'*(p-t)
def words(p,q):
 return [''.join('H' if i in I else 'V' for i in range(p+q)) for I in combinations(range(p+q),p)]
def deck(W,d):
 return {''.join(c for j,c in enumerate(W) if j not in J) for J in combinations(range(len(W)),d)}

P=[(0,0),(2,14),(4,12),(6,6),(16,4),(17,9),(19,16),(20,19)]
n=len(P);assert len(set(x for x,y in P))==len(set(y for x,y in P))==n
assert min(abs(orient(*T)) for T in combinations(P,3))==1
U,V=rank(P)
assert (maxr(U),maxr(V))==(3,3)
E=[[U[i][j]+V[i][j] for j in range(i+1,n)] for i in range(n)]
assert E==[[2,3,4,3,4,4,4],[2,3,3,4,4,4],[2,3,4,4,4],[2,3,3,3],[2,3,4],[2,3],[2],[]]
def hull(P):
 L=[];R=[]
 for p in sorted(P):
  while len(L)>=2 and orient(L[-2],L[-1],p)<=0:L.pop()
  L.append(p)
 for p in reversed(sorted(P)):
  while len(R)>=2 and orient(R[-2],R[-1],p)<=0:R.pop()
  R.append(p)
 return len(L)+len(R)-2
H=[hull(Q) for Q in combinations(P,5)]
assert len(H)==56 and max(H)==4
def chain(I,cup):return all((orient(P[i],P[j],P[k])>0)==cup for i,j,k in zip(I,I[1:],I[2:]))
Cups=[I for I in combinations(range(n),4) if chain(I,True)]
Caps=[I for I in combinations(range(n),4) if chain(I,False)]
assert Caps==[(0,1,2,3),(4,5,6,7)]
assert all(I in Cups for I in [(1,2,4,5),(1,3,6,7),(2,3,4,6)])
assert not set.intersection(*(set(I) for I in Cups))
@lru_cache(None)
def rr(mask):
 Q=[p for i,p in enumerate(P) if mask>>i&1];U,V=rank(Q);return maxr(U),maxr(V)
stats=[]
for h in range(3):
 cA=cB=both=0
 for mask in range(1,255):
  a,_=rr(mask);_,b=rr(255^mask)
  A=a>h;B=b>2-h
  assert A or B
  cA+=A and not B;cB+=B and not A;both+=A and B
 stats.append({'h':h,'violates_A_only':cA,'violates_B_only':cB,'violates_both':both})
D,_,_=out(P,3,3);W=[word(e,3) for e in D]
assert W==['HVVHVH','VHHHVV','VVHHHV','VVHHVH','HVVVHH','VHVVHH','VVHVHH','VVVHHH']
C=['HHH','HHV','VHH','HVH','HVV','VHV','VVH','VVV']
assert len(set(C))==8 and all(c in deck(w,3) for w,c in zip(W,C))
print(json.dumps({'points':P,'H':E,'quadruple_cups':[list(I) for I in Cups],'quadruple_caps':[list(I) for I in Caps],'pentagon_hull_checks':len(H),'rank_partition_trials':762,'partition_failures':stats,'global_rank_words':W,'hall_decoding':C},sort_keys=True,separators=(',',':')))
