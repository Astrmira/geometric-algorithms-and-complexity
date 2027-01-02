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

from itertools import combinations_with_replacement
def ideals(p,q):return [tuple(reversed(t)) for t in combinations_with_replacement(range(p+1),q)]
def cells(D):return {(u,j+1) for j,w in enumerate(D) for u in range(1,w+1)}

from collections import Counter
def subset(A,B):return all(a<=b for a,b in zip(A,B))
def chainheight(D):
 D=sorted(D,key=lambda d:(sum(d),d));L=[]
 for i,d in enumerate(D):L.append(1+max([L[j] for j in range(i) if subset(D[j],d)]+[0]))
 return max(L+[0])
def struct():
 st=defaultdict(int)
 for a in range(2,9):
  for b in range(2,9):
   Ds=defaultdict(list);Vs=defaultdict(list)
   for d in ideals(a-1,b-1):
    D=d+(0,);e=trans(D,a);h=(a,)+tuple(x+1 for x in d)
    for s in gen_spine(D,h)[1:-1]:Ds[s].append(D)
    for t in gen_spine(e,trans(h,a))[1:-1]:Vs[rows(t,b)].append(D)
   for A,k in [(Ds,a),(Vs,b)]:
    for M,V in A.items():
     assert len(V)==k and len(set(V))==k
     for u,w in combinations(V,2):assert subset(u,w) or subset(w,u)
     st["incidence_slots"]+=1;st["chain_pair_checks"]+=k*(k-1)//2
   st["dimensions"]+=1
 return dict(st)
def inject(opts):
 match={}
 def dfs(i,seen):
  for t in opts[i]:
   if t in seen:continue
   seen.add(t)
   if t not in match or dfs(match[t],seen):match[t]=i;return True
  return False
 return all(dfs(i,set()) for i in sorted(range(len(opts)),key=lambda i:len(opts[i])))
def actual(P,a,b,st):
 n=len(P);O,_,_=outgoing_B(P,a);R=[rows(d,b) for d in O];G=Counter(R);L=set(ideals(a,b));M=L-set(G)
 D=[d for d,r in G.items() if r>1];h=chainheight(D);N={};use=Counter()
 for d in D:
  W=(a,)+tuple(x+1 for x in d[:-1]);e=trans(d,a)
  S=gen_spine(d,W);V=[rows(t,b) for t in gen_spine(e,trans(W,a))]
  Q=(set(S)|set(V))&M
  assert len(Q)>=G[d]-1 and all(subset(d,t) and d!=t for t in Q)
  N[d]=Q;use.update(sorted(Q)[:G[d]-1])
 for m,k in use.items():
  if m[0]==a and m[-1]>0:cap=1
  elif m[0]==a:cap=min(a,h)
  else:assert m[-1]>0;cap=min(b,h)
  assert k<=cap;st["capacitated_hole_checks"]+=1
 if h==1:
  assert all(not N[d]&N[e] for d,e in combinations(D,2))
  assert max(use.values(),default=0)<=1 and n<=len(L)
  st["antichain_stocks"]+=1
 opts=[[t for t in L if subset(d,t)] for d in R]
 if not inject(opts):st["upward_fail"]+=1
 else:st["upward_pass"]+=1
 opts=[[t for t in L if subset(t,d)] for d in R]
 if not inject(opts):st["downward_fail"]+=1
 # Exact restricted Hall check for all principal upsets with antichain dup subsets.
 for lo in G:
  DI=[d for d in D if subset(lo,d)]
  if chainheight(DI)<=1:
   assert sum(r for d,r in G.items() if subset(lo,d))<=sum(subset(lo,d) for d in L)
   st["principal_antichain_Hall"]+=1
 if h==2 and all(G[d]==2 for d in D):
  st["tree_criterion_stocks"]+=1
  H=defaultdict(list)
  for d,V in N.items():
   for m in V:H[m].append(d)
  adj={d:set() for d in D};private=Counter();edges=[]
  for m,V in H.items():
   assert len(V)<=2
   if len(V)==1:private[V[0]]+=1
   else:
    i,j=V;adj[i].add(j);adj[j].add(i);edges.append((i,j))
  seen=set();ok=True
  for d in D:
   if d in seen:continue
   S=set();stack=[d]
   while stack:
    x=stack.pop()
    if x in S:continue
    S.add(x);stack.extend(adj[x]-S)
   seen|=S;E=[(i,j) for i,j in edges if i in S]
   if len(E)<len(S) and not any(private[i] for i in S):ok=False;st["deficient_tree_components"]+=1
  assert ok==inject([N[d] for d in D])
  if ok:st["canonical_tree_pass"]+=1
  else:st["canonical_tree_fail"]+=1
 st["stocks"]+=1
def main():
 st=defaultdict(int);r=Random(129875)
 for _ in range(6000):
  n=r.randrange(4,15);P=list(enumerate(r.sample(range(100000),n)))
  if any(o(*w)==0 for w in combinations(P,3)):continue
  _,_,_,v,M=scan(P)
  if max(M)>1:continue
  U,Cs=ranks(P);a=max(map(max,U));b=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1,max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))-a)
  if min(a,b)<2:continue
  actual(P,a,b,st)
 assert st["upward_fail"]==0
 P=list(enumerate([24545,16682,75392,37474]))
 O,_,_=outgoing_B(P,2);assert O.count((0,0))==2
 U,Cs=ranks(P);_,_,_,v,M=scan(P)
 assert max(map(max,U))<=2 and max(v[i]+M[i] for i in range(len(P)))<=2 and max(map(max,Cs))<=3 and max(M)<=1
 assert max(U[i][j]+Cs[i][j] for i,j in combinations(range(len(P)),2))<=4
 print(json.dumps({"structural":struct(),"bank":dict(st),"downward_counter_empty":2},sort_keys=True))
if __name__=="__main__":main()
