#!/usr/bin/env python3
from math import comb
from functools import lru_cache
from itertools import combinations
from random import Random
from fractions import Fraction
import json
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def rank(P,kind=0):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 O={(i,j,k):orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)}
 assert all(O.values())
 def edge(i,j):return kind==0 or ((P[j][1]>P[i][1]) if kind==1 else (P[j][1]<P[i][1]))
 for s in range(n):
  a=[[0]*n for _ in P];b=[[0]*n for _ in P]
  for j in range(s+1,n):
   if edge(s,j):a[s][j]=b[s][j]=U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    if not edge(i,j):continue
    a[i][j]=max([0]+[a[k][i]+1 for k in range(s,i) if a[k][i] and O[k,i,j]>0])
    b[i][j]=max([0]+[b[k][i]+1 for k in range(s,i) if b[k][i] and O[k,i,j]<0])
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V
def maxr(M):return max(map(max,M),default=0)
def maxh(U,V):return max([1]+[U[i][j]+V[i][j] for i,j in combinations(range(len(U)),2)])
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
 if not p or not q:return ((0,0,'') ,)
 L=full(p,q-1);R=full(p-1,q)
 P=lowjoin([(x,y) for x,y,w in L],[(x,y) for x,y,w in R])
 return tuple((x,y,'L'+L[i][2] if i<len(L) else 'R'+R[i-len(L)][2]) for i,(x,y) in enumerate(P))
def bank(r,q,K):
 P=full(r,q)
 return [(x,y) for x,y,w in P if ('R' not in w or q+w.count('R')-w.index('R')<=K)]
@lru_cache(None)
def paths(p,q):
 if not p or not q:return ('',)
 return tuple('L'+w for w in paths(p,q-1))+tuple('R'+w for w in paths(p-1,q))

stats=dict(identity_checks=0,group_formula_checks=0,recurrence_checks=0,
           path_checks=0,path_weights=0,actual_bank_stocks=0,actual_bank_labels=0,
           actual_bank_pair_checks=0,old_bank_embeddings=0,old_bank_pairs=0,
           capped_embeddings=0)
def target(p,q,c):
 a=p+2;N=p+q;K=N+c
 return sum(C(K-1,j) for j in range(a+1))-C(N,a)-c*C(N-2,a-1)
def grouped(p,q,c,smaller=False):
 if p==0:return C(c+2,2)
 L=0
 for k in range(p):
  for s in range(p-k):
   mult=C(s+q-3 if smaller else s+q-2,s)
   if smaller and q==2 and s==0:mult=1
   L+=mult*C(p+c-s+int(smaller),k+int(smaller))
 R1=sum(C(p-k+q-3,p-k)*C(c+k+2,k+2) for k in range(p))
 R2=0 if smaller else sum(C(p-k+q-3,p-k-1)*C(c+k+1,k+1) for k in range(p))
 return L+R1+R2+C(c+p+2,p+2)
for p in range(13):
 for q in range(2,15):
  for c in range(9):
   a=grouped(p,q,c);b=grouped(p,q,c,True)
   assert a==b==target(p,q,c)
   stats["group_formula_checks"]+=1
   if p:
    for f in (False,True):
     assert grouped(p,q+1,c,f)-grouped(p,q,c,f)==grouped(p-1,q+1,c,f)
     stats["recurrence_checks"]+=1
for p in range(7):
 for q in range(3,10):
  for c in range(4):
   z=p+c
   for smaller in (False,True):
    P=paths(p,q-int(smaller))
    weights=[]
    for w in P:
     r=w.count('R');l=w.count('L');k=len(w)-len(w.lstrip('R'))
     aa=k+min(2,q-l);bb=z-r
     weights.append(C(aa+bb,aa))
    assert sum(weights)==target(p,q,c)
    if smaller and p:
     # The first child has alpha1 and loses exactly one when beta drops.
     assert C(1+z,1)-C(z,1)==1
    stats["path_checks"]+=1;stats["path_weights"]+=len(P)
  stats["identity_checks"]+=1

