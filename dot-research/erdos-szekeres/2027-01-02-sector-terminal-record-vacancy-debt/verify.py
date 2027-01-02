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

def inter(D,w):
 return all(w[j]<=D[j] and (j+1==len(D) or D[j+1]<=w[j]) for j in range(len(D)))
def gen_spine(D,h):
 R=list(h);path=[tuple(R)]
 for j in reversed(range(len(D))):
  R[j]=D[j];assert path[-1]!=tuple(R);path.append(tuple(R))
 return path
def check(P,a,b,stats):
 n=len(P);U,Cs=ranks(P);_,_,_,v,M=scan(P)
 assert max(map(max,U))<=a and max(v[i]+M[i] for i in range(n))<=b and max(M)<=1
 assert max(map(max,Cs))<=b+1 and max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))<=a+b
 O,EU,EC=outgoing_B(P,a);R=[rows(d,b) for d in O];G=defaultdict(list)
 for i,d in enumerate(R):G[d].append(i)
 stats["stocks"]+=1
 W=[d for d in G if d[0]==a and d[-1]>0]
 for D,V in G.items():
  if D[0]==a or D[-1]>0 or len(V)<2:continue
  for h in W:
   w=tuple(x-1 for x in h[1:])
   if not inter(D[:-1],w) or not inter(trans(D[:-1],a-1),trans(w,a-1)):continue
   # convert transposed via trans / rows
   cap=gen_spine(D,h);cup=[rows(t,b) for t in gen_spine(trans(D,a),trans(h,a))]
   kS=sum(t not in G for t in cap);kV=sum(t not in G for t in cup)
   A=[G[t][0] for t in cap[:-1] if t in G]+V
   assert all(i<j for i,j in zip(A,A[1:]))
   assert all(o(P[i],P[j],P[k])<0 for i,j,k in zip(A,A[1:],A[2:]))
   assert len(A)-1==b-kS+len(V)-1 and len(A)-1<=b+1
   assert len(V)-1<=kS+1
   q=V[-1];Cout=[j for j in range(q+1,n) if P[q][1]>P[j][1]]
   if Cout:
    assert len(V)-1<=kS
    stats["mixed_outgoing_debt"]+=1
   else:
    B=[G[t][0] for t in cup[:-1] if t in G]+[q]
    assert all(i<j and P[i][1]<P[j][1] for i,j in zip(B,B[1:]))
    assert all(o(P[i],P[j],P[k])>0 for i,j,k in zip(B,B[1:],B[2:]))
    assert not set(A[1:-1])&set(B[1:-1])
    assert len(A)+len(B)-2<=a+b
    stats["sink_debt"]+=1
   assert len(V)-1<=kS+kV
   stats["interlaced_debt_checks"]+=1
 rec=[i for i in range(n) if all(P[i][1]>P[j][1] for j in range(i+1,n))]
 assert rec==[i for i,d in enumerate(R) if not any(d)]
 ind={}
 for i in range(n):
  if i in rec:ind[i]=rec.index(i)
  else:ind[i]=max(j for j,k in enumerate(rec) if i<k and P[i][1]<P[k][1])
 for i,j in combinations(range(n),2):
  if P[i][1]<P[j][1]:assert ind[i]>=ind[j];stats["B_index_checks"]+=1
 premise=all(not(any(P[i][1]>P[j][1]>P[k][1] for j,k in combinations(range(i+1,n),2)))
             for i,d in enumerate(R) if any(d) and d[0]<a and d[-1]==0)
 if not premise:return
 stats["terminal_premise_stocks"]+=1
 if len(rec)>=3:
  stats["terminal_nontrivial"]+=1
  for i,k in enumerate(rec[:-2]):
   assert [j for j in range(n) if ind[j]==i]==[k];stats["singleton_classes"]+=1
  assert sorted((y for x,y in P),reverse=True)[:len(rec)-1]==[P[k][1] for k in rec[:-1]]
  S=[i for i in range(n) if i not in rec[:-2]];Qp=[P[i] for i in S]
  OO,Eu,Ec=outgoing_B(Qp,a)
  for i,j in combinations(range(len(S)),2):
   if P[S[i]][1]<P[S[j]][1]:assert EC[S[i]][S[j]]==Ec[i][j];stats["surviving_cap_rank_checks"]+=1
  for i,k in enumerate(S):assert O[k][0]==OO[i][0];stats["surviving_cap_max_checks"]+=1
# use same seed bank as previous census controls, not an enlarged search
r=Random(129875);stats=defaultdict(int)
for z in range(6000):
 n=r.randrange(4,15);P=list(enumerate(r.sample(range(100000),n)))
 if any(o(*w)==0 for w in combinations(P,3)):continue
 _,_,_,v,M=scan(P)
 if max(M)>1:continue
 U,Cs=ranks(P);a=max(map(max,U));b=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1,max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))-a)
 if min(a,b)<2:continue
 check(P,a,b,stats)
# Explicit terminal three-record control satisfying lemma premise.
P=[(0,0),(1,1),(2,20),(3,4),(4,16),(5,10)]
# If collinearity appears, choose a rational perturbation of lower p.
assert all(o(*w)!=0 for w in combinations(P,3))
_,_,_,v,M=scan(P);U,Cs=ranks(P)
a=max(map(max,U));b=max(max(v[i]+M[i] for i in range(len(P))),max(map(max,Cs))-1,max(U[i][j]+Cs[i][j] for i,j in combinations(range(len(P)),2))-a)
V=defaultdict(int);check(P,a,b,V);assert V["terminal_nontrivial"]==1
print(json.dumps({"bank":dict(stats),"explicit":dict(V)},sort_keys=True))
