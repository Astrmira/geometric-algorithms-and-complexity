#!/usr/bin/env python3
from math import comb
from functools import lru_cache
from itertools import combinations
from fractions import Fraction
from random import Random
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

stats=dict(grouped_recurrences=0,base_identities=0,complement_identities=0,
           row_zero_slack=0,box_shift_checks=0,path_counts=0,path_weights=0,
           sharp_parent_histograms=0,physical_banks=0,physical_bank_labels=0,
           physical_bank_pairs=0,old_bank_embeddings=0,old_bank_pairs=0,
           physical_lowers=0,physical_lower_labels=0,physical_lower_pairs=0)
def grouped(D,p,q,c):
 if p==0:return C(c+D,D)
 L=sum(C(r+q-2,r)*C(p+c-r,k) for k in range(p) for r in range(p-k))
 R=sum(C(p-k+q-i-2,p-k-1)*C(c+k+i,k+i) for i in range(1,D) for k in range(p))
 F=sum(C(p-k+q-D-1,p-k)*C(c+k+D,k+D) for k in range(p))
 return L+R+F+C(c+p+D,p+D)
def target(a,b,d,c):
 K=a+b+1-d+c
 return sum(C(K-1,j) for j in range(d+1))+T(a-d,b-d,K,d)
def T(A,B,K,d):
 return sum(C(x+y-2,x-1)*C(K-x-y,d) for x in range(1,A+1) for y in range(1,B+1))
for D in range(2,9):
 d=D-1
 for p in range(10):
  for c in range(8):
   assert grouped(D,p,D,c)==sum(C(p+c+D-1,j) for j in range(D-1,p+D+1))
   stats["base_identities"]+=1
   for q in range(D+1,D+10):
    K=p+q+c;a=p+D;b=q-2
    assert sum(C(K-1,j) for j in range(a+1))-grouped(D,p,q,c)==target(a,b,d,c)
    stats["complement_identities"]+=1
    if p:
     assert grouped(D,p,q+1,c)-grouped(D,p,q,c)==grouped(D,p-1,q+1,c)
     stats["grouped_recurrences"]+=1
    if c==0:
     assert target(a,b,d,c)==sum(C(K-1,j) for j in range(a-d,a+1))
     stats["row_zero_slack"]+=1
    A=a-d;B=b-d
    assert T(A,B+1,K+1,d)-T(A-1,B+1,K,d)-T(A,B,K,d)==C(K-1,d)
    stats["box_shift_checks"]+=1
for D in range(2,6):
 d=D-1
 for p in range(5):
  for q in range(D+1,D+5):
   W=paths(p,q)
   for c in range(4):
    z=p+c
    total=0
    for w in W:
     r=w.count('R');l=w.count('L');k=len(w)-len(w.lstrip('R'))
     aa=k+min(D,q-l);bb=z-r
     total+=C(aa+bb,aa)
    assert total==grouped(D,p,q,c)
    stats["path_counts"]+=1;stats["path_weights"]+=len(W)
for d in range(1,6):
 for a in range(d,d+6):
  for b in range(d,d+6):
   W=paths(a-d,b-d)
   hs=[0 if 'R' not in w else b-d+w.count('R')-w.index('R') for w in W]
   for c in range(4):
    K=a+b+1-d+c
    actual=sum(C(K-h,d) for h in hs)+sum(C(K-1,j) for j in range(d-1))
    assert actual==target(a,b,d,c)
    stats["sharp_parent_histograms"]+=1

