# Same fixed mixed N45 raw matrix. Exact finite-field bivariate matching Pfaffian.
import json,sys,itertools,random
from collections import Counter,defaultdict
import numpy as np
src=sys.argv[1] if len(sys.argv)>1 else 'graph_AB_packing_requests_fixed_20261228_result.json'
out=sys.argv[2] if len(sys.argv)>2 else 'graph_AB_raw_quotient_capped_pfaffian_fixed_20261228_result.json'
stock=json.load(open(src))['controls'][0];R=stock['row_masks'];N=len(R);cap=N//3
p=1000003; rng=random.Random(20261228)
def par(x):return x.bit_count()&1
B={}
for v in R:
 while v:
  k=v.bit_length()-1
  if k in B:v^=B[k]
  else:B[k]=v;break
K=[]
for f in range(N):
 if f in B:continue
 v=1<<f
 for k,a in sorted(B.items()):
  if par(v&a):v^=1<<k
 assert all(not par(v&r) for r in R);K.append(v)
norm=[sum((v>>a&1)<<i for i,v in enumerate(K)) for a in range(N)]
S=set(norm);a=min(S);E={a^s for s in S if {z^(a^s) for z in S}==S}
lab=[min(a^e for e in E) for a in norm];labels=sorted(set(lab));freq=Counter(lab)
scopes=[tuple(sorted(lab[i] for i in range(N) if r>>i&1)) for r in R]
planes=Counter();repeat=Counter();zeros=0
for s in scopes:
 if s==(0,0,0):zeros+=1
 elif len(set(s))==3 and s[0]:planes[s]+=1
 else:
  assert s[0]==0 and s[1]==s[2]!=0;repeat[s[1]]+=1
inc=defaultdict(list)
for P in planes:
 for a in P:inc[a].append(P)
active=[];priv=defaultdict(list)
for P,r in planes.items():
 leaf=[a for a in P if len(inc[a])==1]
 if not leaf:active.append(P)
 else:
  assert len(leaf)==2 and not any(a in repeat for a in leaf)
  e=next(a for a in P if a not in leaf);priv[e].append((leaf,r))
edges=[]
for a,P in inc.items():
 if len(P)==1:continue
 H=[v for v in P if v in active];assert len(H)==2
 edges.append((a,active.index(H[0]),active.index(H[1])))
# Exact local weight options, all min D and physical witnesses
T={}
for a,u,v in edges:
 for z in (0,1):
  opt={freq[a]*z:(0,())}
  for (b,c),r in priv[a]:
   nxt={}
   for w,(d,x) in opt.items():
    for i,j in itertools.product((0,1),repeat=2):
     W=w+freq[b]*i+freq[c]*j;D=d+r*int((z+i+j)%2==0);val=(D,x+((b,i),(c,j)))
     if val<nxt.get(W,(10**6,())):nxt[W]=val
   opt=nxt
  T[a,z]=opt
# exhaustive actual class words for independent minimum D at each W under each zero bit
idx={a:i for i,a in enumerate(labels)}
sc=[tuple(idx[a] for a in r) for r in scopes];mm=[freq[a] for a in labels]
truth={z:{} for z in (0,1)}
for mask in range(1<<len(labels)):
 z=mask>>idx[0]&1;W=sum(v for i,v in enumerate(mm) if mask>>i&1)
 D=sum(sum(mask>>i&1 for i in r)%2==0 for r in sc)
 if D<truth[z].get(W,(10**6,0))[0]:truth[z][W]=(D,mask)
# Bivariate grid (actual final integer W,D in [0,N]); small prime exact integer operations.
points=np.arange(1,N+2,dtype=np.int64)
V=np.array([[pow(int(x),j,p) for j in range(N+1)] for x in points],dtype=np.int64)
Z=np.concatenate([V.copy(),np.eye(N+1,dtype=np.int64)],axis=1)
for j in range(N+1):
 k=next(i for i in range(j,N+1) if Z[i,j])
 Z[[j,k]]=Z[[k,j]];Z[j]=Z[j]*pow(int(Z[j,j]),p-2,p)%p
 for i in range(N+1):
  if i!=j:Z[i]=(Z[i]-Z[i,j]*Z[j])%p
Vin=Z[:,N+1:];assert np.array_equal(Vin@V%p,np.eye(N+1,dtype=np.int64))
gx=np.repeat(points,N+1);gy=np.tile(points,N+1);ng=len(gx)
powx={};powy={}
def powers(vals,n,C):
 if n not in C:C[n]=np.array([pow(int(v),n%(p-1),p) for v in vals],dtype=np.int64)
 return C[n]
