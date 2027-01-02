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

def sub(a,b):
 it=iter(b);return all(any(c==d for d in it) for c in a)
def ranks(P):
 U,V=rank(P);return maxr(U),maxr(V),max([1]+[U[i][j]+V[i][j] for i,j in combinations(range(len(P)),2)])
P=[(0,0),(1,1),(2,4),(3,5),(4,3),(5,2)]
assert ranks(P)==(2,3,4)
D,_,_=out(P,2,3);W=[word(e,2) for e in D]
assert W==['HHVVV','HVVVH','VHVVH','VVHHV','VVHVH','VVVHH']
D1=['HHV','HVH','HVV','VHH','VHV','VVH']
assert all(sub(w,v) for w,v in zip(D1,W)) and len(set(D1))==6
cuts=[]
for t in range(1,len(P)):
 a,b,_=ranks(P[:t]);c,e,_=ranks(P[t:])
 h1=[max(a,0),min(2-e,1)];h2=[max(b,1),min(2-c,2)]
 assert h1[0]>h1[1] and h2[0]>h2[1]
 cuts.append([[a,b],[c,e],h1,h2])
P=[(0,0),(1,1),(2,7),(3,4),(4,5),(5,3),(6,2)]
assert ranks(P)==(2,3,4)
D,_,_=out(P,2,3);W=[word(e,2) for e in D]
assert W==['HHVVV','HVVVH','VHVHV','VHVVH','VVHHV','VVHVH','VVVHH']
D2=['HHV','HVH','HVV','VHH','VHV','VVH','VVV']
assert all(sub(w,v) for w,v in zip(D2,W)) and len(set(D2))==7
F=[];count=0
for mask in range(1,127):
 I=[i for i in range(7) if mask>>i&1];J=[i for i in range(7) if not mask>>i&1]
 A=[P[i] for i in I];B=[P[i] for i in J]
 a,b,_=ranks(A);c,e,_=ranks(B)
 for h in [0,1]:
  count+=1
  if a>h or e>2-h:continue
  L,_,_=out(A,h,3);R,_,_=out(B,2,2-h)
  G={i:word(e0,h) for i,e0 in zip(I,L)}|{i:word(e0,2) for i,e0 in zip(J,R)}
  bad=[i for i in range(7) if not sub(G[i],W[i])]
  assert bad
  F.append({'A':I,'h':h,'bad':bad,'child_words':[G[i] for i in range(7)]})
assert count==252 and len(F)==1 and F[0]['A']==[0,1,5,6] and F[0]['h']==1 and F[0]['bad']==[1] and F[0]['child_words'][1]=='VHVV'
print(json.dumps({'contiguous_cut_obstruction':cuts,'arbitrary_partition_obstruction':F,'rank_admissibility_checks':count,'global_hall_outputs':[D1,D2]},sort_keys=True,separators=(',',':')))
