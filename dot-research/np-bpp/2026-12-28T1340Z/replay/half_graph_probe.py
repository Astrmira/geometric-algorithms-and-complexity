import json,hashlib,sys,time,collections,itertools
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.array(json.loads(raw)['rows']);N=len(R);mp=json.load(open(sys.argv[2]));vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']);Q=np.asarray(mp['quotient_rows']);d=len(Q);assert np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1)); assert np.all(np.bincount(vt)==24) and np.all(np.bincount(rt)==24)
A=csr_matrix((np.ones(3*d),(np.repeat(np.arange(d),3),Q.ravel())),shape=(d,d));b=np.ones(d);rec=[]
for seed in [103,211,307,401,503,601,701,809,907,1009,1103,1201,1301,1409,1511,1601]:
 c=np.random.default_rng(seed).standard_normal(N);cq=np.bincount(vt,weights=c,minlength=d);ans=linprog(-cq,A_eq=A,b_eq=b,bounds=(0,1),method='highs',options={'time_limit':15.0});assert ans.success
 x=np.rint(ans.x*2).astype(int);assert np.max(np.abs(ans.x-x/2))<1e-8 and np.all(x[Q].sum(axis=1)==2)
 half=np.flatnonzero(x==1);n=len(half);assert n%2==0;ix={v:i for i,v in enumerate(half)};edges=[]
 for r in Q:
  h=[ix[v] for v in r if x[v]==1];assert len(h) in (0,2)
  if h:edges.append(h)
 adj=[collections.Counter() for _ in range(n)]
 for i,j in edges:assert i!=j;adj[i][j]+=1;adj[j][i]+=1
 assert all(sum(a.values())==3 for a in adj)
 components=[];seen={};
 for v in range(n):
  if v in seen:continue
  seen[v]=0;q=[v];bad=0
  for u in q:
   for w in adj[u]:
    if w not in seen:seen[w]=1-seen[u];q.append(w)
    elif seen[w]==seen[u]:bad+=1
  components.append((len(q),bad==0))
 # Fixed deterministic multistart balanced swaps, objective actual number of crossing edges.
 best=None; bestn=-1;bestit=0
 for st in range(8):
  rng=np.random.default_rng(100000+100*seed+st);y=np.zeros(n,dtype=np.int8);y[rng.permutation(n)[:n//2]]=1
  E=np.array(edges,dtype=int);cut=int(np.count_nonzero(y[E[:,0]]!=y[E[:,1]]));moves=0
  # Each swap changes cut by gain(u)+gain(v)+2* multiplicity of their shared edge.
  while moves<3000:
   gain=np.array([sum(w*(1 if y[u]==y[v] else -1) for v,w in adj[u].items()) for u in range(n)])
   Z=np.flatnonzero(y==0);O=np.flatnonzero(y==1);G=gain[Z,None]+gain[O][None,:];zix={u:i for i,u in enumerate(Z)};oix={v:i for i,v in enumerate(O)}
   for u in Z:
    for v,w in adj[u].items():
     if y[v]==1:G[zix[u],oix[v]]+=2*w
   a,bj=np.unravel_index(np.argmax(G),G.shape);g=int(G[a,bj]);
   if g<=0:break
   y[Z[a]]=1;y[O[bj]]=0;cut+=g;moves+=1
   assert cut==int(np.count_nonzero(y[E[:,0]]!=y[E[:,1]]))
  if cut>bestn:best,bestn,bestit=y.copy(),cut,moves
 full=(x//2).astype(int);full[half]=best;assert full.sum()==d//3
 sums=full[vt[R]].sum(axis=1);D=int(np.count_nonzero(sums!=1));parity=int(np.count_nonzero(sums%2==0));assert D==24*(len(edges)-bestn) and D==parity
 out={'seed':seed,'fractional_types':n,'E':6*n,'components':len(components),'largest':max(s for s,_ in components),'bipartite_components':sum(b for _,b in components),'bipartite_types':sum(s for s,b in components if b),'quotient_edges':len(edges),'best_cut':bestn,'swap_moves':bestit,'raw_D':D,'D_per_N':D/N,'raw_weight':int(full[vt].sum())};assert out['raw_weight']==N//3;rec.append(out);print(json.dumps(out),flush=True);open(sys.argv[3],'w').write(json.dumps({'raw_sha256':hashlib.sha256(raw).hexdigest(),'scope':'archived repeat quotient actual LP half-integral vertex cleanup via eight predetermined balanced cut local searches per fixed seed; no source/target; not global optimum','records':rec},indent=2)+'\n')
