from itertools import product
from random import Random
import json,time
R=Random(94281)
def arcs(P,r):
 n=len(P);a=sorted(range(n),key=lambda i:P[i][r]);b=sorted(range(n),key=lambda i:P[i][(r+1)%3]);B=[0]*n
 for j,i in enumerate(b):B[i]=j
 L=[[0]*n for _ in range(n+1)]
 for i in range(n):
  H=[0]*n
  for x in a[i:]:
   j=B[x];h=1+max(H[:j],default=0);H[j]=h
  v=0
  for j in range(n):
   v=max(v,H[j]);L[i][j]=v
 out=[]
 for i in range(n):
  for j in range(n):
   M=L[i][j]-L[i+1][j]-(L[i][j-1]-L[i+1][j-1]if j else 0)
   assert M in (0,1)
   if M:out.append((a[i],b[j]))
 return out
def triple(P,E):
 T=[]
 for e in product(*E):
  U=[P[e[r][0]][r]for r in range(3)];L=[P[e[(r-1)%3][1]][r]for r in range(3)]
  if all(l<=u for l,u in zip(L,U))and sum(L)<=0<=sum(U):T.append((e,L,U))
 return T
def match(adj):
 V={}
 def add(i,seen):
  for j in adj[i]:
   if j in seen:continue
   seen.add(j)
   if j not in V or add(V[j],seen):V[j]=i;return True
  return False
 return sum(add(i,set())for i in range(len(adj)))
def analyze(P):
 E=[arcs(P,r)for r in range(3)];T=triple(P,E);G=[set()for _ in P]
 for r in range(3):
  for a,b in E[r]:
   if a==b:G[a].add(r)
 X=[i for i,g in enumerate(G)if g];n=len(P)
 # only roots having at least one positive loop
 L=[];N=[]
 for i in X:
  a=[];b=[]
  for j,(e,l,u)in enumerate(T):
   if not any(e[r]==(i,i)for r in G[i]):continue
   b.append(j)
   if all(x<=v<=y for x,v,y in zip(l,P[i],u)):a.append(j)
  L.append(a);N.append(b)
 return E,T,G,X,match(L),match(N)

# Exact controls, fixed deterministic seed.
from itertools import combinations
from argparse import ArgumentParser
def checked(P):
 E,T,G,X,L,N=analyze(P)
 n=len(P);m=[];g=list(map(len,E));F=[]
 for r in range(3):
  Q=sorted([i for i in range(n) if not any(P[j][r]>=P[i][r] and P[j][(r+1)%3]<=P[i][(r+1)%3] and i!=j for j in range(n))],key=lambda i:P[i][r])
  F.append(Q);m.append(len(Q))
  assert Q==sorted([i for i,j in E[r]if i==j],key=lambda i:P[i][r])
  assert all(P[i][(r+1)%3]<P[j][(r+1)%3]for i,j in zip(Q,Q[1:]))
 for r in range(3):
  assert all(P[i][(r+1)%3]<=P[j][(r+1)%3]for i in F[r]for j in F[(r+1)%3])
 b=sum(g)-2+sum((m[r]-1)*(m[s]-1)for r,s in combinations(range(3),2))
 assert len(T)>=b
 if min(g)>=2:assert b>=sum(m)>=len(X)
 else:assert len(T)>=n
 return E,T,F,X,L,N,b
P1=[(6350,50219,-56569),(-15326,77012,-61686),(-67305,52890,14415)]
E,T,F,X,L,N,b=checked(P1)
assert len(X)==3 and sum(all(a==b for a,b in e)for e,l,u in T)==1
P2=[(97678,11347,-109025),(-41578,22599,18979),(-34592,-56233,90825),(-89573,59602,29971)]
E,T,F,X,L,N,b=checked(P2)
low=[max(P2[i][r]for i in F[(r-1)%3])for r in range(3)]
up=[min(P2[i][r]for i in F[r])for r in range(3)]
assert all(x<=y for x,y in zip(low,up))and not(sum(low)<=0<=sum(up))
P3=[(-905033,-887559,1792592),(702908,-358585,-344323),(469877,455009,-924886),(848097,791629,-1639726),(713702,-244051,-469651),(490848,784900,-1275748),(855458,-203430,-652028),(990925,-801138,-189787)]
E,T,F,X,L,N,b=checked(P3)
Q=[p for i,p in enumerate(P3)if i not in X]
E2=[arcs(Q,r)for r in range(3)]
assert len(T)==len(P3)==8 and len(X)==3 and len(triple(Q,E2))==6
print('limitations exact: all-loop triples=1 vs roots=3; common cut lower',low,'upper',up,'; tight peel 8 -> 6 dropping 3',flush=True)
ap=ArgumentParser();ap.add_argument('--samples',type=int,default=20000);o=ap.parse_args()
res={'stocks':0,'all_root_loop':0,'root_loop_count':0,'local_deficit':0,'nonlocal_deficit':0,'body_cells':0,'eligible_pairbox_axis_cells':0,'g_min1':0}
for t in range(o.samples):
 n=3+t%13;P=[];a=set();b=set();c=set()
 while len(P)<n:
  x,y=R.randrange(-100000,100001),R.randrange(-100000,100001);z=-x-y
  if x in a or y in b or z in c:continue
  a.add(x);b.add(y);c.add(z);P.append((x,y,z))
 E,T,F,X,L,N,b=checked(P)
 res['stocks']+=1;res['root_loop_count']+=len(X);res['all_root_loop']+=len(X)==n;res['local_deficit']+=L<len(X);res['nonlocal_deficit']+=N<len(X);res['body_cells']+=len(T);res['eligible_pairbox_axis_cells']+=b;res['g_min1']+=min(map(len,E))==1
print(json.dumps(res,sort_keys=True))
print('PASS exact frontier controls; matching deficits are observations only')