def mon(w,d):return powers(gx,w,powx)*powers(gy,d,powy)%p
# Batch exact Pfaffian elimination (odd characteristic, signs preserved).
def pf_batch(M):
 A=M.copy();n=A.shape[1];res=np.ones(len(A),dtype=np.int64)
 while n:
  valid=np.any(A[:,0,1:]!=0,axis=1);ip=np.argmax(A[:,0,1:]!=0,axis=1)+1
  for k in set(map(int,ip)):
   if k==1:continue
   I=np.flatnonzero(ip==k)
   a=A[I,1,:].copy();A[I,1,:]=A[I,k,:];A[I,k,:]=a
   a=A[I,:,1].copy();A[I,:,1]=A[I,:,k];A[I,:,k]=a
   res[I]=(-res[I])%p
  v=A[:,0,1].copy();v[~valid]=1;res=res*v%p;res[~valid]=0
  if n==2:break
  iv=np.array([pow(int(a),p-2,p) for a in v],dtype=np.int64)
  a=A[:,0,2:];b=A[:,1,2:]
  correction=(a[:,:,None]*b[:,None,:]-b[:,:,None]*a[:,None,:])%p
  A=(A[:,2:,2:]-correction*iv[:,None,None]%p)%p;n-=2
 return res
results=[]
for z0 in (0,1):
 ed=[];meta=[];nv=4*len(active)+2*len(edges)
 def add(a,b,w,d,m=None):
  if a>b:a,b=b,a
  ed.append((a,b,w,d));meta.append(m)
 for i,P in enumerate(active):
  for a,b in itertools.combinations(range(4),2):add(4*i+a,4*i+b,0,0)
 for i,j in itertools.combinations(range(len(active)),2):add(4*i+3,4*j+3,0,-planes[active[i]]-planes[active[j]])
 for k,(a,i,j) in enumerate(edges):
  u=4*len(active)+2*k;v=u+1
  l=4*i+active[i].index(a);r=4*j+active[j].index(a)
  for w,(d,x) in T[a,0].items():add(u,v,w,d,(a,0,x))
  for w,(d,x) in T[a,1].items():add(l,u,w,d,(a,1,x))
  add(v,r,0,0)
 q=nv//2;C=2*N;D0=sum(planes[P] for P in active)+(1-z0)*(zeros+sum(repeat.values()));W0=z0*freq[0]
 Mat=np.zeros((ng,nv,nv),dtype=np.int64);random_labels=[]
 for j,(a,b,w,d) in enumerate(ed):
  alpha=rng.randrange(1,p);random_labels.append(alpha)
  val=alpha*mon(w,d+C)%p
  Mat[:,a,b]=(Mat[:,a,b]+val)%p;Mat[:,b,a]=(-Mat[:,a,b])%p
 f=pf_batch(Mat)*mon(W0,D0-q*C)%p
 coeff=Vin@f.reshape(N+1,N+1)%p@Vin.T%p
 actual={}
 for w in range(N+1):
  ds=[d for d in range(N+1) if coeff[w,d]]
  if ds:actual[w]=min(ds)
 assert actual=={w:d for w,(d,_) in truth[z0].items()}
 best=min((d,w) for w,d in actual.items() if w<=cap)
 # Same random labels, exact residual coefficient self-reduction at target actual W,D.
 td,tw=best;alive=set(range(nv));fixed=[];sw=sd=0;tries=0
 def residual_coefficient(A,W,D):
  vs=sorted(A)
  val=pf_batch(Mat[:,vs][:,:,vs]) if len(vs) else np.ones(ng,dtype=np.int64)
  val=val*mon(W0+W,D0-q*C+D)%p
  return int((Vin[tw]@val.reshape(N+1,N+1)%p@Vin[td])%p)
 while alive:
  # choose minimum incidence count among required vertices in residual graph
  v=min(alive,key=lambda v:sum(v in (a,b) and a in alive and b in alive for a,b,w,d in ed))
  found=False
  for j,(a,b,w,d) in enumerate(ed):
   if v not in (a,b) or a not in alive or b not in alive:continue
   A=alive-{a,b};tries+=1
   if residual_coefficient(A,sw+w,sd+d+C):
    fixed.append(j);alive=A;sw+=w;sd+=d+C;found=True;break
  assert found
 assert W0+sw==tw and D0-q*C+sd==td
 bits={0:z0}
 for j in fixed:
  if meta[j] is None:continue
  a,z,x=meta[j];assert a not in bits
  bits[a]=z
  for v,b in x:assert v not in bits;bits[v]=b
 assert set(bits)==set(labels)
 word=sum(bits[a]<<i for i,a in enumerate(lab));counts=[(word&r).bit_count() for r in R]
 assert word.bit_count()==tw and sum(c%2==0 for c in counts)==td and tw<=cap
 results.append(dict(zero=z0,matching_vertices=nv,matching_edges=len(ed),grid=ng,min_D_by_W=actual,optimal_legal_W=tw,optimal_legal_D=td,physical_word=word,self_reduction_tests=tries,coefficient_nonzero_count=int(np.count_nonzero(coeff)),actual_rows_verified=N))
res=dict(N=N,prime=p,seed=20261228,rank=len(B),d=len(K),support=len(S),E_size=len(E),all_class_words=1<<len(labels),branch_results=results,opt=min(x['optimal_legal_D'] for x in results))
with open(out,'w') as f:json.dump(res,f,sort_keys=True,separators=(',',':'))
print(res)
