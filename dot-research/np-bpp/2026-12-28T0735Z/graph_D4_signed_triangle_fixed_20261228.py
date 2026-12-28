import itertools,json,collections
import sympy as sp
V=list(range(4)); pairs=list(itertools.combinations(V,2))
labels=[(u,v,a,b) for u,v in pairs for a,b in itertools.product((-1,1),repeat=2)]
ids={x:i for i,x in enumerate(labels)}
N=len(labels);assert N==24
# Dual face vertices named by omitted original vertex. Face0 indegree3, faces1,2,3 directed cycle indegree1.
dual={(i,0) for i in (1,2,3)}|{(1,2),(2,3),(3,1)}
assert len(dual)==6
rows=[]; excluded=[]; type_rows={}
for u,v,w in itertools.combinations(V,3):
 f=next(i for i in V if i not in (u,v,w))
 def typ(a,b):
  g=next(i for i in V if i not in (a,b,f))
  return -1 if (g,f) in dual else 1
 tuv,tvw,tuw=typ(u,v),typ(v,w),typ(u,w)
 assert tuv*tvw*tuw==-1
 seed=(1,tuv,tuw); banned={seed,tuple(-x for x in seed)}
 type_rows[str((u,v,w))]={'type':[tuv,tvw,tuw],'excluded_signs':sorted(banned)}
 for a,b,c in itertools.product((-1,1),repeat=3):
  R=[ids[u,v,a,b],ids[v,w,-b,c],ids[u,w,-a,-c]]
  (excluded if (a,b,c) in banned else rows).append(R)
assert len(rows)==24 and len(excluded)==8
assert set(collections.Counter(e for r in rows for e in r).values())=={3}
assert set(collections.Counter(e for r in excluded for e in r).values())=={1}
assert len({tuple(sorted(r)) for r in rows})==24 and all(len(set(r))==3 for r in rows)
A=sp.zeros(N,N);G=sp.zeros(N,4)
for i,(u,v,a,b) in enumerate(labels):G[i,u]=a;G[i,v]=b
for i,R in enumerate(rows):
 for j in R:A[i,j]=1
assert A*G==sp.zeros(N,4)
rankA=A.rank();rankG=G.rank()
adj=[[] for _ in range(2*N)]
for i,R in enumerate(rows):
 for j in R:adj[i].append(N+j);adj[N+j].append(i)
Q=[0];seen={0}
while Q:
 u=Q.pop()
 for v in adj[u]:
  if v not in seen:seen.add(v);Q.append(v)
hist=collections.Counter();best=None
for p in itertools.product((-1,0,1),repeat=4):
 vals=[a*p[u]+b*p[v] for u,v,a,b in labels]
 good=[v%3==2 for v in vals];bad=N-sum(good);hist[bad]+=1
 cls=[[] for _ in range(3)]
 for i,(u,v,a,b) in enumerate(labels):
  if not good[i]:continue
  if vals[i]==2:cls[0].append(i)
  else:
   assert vals[i]==-1
   assert (p[u]==0) != (p[v]==0)
   sig=a if p[u]==0 else b
   cls[1 if sig==1 else 2].append(i)
 for C in cls:
  S=set(C);assert all(sum(j in S for j in R)<=1 for R in rows)
 W=[len(C) for C in cls]; D=[N-3*w for w in W];assert sum(D)==3*bad
 if best is None or bad<best['bad']:best={'bad':bad,'phase':p,'W':W,'D':D}
out={'dual':sorted(dual),'labels':labels,'rows':rows,'excluded':excluded,'face_types':type_rows,'N':N,'rank_A':rankA,'rank_G':rankG,'incidence_connected_vertices':len(seen),'projective_classes':len({min(tuple(G[i,:]),tuple(-G[i,:])) for i in range(N)}),'phase_hist':dict(sorted(hist.items())),'phase_best':best}
print(json.dumps({k:v for k,v in out.items() if k not in ('labels','rows','excluded')},sort_keys=True))
open('/tmp/graph_D4_signed_triangle_fixed_result_20261228.json','w').write(json.dumps(out,sort_keys=True))