def make_children(P,children):
 # Shear each ordinary cup-cap child to negative slope, then scale
 # parents uniformly to protect distinct-parent orientations.
 parts=[]
 for T0 in children:
  mx=max([(Y-y+X-x-1)//(X-x) for (x,y),(X,Y) in combinations(T0,2)],default=0)+2
  T=[(x,y-mx*x) for x,y in T0]
  assert all(x<X and y>Y for (x,y),(X,Y) in combinations(T,2))
  parts.append(T)
 R=max(abs(v) for x,y,w in P for v in (x,y));D=max(abs(v) for T in parts for x,y in T for v in (x,y))
 scale=1000*(R+1)*(D+1)**2
 Q=[];ids=[]
 for i,(x,y,w) in enumerate(P):
  for j,(X,Y) in enumerate(parts[i]):Q.append((scale*x+X,scale*y+Y));ids.append((i,j))
 return Q,parts,ids
def bank_gen(a,b,d,c):
 p=a-d-1;q=b+2;D=d+1;z=p+c
 P=full(p,q);children=[]
 for x,y,w in P:
  r=w.count('R');l=w.count('L');k=len(w)-len(w.lstrip('R'))
  aa=k+min(D,q-l);bb=z-r
  children.append([(x,y) for x,y,_ in full(aa,bb)])
 Q,parts,ids=make_children(P,children)
 return Q,P,parts,ids
def lower_gen(a,b,d,c):
 A=a-d;B=b-d;K=a+b+1-d+c
 P=full(A,B);children=[]
 for i,(x,y,w) in enumerate(P):
  h=0 if 'R' not in w else B+w.count('R')-w.index('R')
  if i==0:children.append(bank(d,K-1,K))
  else:children.append([(x,y) for x,y,_ in full(d,K-d-h)])
 Q,parts,ids=make_children(P,children)
 return Q,P,parts,ids
def physical_pairs(Q,P,parts,ids):
 U,V=rank(Q);UP,VP=rank([(x,y) for x,y,w in P]);local=[rank(T0) for T0 in parts]
 for i,j in combinations(range(len(Q)),2):
  u,s=ids[i];v,t=ids[j];Lu,Lv=local[u];Ru,Rv=local[v]
  if u==v:assert U[i][j]==Lu[s][t] and V[i][j]==Lv[s][t]
  else:
   assert U[i][j]==UP[u][v]+max(Lu[s])
   assert V[i][j]==VP[u][v]+max(Rv[k][t] for k in range(len(parts[v])))
 return U,V
Rng=Random(228420)
for a,b,d,c in [(2,2,1,0),(2,2,2,0),(2,3,2,1),(3,2,2,0),
                (3,3,2,0),(3,3,2,1),(4,3,2,0),(4,3,2,1),(4,4,2,0),
                (4,3,3,0),(4,4,3,0),(5,4,3,0),(5,5,4,0)]:
 K=a+b+1-d+c
 L,P,parts,ids=lower_gen(a,b,d,c)
 assert len(L)==target(a,b,d,c)
 U,V=physical_pairs(L,P,parts,ids)
 Y,_=rank(sorted((-y,x) for x,y in L));N,_=rank(L,-1)
 assert maxr(U)<=a and maxr(Y)<=b and maxr(N)<=d and maxh(U,V)<=K
 stats["physical_lowers"]+=1;stats["physical_lower_labels"]+=len(L);stats["physical_lower_pairs"]+=C(len(L),2)
 if a==d:continue
 Q,P,parts,ids=bank_gen(a,b,d,c)
 assert len(Q)==grouped(d+1,a-d-1,b+2,c)
 U,V=physical_pairs(Q,P,parts,ids)
 UB,VB=rank(Q,1);UC,VC=rank(Q,-1)
 assert maxr(U)<=a and maxh(U,V)<=K
 for j in range(len(Q)):
  u=max(UB[i][j] for i in range(len(Q)));v=max(VC[i][j] for i in range(len(Q)))
  assert u<=a-d-1 and u+v<=a-d-1+c
 stats["physical_banks"]+=1;stats["physical_bank_labels"]+=len(Q);stats["physical_bank_pairs"]+=C(len(Q),2)
 for trial in range(400):
  n=Rng.randrange(2,8);O=list(zip(sorted(Rng.sample(range(1000),n)),Rng.sample(range(1000),n)))
  if any(not orient(O[i],O[j],O[k]) for i,j,k in combinations(range(n),3)):continue
  A0,B0=rank(O);Y0,_=rank(sorted((-y,x) for x,y in O));N0,_=rank(O,-1)
  if maxr(A0)>a or maxr(Y0)>b or maxr(N0)>d or maxh(A0,B0)>K:continue
  J=lowjoin(O,Q);JU,JV=rank(J);OP,OB=rank(O,1)
  assert maxr(JU)<=a and maxh(JU,JV)<=K
  for i in range(n):
   for j in range(len(Q)):
    assert JU[i][n+j]==1+max(N0[i])+max(UB[k][j] for k in range(len(Q)))
    assert JV[i][n+j]==1+max(OB[i])+max(VC[k][j] for k in range(len(Q)))
    stats["old_bank_pairs"]+=1
  stats["old_bank_embeddings"]+=1
  break
# Extra higher-d positive slack bank controls, independent of larger lower stocks.
for a,b,d,c in [(5,4,3,1),(5,4,3,2),(6,5,4,1)]:
 K=a+b+1-d+c
 Q,P,parts,ids=bank_gen(a,b,d,c)
 assert len(Q)==grouped(d+1,a-d-1,b+2,c)
 U,V=physical_pairs(Q,P,parts,ids);UB,VB=rank(Q,1);UC,VC=rank(Q,-1)
 assert maxr(U)<=a and maxh(U,V)<=K
 for j in range(len(Q)):
  u=max(UB[i][j] for i in range(len(Q)));v=max(VC[i][j] for i in range(len(Q)))
  assert u<=a-d-1 and u+v<=a-d-1+c
 stats["physical_banks"]+=1;stats["physical_bank_labels"]+=len(Q);stats["physical_bank_pairs"]+=C(len(Q),2)
print(json.dumps(stats,sort_keys=True,separators=(",",":")))
