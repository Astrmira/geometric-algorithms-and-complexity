from itertools import combinations
from random import Random
from collections import defaultdict
import json
def ed(a,b):return tuple(sorted((a,b)))
def adj(n,E):
 A=[[]for _ in range(n)]
 for i,j in E:A[i].append(j);A[j].append(i)
 return A
def parts(n,E):
 A=[{i}for i in range(n)]
 for i,j in E:
  if A[i]is A[j]:continue
  Q=A[i]|A[j]
  for v in Q:A[v]=Q
 return [frozenset(q)for q in A]
def nearNav(D,G,tau):
 n=len(D);A=adj(n,G)
 return all(any(D[u][t]<D[s][t]for u in A[s])for s in range(n)for t in range(n)if D[s][t]>tau)
def mst(D,E,T0,tie=0):
 n=len(D);A=[{i}for i in range(n)]
 for e in T0:
  i,j=e;Q=A[i]|A[j]
  for v in Q:A[v]=Q
 EE=list(E);rng=Random(tie);rng.shuffle(EE);EE.sort(key=lambda e:D[e[0]][e[1]])
 T=[]
 for i,j in EE:
  if A[i]is A[j]:continue
  T.append((i,j));Q=A[i]|A[j]
  for v in Q:A[v]=Q
 return T
stats=defaultdict(int);samples=[]
def audit(D,G,tau,tie=0,require_approx=True,tag=None):
 n=len(D);G=set(G);allE=list(combinations(range(n),2));lo={e for e in allE if D[e[0]][e[1]]<=tau};initial=parts(n,lo);co=[set(A)for A in initial]
 # equal initial sets must share identity
 for A in set(initial):
  z=set(A)
  for a in A:co[a]=z
 c=len(set(initial));GA={e for e in G if initial[e[0]]!=initial[e[1]]}
 if require_approx:assert nearNav(D,G,tau)
 TF=mst(D,[e for e in allE if e not in lo],lo,tie);assert len(TF)==c-1
 qC=parts(n,lo|GA);connected=len(set(qC))==1
 if require_approx:assert connected
 A=adj(n,G);T=set(TF);S=set();partner={};part=set();F=0;failE=set()
 for a,b in TF:
  X,Y=co[a],co[b];assert X is not Y
  cross={e for e in GA if(e[0]in X and e[1]in Y)or(e[1]in X and e[0]in Y)}
  assert not cross&part;part.update(cross)
  u=[i for i in A[a]if D[i][b]<D[a][b]];v=[i for i in A[b]if D[i][a]<D[a][b]]
  assert all(i in Y for i in u)and all(i in X for i in v)
  err=int(not u)+int(not v);F+=err
  if err:failE.add((a,b))
  if (a,b)in G:
   assert err==0;S.add((a,b))
  else:
   assert len(cross)>=2-err
   if not err:
    f=ed(a,u[0]);g=ed(b,v[0]);assert f!=g and f in cross and g in cross
    f,g=sorted((f,g),key=lambda e:(D[e[0]][e[1]],e));S.add(f);partner[f]=g
  Q=X|Y
  for i in Q:co[i]=Q
  stats['merge_events']+=1
 assert part==GA
 beta0=len(GA)-c+1;assert len(T-GA)<=beta0+F and len(GA-T)<=2*beta0+F
 stats['failure_count_controls']+=1
 if not F:
  assert connected and len(S)==c-1 and S<=GA
  assert len(set(parts(n,lo|S)))==1
  R=GA-S;TG=set(mst(D,GA,lo,tie));RT=GA-TG
  assert len(R)==len(RT)==len(GA)-c+1 and set(partner)==S-T and len(set(partner.values()))==len(partner) and set(partner.values())<=R
  for f in partner:assert D[f[0]][f[1]]<=D[partner[f][0]][partner[f][1]]
  for h in sorted(set(D[a][b]for a,b in GA)):
   cnt=lambda X:sum(D[a][b]>=h for a,b in X)
   assert cnt(GA-T)<=2*cnt(R)<=2*cnt(RT);stats['threshold_controls']+=1
 else:
  # Buying failed complete-MST accepted pairs certifies all endpoint rows, but not in general full navigation.
  H=G|failE
  assert all(any(D[u][b]<D[a][b]for u in adj(n,H)[a])and any(D[v][a]<D[a][b]for v in adj(n,H)[b])for a,b in TF)
 stats['runs']+=1;stats['threshold_components']+=c;stats['cross_edges']+=len(GA);stats['failed_MST_rows']+=F;stats['certified_runs']+=int(not F);stats['row_only_or_failure_runs']+=int(not require_approx)
 if tag:
  samples.append(dict(tag=tag,tau=tau,n=n,approx=nearNav(D,G,tau),full=nearNav(D,G,0),components=c,quotient_connected=connected,cross_edges=len(GA),failed_rows=F,T=sorted(T),G=sorted(G),original_components=len(set(parts(n,G)))))
