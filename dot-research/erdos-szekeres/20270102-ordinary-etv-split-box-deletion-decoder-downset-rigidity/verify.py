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

def decoder(D,p,q,L):
 assert len(D)==q and p+q>=L and max(p,q)<=L
 w=word(D,p)
 if p+q==L:return w
 if not D or D[0]<p:return decoder(D,p-1,q,L)
 r=L+1-p
 assert r>=1 and q>=r and all(x==0 for x in D[r:])
 return w[q-r:-1]
stats={'rectangles':0,'ideals':0,'output_words':0,'physical_stocks':0,'physical_points':0,'retained_exact_types':0,'actual_hook_witnesses':0,'actual_decoders':0}
for p in range(0,8):
 for q in range(0,8):
  T=[tuple(reversed(x)) for x in combinations_with_replacement(range(p+1),q)]
  for L in range(max(p,q),p+q+1):
   S=[D for D in T if (D[0] if D else 0)+sum(x>0 for x in D)<=L+1]
   M={}
   for D in S:
    w=decoder(D,p,q,L);W=word(D,p)
    assert len(w)==L and L-q<=w.count('H')<=p
    it=iter(W);assert all(any(c==x for c in it) for x in w)
    assert w not in M;M[w]=D
   target=sum(comb(L,j) for j in range(L-q,p+1))
   assert len(M)==target
   stats['rectangles']+=1;stats['ideals']+=len(S);stats['output_words']+=target
def trans(D,w):return tuple(sum(r>i for r in D) for i in range(w))
def trym(P):
 n=len(P);D0,U,V=out(P,n,n);p,q=maxr(U),maxr(V)
 if n==1:return
 D=[d[:q] for d in D0]
 assert len(set(D))==comb(p+q,p)
 for r in range(12):
  Max=[D[rng.randrange(n)] for t in range(rng.randrange(1,5))]
  I=[i for i,e in enumerate(D) if any(all(x<=y for x,y in zip(e,f)) for f in Max)]
  Q=[P[i] for i in I]
  if len(Q)<2:continue
  F,uu,vv=out(Q,p,q)
  assert F==[D[i] for i in I]
  U,V=rank(Q);H=max(U[i][j]+V[i][j] for i,j in combinations(range(len(Q)),2))
  B=max(e[0]+sum(r>0 for r in e) for e in F)
  assert H==B
  E=max(F,key=lambda d:d[0]+sum(x>0 for x in d));u,v=E[0],sum(x>0 for x in E)
  W=(u,)+(1,)*(v-1)+(0,)*(q-v);M={e:i for i,e in enumerate(F)};Z=(0,)*q
  Cap=[M[W[:j]+Z[j:]] for j in range(v,0,-1)]+[M[Z]]
  WT=trans(W,p);ZT=(0,)*p
  Cup=[M[trans(WT[:j]+ZT[j:],q)] for j in range(u,0,-1)]+[M[Z]]
  assert all(orient(Q[i],Q[j],Q[k])<0 for i,j,k in zip(Cap,Cap[1:],Cap[2:]))
  assert all(orient(Q[i],Q[j],Q[k])>0 for i,j,k in zip(Cup,Cup[1:],Cup[2:]))
  assert len(set(Cap)|set(Cup))==H
  stats['actual_hook_witnesses']+=1
  # Decoder using tight actual bounds and forbidden n=H+1.
  a,b=maxr(U),maxr(V);L=H-1
  G=[decoder(d[:b],a,b,L) for d in F]
  assert len(G)==len(set(G)) and all(len(w)==L for w in G)
  stats['actual_decoders']+=len(Q);stats['physical_stocks']+=1;stats['physical_points']+=len(Q);stats['retained_exact_types']+=len(Q)
for p,q in [(1,1),(1,3),(3,1),(2,2),(2,3),(3,2),(3,3),(2,4),(4,2)]:
 for j in range(5):trym(rf(p,q))
print(json.dumps(stats,sort_keys=True,separators=(',',':')))
