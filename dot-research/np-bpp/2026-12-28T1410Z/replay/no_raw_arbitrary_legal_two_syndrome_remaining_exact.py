# Search actual arbitrary legal words with D=2; no alias restrictions on particular solution.
# For each feasible physical syndrome e_i+e_j, optimize W exactly over its full affine fiber.
import json,sys,hashlib,collections,math,itertools,random,time
import numpy as np
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
left=json.load(open(sys.argv[2]));assert left['raw_sha256']==hashlib.sha256(raw).hexdigest() and left['zero_signature_rows']==0
# Actual high-pivot Gaussian row witnesses: homogeneous normals and exact particular responses.
P={}
for j,row in enumerate(R):
 v=sum(1<<i for i in row);p=1<<j
 while v:
  z=v.bit_length()-1
  if z in P:u,q=P[z];v^=u;p^=q
  else:P[z]=(v,p);break
A=[];U=[];d=0
for i in range(N):
 if i not in P:A.append(1<<d);U.append(0);d+=1;continue
 v,p=P[i];v^=1<<i;q=0
 while v:
  bit=v&-v;j=bit.bit_length()-1;q^=A[j];p^=U[j];v^=bit
 A.append(q);U.append(p)
assert d==448 and len(P)==N-d and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
S=sorted(set(A)-{0});idx={v:i for i,v in enumerate(S)};s=len(S);assert s==816
ps=sorted({tuple(sorted(idx[A[i]] for i in r)) for r in R if all(A[i] for i in r)})
rankb={}
for p in ps:
 v=sum(1<<i for i in p)
 while v:
  j=v.bit_length()-1
  if j in rankb:v^=rankb[j]
  else:rankb[j]=v;break
assert len(ps)==len(rankb)==s-d
# Precompute deterministic min-neighbor factor elimination structure.
sc=set(ps)|{(i,) for i in range(s)};rem=set(range(s));order=[];width=0
while rem:
 inc=collections.defaultdict(list)
 for p in sc:
  for v in p:inc[v].append(p)
 v=min(rem,key=lambda v:(len(set(j for p in inc[v] for j in p)-{v}),len(inc[v]),v));touch=sorted(inc[v]);nb=tuple(sorted(set(j for p in touch for j in p)-{v}));width=max(width,len(nb));assert width<=8
 pos={j:k for k,j in enumerate(nb)}
 inds=[[[sum((z if j==v else x>>pos[j]&1)<<k for k,j in enumerate(p)) for x in range(1<<len(nb))] for p in touch] for z in (0,1)]
 for p in touch:sc.remove(p)
 merge=nb in sc
 if nb:sc.add(nb)
 order.append((v,touch,nb,inds,merge));rem.remove(v)
# Choose physical row pairs from true left-kernel signature classes, no target knowledge.
groups=[v for k,v in left['groups'] if int(k,16)!=0 and len(v)>=2]
rng=random.Random(20261228);seen=set();trials=[]
for g in groups:
 v=tuple(sorted(rng.sample(g,2)));seen.add(v);trials.append(v)
rng.shuffle(trials)
# First batch uses distinct signature classes.
trials=[tuple(v[:2]) for v in json.load(open(sys.argv[4]))['pairs_requiring_exact_DP']]
m=len(trials);Synd=[(1<<i)|(1<<j) for i,j in trials]
assert m==1
print('full chart',d,'normals',s,'width',width,'syndrome pairs',m,flush=True)
# Full particular physical vector h0 per syndrome, read row proof parity; use compact bytes.
H=np.empty((m,N),dtype=np.uint8)
for i,p in enumerate(U):H[:,i]=[(p&v).bit_count()%2 for v in Synd]
# Verify EVERY actual affine fiber and syndrome directly.
expected=np.zeros((m,N),np.uint8)
for k,(i,j) in enumerate(trials):expected[k,i]=1;expected[k,j]=1
rarr=np.array(R,dtype=np.int64)
assert np.array_equal(H[:,rarr].sum(axis=2)%2,expected)
# x=1+h0+A_i·phase. Group actual costs without imposing aliases on h0.
const=np.zeros(m,np.int64);un=np.zeros((s,m,2),np.int64)
for i,v in enumerate(A):
 b=1-H[:,i]
 if v:un[idx[v],:,0]+=b;un[idx[v],:,1]+=1-b
 else:const+=b
INF=10*N;fs={p:np.broadcast_to(np.array([0 if x.bit_count()%2==0 else INF for x in range(8)]),(m,8)).copy() for p in ps};fs.update({(i,):un[i] for i in range(s)})
hist=[]
for v,touch,nb,inds,merge in order:
 ff=[fs.pop(p) for p in touch];cost=[]
 for z in (0,1):
  q=np.zeros((m,1<<len(nb)),np.int64)
  for a,indices in zip(ff,inds[z]):q+=a[:,indices]
  cost.append(q)
 t=np.minimum(*cost);hist.append((v,nb,cost[1]<cost[0]))
 if nb:fs[nb]=t+fs[nb] if merge else t
 else:const+=t[:,0]
assert not fs
best=int(np.argmin(const));W=int(const[best]);y={}
for v,nb,choice in reversed(hist):y[v]=int(choice[best,sum(y[j]<<i for i,j in enumerate(nb))])
x=[int(1^H[best,i]^(y[idx[u]] if u else 0)) for i,u in enumerate(A)]
bad=[j for j,r in enumerate(R) if sum(x[i] for i in r)%2==0];assert sum(x)==W and bad==list(trials[best])
out={'scope':'arbitrary physical words, exact min W in each sampled actual D2 syndrome fiber. D1 infeasible by left kernel zero signatures. If actual legal D2 witness, exact global legal minimum D2 given independent full odd minW>N/3. Otherwise search inconclusive. No general gap theorem.','raw_sha256':hashlib.sha256(raw).hexdigest(),'rank':d,'normals':s,'width':width,'tested_pairs':trials,'fiber_min_W':[int(v) for v in const],'best_pair':trials[best],'W':W,'D':len(bad),'legal':W<=N//3,'exact_full_physical_min_D':2 if W<=N//3 else None,'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'word':x}
open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k not in ('tested_pairs','fiber_min_W','word')},flush=True)