# Build actual integer graded banks. A child's local positive Pascal
# stock is sheared to negative slope, then all parents are dilated
# enough to accommodate entire finite child stocks.
def mixed_bank(a,b,c,capped):
 p=a-2;q=b+2;z=p+c
 P=full(p,q-int(capped));children=[];ab=[]
 for i,(x,y,w) in enumerate(P):
  r=w.count('R');l=w.count('L');k=len(w)-len(w.lstrip('R'))
  aa=k+min(2,q-l);bb=z-r-int(capped and i==0)
  assert bb>=0
  T=full(aa,bb)
  mx=max([(Y-y+X-x-1)//(X-x) for (x,y,_),(X,Y,_) in combinations(T,2)],default=0)+2
  Cc=[(x,y-mx*x) for x,y,_ in T]
  assert all(Cc[i][0]<Cc[j][0] and Cc[i][1]>Cc[j][1] for i,j in combinations(range(len(Cc)),2))
  children.append(Cc);ab.append((aa,bb))
 R=max(abs(v) for x,y,w in P for v in (x,y));D=max(abs(v) for T in children for x,y in T for v in (x,y))
 Scale=1000*(R+1)*(D+1)**2
 Q=[];ids=[]
 for i,(x,y,w) in enumerate(P):
  for j,(X,Y) in enumerate(children[i]):Q.append((Scale*x+X,Scale*y+Y));ids.append((i,j))
 return Q,P,children,ids,ab
Rand=Random(291840)
for a,b,c in [(2,2,0),(2,3,1),(2,3,3),(3,1,0),(3,2,1),(3,3,0),(3,3,2),(4,2,0),(4,2,1)]:
 K=a+b+c;p=a-2;z=p+c
 for capped in ((False,True) if a>=3 else (False,)):
  Q,P,children,ids,ab=mixed_bank(a,b,c,capped)
  assert len(Q)==target(a-2,b+2,c)-int(capped)
  U,V=rank(Q);UB,VB=rank(Q,1);UC,VC=rank(Q,-1)
  UP,VP=rank([(x,y) for x,y,w in P]);local=[rank(T) for T in children]
  assert maxr(U)<=a and maxh(U,V)<=K
  if capped:assert maxr(V)<=K-2
  for j in range(len(Q)):
   assert max(UB[i][j] for i in range(len(Q)))<=p
   assert max(UB[i][j] for i in range(len(Q)))+max(VC[i][j] for i in range(len(Q)))<=z
  for i,j in combinations(range(len(Q)),2):
   u,s=ids[i];v,t=ids[j]
   Lu,Lv=local[u];Ru,Rv=local[v]
   if u==v:
    assert U[i][j]==Lu[s][t] and V[i][j]==Lv[s][t]
   else:
    assert U[i][j]==UP[u][v]+max(Lu[s])
    assert V[i][j]==VP[u][v]+max(Rv[k][t] for k in range(len(children[v])))
   stats["actual_bank_pair_checks"]+=1
  stats["actual_bank_stocks"]+=1;stats["actual_bank_labels"]+=len(Q)
  if capped:stats["capped_embeddings"]+=1
  # Choose an arbitrary small actual d<=1 old stock satisfying bounds.
  for trial in range(300):
   n=Rand.randrange(2,7);O=list(zip(sorted(Rand.sample(range(1000),n)),Rand.sample(range(1000),n)))
   if any(not orient(O[i],O[j],O[k]) for i,j,k in combinations(range(n),3)):continue
   A0,B0=rank(O);R0,_=rank(sorted((-y,x) for x,y in O));N0,_=rank(O,-1)
   if maxr(A0)>a or maxr(R0)>b or maxr(N0)>1 or maxh(A0,B0)>K or (capped and maxr(B0)>b+1):continue
   XO=lowjoin(O,Q) # cross positive low relative to all old/bank positive
   X,VX=rank(XO);BP,BC=rank(O,1)
   assert maxr(X)<=a and maxh(X,VX)<=K
   if capped:assert maxr(VX)<=K-2
   for i in range(n):
    for j in range(len(Q)):
     assert X[i][n+j]==1+max(N0[i])+max(UB[k][j] for k in range(len(Q)))
     assert VX[i][n+j]==1+max(BC[i])+max(VC[k][j] for k in range(len(Q)))
     stats["old_bank_pairs"]+=1
   stats["old_bank_embeddings"]+=1
   break
print(json.dumps(stats,sort_keys=True,separators=(",",":")))
