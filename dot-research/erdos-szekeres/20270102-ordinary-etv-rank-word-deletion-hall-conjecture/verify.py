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
F=words(4,4);T={w for k in range(2,5) for w in words(k,6-k)}
S=[w for w in F if not w.endswith('HH')][:50]
assert len(F)==70 and len(T)==50 and len([w for w in F if w.endswith('HH')])==15 and len(S)==50
assert all('VVVVHH' not in deck(w,2) for w in S)
assert len(set.union(*(deck(w,2) for w in S)))==49
stats={'architectures':0,'full_architectures':0,'architecture_points':0,'inside_edge_rank_checks':0,'cross_edge_rank_checks':0,'deleted_letters':0,'decoder_checks':0,'random_stocks':0,'random_hall_pass':0,'random_hall_fail':0,'random_labels':0,'abstract_deck_counter_neighbor_size':49}
def build(p,q,nforbid,trial):
 d=p+q-nforbid+2;k=d+1
 X=sorted(rng.sample(range(10000),k));Y=rng.sample(range(10000),k)
 C=list(zip(X,Y))
 while any(not orient(*T) for T in combinations(C,3)):
  Y=rng.sample(range(10000),k);C=list(zip(X,Y))
 local=[]
 for i in range(k):
  u,v=p-d+i,q-i
  Q=rf(u,v)
  if trial%3:
   keep=[p for p in Q if rng.randrange(4)]
   Q=keep or Q[:1]
  if trial%2:Q=[(-x,y) for x,y in reversed(Q)]
  local.append(Q)
 if sum(map(len,local))>65:return
 slope=max([0]+[abs(Fraction(t[1]-s[1],t[0]-s[0])) for Q in local for s,t in combinations(Q,2)])
 L=ceil(slope)+10001
 C=[(x,y+L*x) for x,y in C]
 B=max(abs(v) for Q in local+[C] for p0 in Q for v in p0)+1
 M=1000*B**4
 P=[];ids=[]
 for i,((x,y),Q) in enumerate(zip(C,local)):
  for j,(u,v) in enumerate(Q):P.append((M*x+u,M*y+v));ids.append((i,j))
 assert [p0[0] for p0 in P]==sorted(p0[0] for p0 in P)
 assert all(orient(*T) for T in combinations(P,3))
 for h,i,j in combinations(range(len(P)),3):
  x,y,z=ids[h][0],ids[i][0],ids[j][0]
  if x<y<z:assert (orient(P[h],P[i],P[j])>0)==(orient(C[x],C[y],C[z])>0)
 D,U,V=out(P,p,q)
 assert maxr(U)<=p and maxr(V)<=q
 if k>1:
  _,A,_=out(C,k,k);g=[max(r) for r in A]
 else:g=[0]
 local_data=[out(Q,p-d+i,q-i) for i,Q in enumerate(local)]
 seen=set()
 for idx,(i,j) in enumerate(ids):
  E,UL,VL=local_data[i];orig=E[j];shift=tuple(max(v-g[i],0) for v in D[idx])
  assert shift[:q-i]==orig and all(x==0 for x in shift[q-i:])
  w=word(D[idx],p);w0=word(orig,p-d+i)
  it=iter(w);assert all(any(t==x for t in it) for x in w0)
  assert w0 not in seen;seen.add(w0);stats['decoder_checks']+=1;stats['deleted_letters']+=len(w)-len(w0)
  for jdx in range(idx+1,len(P)):
   i1,j1=ids[jdx]
   if i1==i:
    assert U[idx][jdx]==UL[j][j1]+g[i] and V[idx][jdx]==VL[j][j1]
    stats['inside_edge_rank_checks']+=1
   else:
    assert U[idx][jdx]<=g[i];stats['cross_edge_rank_checks']+=1
 R=rank(P);H=max([1]+[R[0][i][j]+R[1][i][j] for i,j in combinations(range(len(P)),2)])
 assert H<nforbid
 stats['architectures']+=1;stats['architecture_points']+=len(P)
 if trial%3==0:
  assert len(P)==sum(comb(nforbid-2,i) for i in range(p-d,p+1))
  stats['full_architectures']+=1
from math import ceil
for p in range(1,5):
 for q in range(1,5):
  for nforbid in range(max(p+2,q+2),p+q+3):
   for trial in range(3):build(p,q,nforbid,trial)
def hall(P,p,q,k):
 D,U,V=out(P,p,q);W=[word(x,p) for x in D];E=[deck(w,k) for w in W]
 M={}
 def g(i,seen):
  for w in E[i]:
   if w in seen:continue
   seen.add(w)
   if w not in M or g(M[w],seen):M[w]=i;return True
  return False
 return sum(g(i,set()) for i in range(len(P)))==len(P)
counter=None
for trial in range(1500):
 n=rng.randrange(5,18);X=sorted(rng.sample(range(100000),n));Y=rng.sample(range(100000),n);P=list(zip(X,Y))
 if any(not orient(*T) for T in combinations(P,3)):continue
 D,U,V=out(P,n,n);p,q=maxr(U),maxr(V)
 R=rank(P);H=max(R[0][i][j]+R[1][i][j] for i,j in combinations(range(n),2))
 d=p+q-H+1
 if p<1 or q<1 or p+q>14 or not(0<=d<=5):continue
 stats['random_stocks']+=1;stats['random_labels']+=n
 if hall(P,p,q,d):stats['random_hall_pass']+=1
 else:
  stats['random_hall_fail']+=1
  counter={'p':p,'q':q,'nforbid':H+1,'P':P}
  break
print(json.dumps({'controls':stats,'conjecture_counter_if_found':counter},sort_keys=True,separators=(',',':')))
