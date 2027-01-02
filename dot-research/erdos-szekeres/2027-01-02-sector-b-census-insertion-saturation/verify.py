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

from collections import defaultdict
def rows(D,b):return tuple(sum(v>=c for v in D) for c in range(1,b+1))
def trans(R,a):return tuple(sum(v>=u for v in R) for u in range(1,a+1))
def spine(D,a,b):
 h=(a,)+tuple(d+1 for d in D[:-1]);H=list(h);ret=[h]
 for j in reversed(range(b)):
  H[j]=D[j];ret.append(tuple(H))
 assert len(set(ret))==b+1
 return ret
def check(P,a,b,stats,extra=True):
 n=len(P);U,Cs=ranks(P);_,_,_,v,M=scan(P)
 assert max(map(max,U))<=a and max(v[i]+M[i] for i in range(n))<=b and max(M)<=1
 assert max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))<=a+b
 if extra:assert max(map(max,Cs))<=b+1
 O,e,f=outgoing_B(P,a);R=[rows(d,b) for d in O];Oset=set(R);G=defaultdict(list)
 for i,d in enumerate(R):G[d].append(i)
 stats["stocks"]+=1;stats["labels"]+=n
 F0=comb(a+b,a)
 if len(G)==F0:stats["full_census"]+=1;assert n==F0
 if len(G)<n:stats["duplicate_labels"]+=n-len(G);stats["duplicate_stocks"]+=1
 for d,V in G.items():
  if any(x==a for x in d) or d[-1]>0:continue
  cap=spine(d,a,b);cup=[rows(t,b) for t in spine(trans(d,a),b,a)]
  # transpose helper: rows(t,b) converts transposed row widths to old row widths
  capfull=all(t in G for t in cap);cupfull=all(t in G for t in cup)
  assert cap[0]==cup[0]
  for p in V:
   if capfull:
    Q=[G[t][0] for t in cap[:-1]]+[p]
    assert all(len(G[t])==1 for t in cap[:-1])
    assert all(i<j for i,j in zip(Q,Q[1:]))
    assert all(P[i][1]<P[j][1] for i,j in zip(Q[:-2],Q[1:-1]))
    assert all(o(P[i],P[j],P[k])<0 for i,j,k in zip(Q,Q[1:],Q[2:]))
    stats["cap_paths"]+=1
    if P[Q[-2]][1]>P[p][1]:stats["cap_last_C"]+=1;stats.setdefault("example_cap_last_C",P)
    for q in range(p+1,n):
     if P[p][1]>P[q][1]:
      assert U[Q[0]][q]+Cs[Q[0]][q]>=Cs[Q[0]][q] and Cs[Q[0]][q]>=b+1
      if extra:assert all(P[r][1]>P[q][1] for r in range(q+1,n))
   if cupfull and all(P[p][1]<P[j][1] for j in range(p+1,n)):
    Q=[G[t][0] for t in cup[:-1]]+[p]
    assert all(len(G[t])==1 for t in cup[:-1])
    assert all(i<j and P[i][1]<P[j][1] for i,j in zip(Q,Q[1:]))
    assert all(o(P[i],P[j],P[k])>0 for i,j,k in zip(Q,Q[1:],Q[2:]))
    stats["cup_paths_sink"]+=1
  if len(V)>1:
   stats["duplicate_types"]+=1
   for p,q in combinations(V,2):
    assert P[p][1]>P[q][1]
    if extra:assert not capfull or not cupfull
    stats["duplicate_spine_checks"]+=1
  for p in V:
   if any(P[p][1]>P[q][1]>P[r][1] for q,r in combinations(range(p+1,n),2)):
    if extra:assert not capfull
    stats["Cchain2_spine_checks"]+=1

def extreme(a,b):
 if not a or not b:return [(0,0)]
 L=extreme(a-1,b);R=extreme(a,b-1)
 from math import ceil
 K=2+max([0]+[ceil(abs(Q(v[1]-u[1],v[0]-u[0]))) for P in [L,R] for u,v in combinations(P,2)])
 T=10*(1+K)*(1+max(abs(x)+abs(y) for P in [L,R] for x,y in P))
 return L+[(x+T,y+K*T) for x,y in R]
def saturated_controls(stats):
 for a in range(2,4):
  for b in range(2,4):
   P=extreme(a,b);n=len(P)
   S=1+max(abs(Q(v[1]-u[1],v[0]-u[0])) for u,v in combinations(P,2))
   P=[(x,y+S*x) for x,y in P]
   assert len(P)==comb(a+b,a) and max_of_ranks(P)==(a,b)
   assert all(P[i][1]<P[i+1][1] for i in range(n-1))
   O,_,_=outgoing_B(P,a);assert len(set(O))==n
   stats["saturated_B_stocks"]+=1
   check(P,a,b,stats)
   # All representative midpoints of X/Y order gaps; finite candidate bank.
   XX=[P[0][0]-1]+[Q(P[i][0]+P[i+1][0],2) for i in range(n-1)]+[P[-1][0]+1]
   YY=[P[0][1]-1]+[Q(P[i][1]+P[i+1][1],2) for i in range(n-1)]+[P[-1][1]+1]
   for x in XX:
    for y in YY:
     z=(Q(x),Q(y))
     if any(o(u,v,z)==0 for u,v in combinations(P,2)):continue
     QP=sorted(P+[z]);idx=QP.index(z);stats["insertion_candidates"]+=1
     U,Cs=ranks(QP);_,_,_,v,M=scan(QP)
     ma=max(map(max,U));mb=max(v[i]+M[i] for i in range(len(QP)))
     if ma>a or mb>b:continue
     stats["direction_legal_insertions"]+=1
     OO,_,_=outgoing_B(QP,a);old=[d for i,d in enumerate(OO) if i!=idx]
     assert old==O
     p=next(i for i,d in enumerate(OO) if i!=idx and d==OO[idx])
     assert (p-idx)*(QP[p][1]-QP[idx][1])<0
     K=max(U[i][j]+Cs[i][j] for i,j in combinations(range(len(QP)),2));assert K>=a+b+1
     stats["forced_large_convex_insertions"]+=1
def max_of_ranks(P):
 U,Cs=ranks(P);return max(map(max,U)),max(map(max,Cs))
r=Random(129875);stats=defaultdict(int)
for z in range(6000):
 n=r.randrange(4,15);P=list(enumerate(r.sample(range(100000),n)))
 if any(o(*w)==0 for w in combinations(P,3)):continue
 _,_,_,v,M=scan(P)
 if max(M)>1:continue
 U,Cs=ranks(P);a=max(map(max,U));b=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1,max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))-a)
 if min(a,b)<2:continue
 check(P,a,b,stats)
saturated_controls(stats)
P=[(0,0),(1,2),(2,20),(4,22),(6,26),(8,10),(10,14)]
U,Cs=ranks(P);_,_,_,v,M=scan(P)
assert all(o(*w)!=0 for w in combinations(P,3))
assert max(map(max,U))==2 and max(map(max,Cs))==3 and max(v[i]+M[i] for i in range(len(P)))==2 and max(M)==1
O,_,_=outgoing_B(P,2);R=[rows(d,2) for d in O]
assert R[0]==(2,2) and R[2]==(2,0) and R[5]==(1,0)
assert P[0][1]<P[2][1] and P[2][1]>P[5][1] and o(P[0],P[2],P[5])<0
assert max(U[i][j]+Cs[i][j] for i,j in combinations(range(len(P)),2))==5 # outside K=4
stats["direction_only_last_C_control"]=1
print(json.dumps(dict(stats),sort_keys=True))
