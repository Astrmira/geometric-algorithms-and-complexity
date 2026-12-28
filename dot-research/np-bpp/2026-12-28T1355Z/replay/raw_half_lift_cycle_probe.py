import json,hashlib,sys,collections
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.array(json.loads(raw)['rows']);N=len(R);mp=json.load(open(sys.argv[2]));vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']);Q=np.asarray(mp['quotient_rows']);d=len(Q);assert np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1));assert np.all(np.bincount(vt)==24) and np.all(np.bincount(rt)==24)
AQ=csr_matrix((np.ones(3*d),(np.repeat(np.arange(d),3),Q.ravel())),shape=(d,d));b=np.ones(d);results=[]
def scan(x):
 # x integer doubled actual feasible point
 assert np.all(x[R].sum(axis=1)==2) and np.all((0<=x)&(x<=2));F=np.flatnonzero(x==1);adj=collections.defaultdict(list)
 for j,row in enumerate(R):
  hs=[int(u) for u in row if x[u]==1]
  if hs:
   assert len(hs)==2;u,v=hs;z=next(int(w) for w in row if w not in hs);assert x[z]==0;adj[u].append((v,j,z));adj[v].append((u,j,z))
 assert all(len(adj[v])==3 for v in F)
 color={};parent={};pe={};components=[];cycles=[];rounded=x.copy()
 for u in F:
  u=int(u)
  if u in color:continue
  color[u]=0;parent[u]=-1;q=[u];bad=None
  for v in q:
   for w,j,z in adj[v]:
    if w not in color:color[w]=1-color[v];parent[w]=v;pe[w]=(j,z);q.append(w)
    elif color[w]==color[v] and bad is None:bad=(v,w,j,z)
  components.append((len(q),bad is None))
  if bad is None:
   for v in q:rounded[v]=2*color[v]
   continue
  v,w,j,z=bad;anc={v:0};pathv=[];t=v
  while parent[t]!=-1:pathv.append(pe[t]);t=parent[t];anc[t]=len(pathv)
  pathw=[];t=w
  while t not in anc:pathw.append(pe[t]);t=parent[t]
  ev=pathv[:anc[t]]+pathw+[(j,z)];assert len(ev)%2==1 and len({r for r,z in ev})==len(ev) and all(x[z]==0 for r,z in ev)
  # Every cycle vertex appears twice among selected half endpoints.
  vc=collections.Counter(int(a) for r,z in ev for a in R[r] if x[a]==1);assert all(c==2 for c in vc.values()) and len(vc)==len(ev)
  cycles.append({'row_ids':[int(r) for r,z in ev],'third':[int(z) for r,z in ev]})
 assert np.all(rounded[R].sum(axis=1)==2) and rounded.sum()==2*N//3
 return components,cycles,rounded
for seed in [103,211,307,401,503,601,701,809,907,1009,1103,1201,1301,1409,1511,1601]:
 c=np.random.default_rng(seed).standard_normal(N);cq=np.bincount(vt,weights=c,minlength=d);ans=linprog(-cq,A_eq=AQ,b_eq=b,bounds=(0,1),method='highs',options={'time_limit':15.0});assert ans.success
 xq=np.rint(2*ans.x).astype(int);assert np.max(np.abs(ans.x-xq/2))<1e-8 and np.all(xq[Q].sum(axis=1)==2);x=xq[vt];comp,cycles,y=scan(x)
 out={'seed':seed,'raw_fractional':int(np.count_nonzero(x==1)),'raw_components':len(comp),'bipartite_components':sum(t for _,t in comp),'bipartite_fractional_materials':sum(s for s,t in comp if t),'raw_odd_cycle_count':len(cycles),'odd_cycle_lengths':[len(z['row_ids']) for z in cycles],'E_before':int(np.count_nonzero(x==1))//4,'E_after':int(np.count_nonzero(y==1))//4,'cycles':cycles};results.append(out);print(json.dumps({k:v for k,v in out.items() if k!='cycles'}),flush=True)
open(sys.argv[3],'w').write(json.dumps({'scope':'actual raw half graph of verified prior repeat support points, BFS odd cycle cuts and exact bipartite component rounding without quotient constraint; no fixedgap claim','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':results},indent=2)+'\n')