# Rectangle distances satisfy the rules even if the true graph is disconnected after deleting within-cluster edges.
# Squared distances are legitimate dissimilarities (triangle inequality not needed).
P=[(0,0),(2,0),(2,1),(0,1)]
D=[[sum((x-y)**2 for x,y in zip(a,b))for b in P]for a in P]
audit(D,{(0,2),(1,3)},1,tag='two-disconnected-diagonals-approx-quotient-sharp')
# The true complete MST satisfies its two endpoint rows each, but can fail full navigation.
# Integer symmetric distance ranks of p,q,z,t with eps=0.01: pz<qz<pq<qt<pt<zt, strict dissimilarity.
D=[[0,3,1,5],[3,0,2,4],[1,2,0,6],[5,4,6,0]]
audit(D,{(0,2),(1,2),(1,3)},0,require_approx=False,tag='MST-rows-not-full-nav')
# Same phenomenon on actual Euclidean points (integer-scaled four-point residual example).
P=[(0,0),(600,0),(200,12),(450,-6000)]
D2=[[sum((x-y)**2 for x,y in zip(a,b))for b in P]for a in P]
audit(D2,{(0,2),(1,2),(1,3)},0,require_approx=False,tag='Euclidean-MST-rows-not-full-nav')
# Connected failing graph.
audit(D,{(0,1),(0,3),(2,3)},0,require_approx=False,tag='failed-row-count')
rng=Random(59644)
for k in range(180):
 n=rng.randrange(5,16);D=[[0]*n for _ in range(n)]
 if k%3==0:
  P=[]
  while len(P)<n:
   x=tuple(rng.randrange(-7,8)for _ in range(2))
   if x not in P:P.append(x)
  for i,j in combinations(range(n),2):D[i][j]=D[j][i]=sum(abs(x-y)for x,y in zip(P[i],P[j]))
 elif k%3==1:
  for i,j in combinations(range(n),2):D[i][j]=D[j][i]=rng.randrange(1,40)
  for v in range(n):
   for i in range(n):
    for j in range(n):D[i][j]=min(D[i][j],D[i][v]+D[v][j])
 else:
  # Arbitrary symmetric positive nonmetric dissimilarities.
  for i,j in combinations(range(n),2):D[i][j]=D[j][i]=rng.randrange(1,40)
 tau=rng.choice([0,1,2,3,5,8,12])
 G=set(combinations(range(n),2));order=list(G);rng.shuffle(order)
 for e in order:
  G.remove(e)
  if not nearNav(D,G,tau):G.add(e)
 for tie in range(3):audit(D,G,tau,tie=100*k+tie)
 # Perturb the graph by dropping some edges; count failure slack even when full nav is false.
 H=set(G);E=list(H);rng.shuffle(E)
 for e in E[:len(E)//4]:H.remove(e)
 audit(D,H,tau,tie=k,require_approx=False)
print(json.dumps(dict(stats=stats,samples=samples),indent=2,sort_keys=True))
