from random import Random
from itertools import combinations
from fractions import Fraction as Q
from math import comb
def o(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ranks(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for a in range(n):
  u=[[0]*n for _ in P];c=[[0]*n for _ in P]
  for j in range(a+1,n):
   u[a][j]=c[a][j]=1
   for i in range(a+1,j):
    for h in range(a,i):
     z=o(P[h],P[i],P[j])
     if z>0 and u[h][i]:u[i][j]=max(u[i][j],u[h][i]+1)
     if z<0 and c[h][i]:c[i][j]=max(c[i][j],c[h][i]+1)
   U[a][j]=max(row[j] for row in u);C[a][j]=max(row[j] for row in c)
 return U,C
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def scan(P):
 n=len(P);a=[0]*n;b=[0]*n;v=[0]*n;M=[0]*n;w=['']*n
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  if P[i][1]<P[j][1]:
   u=max(0,a[j]+1-a[i]);c=max(0,b[i]+1-b[j])
   a[i]+=u;b[j]+=c;w[i]+='1'*u;w[j]+='0'*c
  else:M[i]=max(M[i],M[j]+1)
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  if P[i][1]<P[j][1]:v[i]=max(v[i],v[j]+1)
 return a,b,w,v,M

def fullscan(P):
 n=len(P);x=[0]*n;y=[0]*n;w=['']*n
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  a=max(0,x[j]+1-x[i]);b=max(0,y[i]+1-y[j]);x[i]+=a;y[j]+=b
  w[i]+='1'*a;w[j]+='0'*b
 return x,y,w
def pads(H,V):
 if min(H,V)<0:return
 for I in combinations(range(H+V),H):
  s=['0']*(H+V)
  for i in I:s[i]='1'
  yield ''.join(s)
def matching(P,A,B):
 x,y,w=fullscan(P);n=len(P)
 opt=[set() for _ in P]
 for i in range(n):
  if y[i]<=B:
   opt[i]={w[i]+p for p in pads(A-x[i],B-y[i])}
  else:
   assert y[i]==B+1 and x[i]<=A-1
   for p in pads(A-1-x[i],0):
    s=w[i]+p
    for k,b in enumerate(s):
     if b=='0':opt[i].add(s[:k]+'1'+s[k+1:])
 M={}
 def aug(i,seen):
  for s in opt[i]:
   if s in seen:continue
   seen.add(s)
   if s not in M or aug(M[s],seen):M[s]=i;return True
  return False
 ok=all(aug(i,set()) for i in sorted(range(n),key=lambda i:len(opt[i])))
 return ok,opt,x,y,w
def incoming(P,A,B):
 n=len(P);U=[[0]*n for _ in P];C0=[[0]*n for _ in P]
 sig=[(0,)*A for _ in P];full=[(0,)*A for _ in P]
 Ue=[[0]*n for _ in P];Ce=[[0]*n for _ in P]
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  cand=[Ue[h][i] for h in range(i) if Q(P[i][1]-P[h][1],P[i][0]-P[h][0])<Q(P[j][1]-P[i][1],P[j][0]-P[i][0])]
  Ue[i][j]=1+max(cand+[0])
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  cand=[Ce[h][i] for h in range(i) if Q(P[i][1]-P[h][1],P[i][0]-P[h][0])>Q(P[j][1]-P[i][1],P[j][0]-P[i][0])]
  Ce[i][j]=1+max(cand+[0])
 for j in range(n):
  f=[max([0]+[Ce[i][j] for i in range(j) if Ue[i][j]>=u]) for u in range(1,A+1)]
  full[j]=tuple(f);sig[j]=tuple(min(B,v) for v in f)
 return sig,full
def all_dir(P,A,B):
 cs=sorted(set(Q(P[j][0]-P[i][0],P[i][1]-P[j][1]) for i,j in combinations(range(len(P)),2) if P[i][1]>P[j][1]))
 ts=[0]+[(cs[i]+cs[i+1])/2 for i in range(len(cs)-1)]+([cs[-1]+1] if cs else [])
 seq=[]
 for t in ts:
  QP=sorted((Q(x)+t*y,y) for x,y in P);U,Cs=ranks(QP)
  a=max(map(max,U));b=max(map(max,Cs));seq.append((a,b))
  if a<=A and b<=B:return True,seq
 return False,seq

import json

def outgoing_B(P,A):
 n=len(P);Ue=[[0]*n for _ in P];Ce=[[0]*n for _ in P]
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  if P[i][1]<P[j][1]:
   Ue[i][j]=1+max([0]+[Ue[j][k] for k in range(j+1,n) if P[j][1]<P[k][1]
                                  and Q(P[k][1]-P[j][1],P[k][0]-P[j][0])>Q(P[j][1]-P[i][1],P[j][0]-P[i][0])])
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  if P[i][1]<P[j][1]:
   Ce[i][j]=1+max([0]+[Ce[j][k] for k in range(j+1,n) if P[j][1]<P[k][1]
                                  and Q(P[k][1]-P[j][1],P[k][0]-P[j][0])<Q(P[j][1]-P[i][1],P[j][0]-P[i][0])])
 O=[tuple(max([0]+[Ce[i][j] for j in range(i+1,n) if Ue[i][j]>=u]) for u in range(1,A+1)) for i in range(n)]
 return O,Ue,Ce
def chk(P,A,B,stats):
 n=len(P);U,Cs=ranks(P);aa,bb,ww,v,M=scan(P)
 assert max(map(max,U))<=A and max(v[i]+M[i] for i in range(n))<=B and max(M)<=1
 assert max(map(max,Cs))<=B+1
 O,Ue,Ce=outgoing_B(P,A)
 assert all(max(D)<=B for D in O)
 W=[i for i,D in enumerate(O) if D[0]==B and D[-1]>0
    and all((i-j)*(P[i][1]-P[j][1])>0 for j in range(n) if j!=i)]
 if not W:return
 p=A-1;q=B-1
 D={i:tuple(c-1 for c in O[i][1:]) for i in W}
 assert len(set(D.values()))==len(W)
 old=[P[i] for i in W];U0,C0=ranks(old)
 assert max(map(max,U0))<=p and max(map(max,C0))<=q
 _,loc=incoming(old,p,q)
 I=dict(zip(W,loc));phi={i:tuple(q-h for h in reversed(I[i])) for i in W}
 assert len(set(phi.values()))==len(W)
 assert all(all(a<=b for a,b in zip(D[i],phi[i])) for i in W)
 stats["nonempty_outer"]+=1;stats["outer_labels"]+=len(W)
 OO,_,_=outgoing_B(old,p) if p else ([()] * len(old),None,None)
 psi=dict(zip(W,OO))
 assert len(set(psi.values()))==len(W)
 assert all(all(a<=b for a,b in zip(psi[i],D[i])) for i in W)
 # Downward cell filter from a true C-source/middle to outer W.
 for i in W:
  for s in range(i):
   if not any(P[s][1]>P[j][1] for j in range(s+1,n)):continue
   u=Ue[s][i]
   if u<=p:
    assert psi[i][u-1]<q
    stats["downward_track_checks"]+=1
    stats["nontrivial_downward_cells"]+=D[i][u-1]>=q
 Aset=set(D.values());mapping={D[i]:phi[i] for i in W}
 if len(W)==C(p+q,p):
  assert all(D[i]==phi[i] for i in W);stats["full_outer"]+=1
 from itertools import combinations_with_replacement
 universe={tuple(reversed(T)) for T in combinations_with_replacement(range(q+1),p)}
 missing=universe-Aset;unused=universe-set(mapping.values())
 assert sum(sum(v)-sum(d) for d,v in mapping.items())==sum(map(sum,missing))-sum(map(sum,unused))
 stats["area_transport_checks"]+=1
 for d in Aset:
  if all(not all(e>=x for e,x in zip(m,d)) for m in missing):
   assert mapping[d]==d;stats["upset_full_checks"]+=1
  if mapping[d]==d:continue
  x=d
  while x in mapping:
   y=mapping[x];assert x!=y
   x=y
  stats["transport_paths"]+=1
 for u in range(1,p+1):
  for c in range(1,q+1):
   # literal count of missing outer types in upper cell.
   from itertools import combinations_with_replacement
   total=sum(tuple(reversed(T))[u-1]>=c for T in combinations_with_replacement(range(q+1),p))
   occupied=sum(d[u-1]>=c for d in Aset)
   crossing=sum(D[i][u-1]<c<=phi[i][u-1] for i in W)
   assert crossing<=total-occupied
   stats["cell_bound_checks"]+=1
 # Track groups with common outgoing ideal, true C-cap paths.
 groups={}
 for i,d in enumerate(O):groups.setdefault(d,[]).append(i)
 for V in groups.values():
  r=len(V)
  if r<3:continue
  assert all(P[i][1]>P[j][1] for i,j in combinations(V,2))
  s=V[0]
  for i in W:
   if i>=s:continue
   u=Ue[i][s];assert u>0
   tau=B+2-r
   assert tau>=1 # otherwise B edge to source extends track beyond cap bound.
   stats["track_edge_checks"]+=1
   if u>1:
    assert 1<=u-1<=p and 1<=r-2<=q and phi[i][u-2]>=r-2
    stats["track_cell_constraints"]+=1
    stats["nontrivial_transport_cells"]+=D[i][u-2]<r-2
r=Random(390011)
from collections import defaultdict
import json
stats=defaultdict(int)
for z in range(6000):
 n=r.randrange(4,15);P=list(enumerate(r.sample(range(100000),n)))
 if any(o(*w)==0 for w in combinations(P,3)):continue
 aa,bb,ww,v,M=scan(P)
 if max(M)>1:continue
 U,Cs=ranks(P);A=max(map(max,U));B=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1)
 if min(A,B)<2:continue
 chk(P,A,B,stats)
target=[(1651,254),(1912,1373),(2196,12788),(5437,42499),(6746,37970),(6931,27791),(7224,84658),(9023,88126)]
T=defaultdict(int);chk(target,3,3,T);assert T["nontrivial_transport_cells"]>=1
U,Cs=ranks(target);assert max(U[i][j]+Cs[i][j] for i,j in combinations(range(len(target)),2))==6
print(json.dumps({"random":dict(stats),"target":dict(T)},indent=2,sort_keys=True))
