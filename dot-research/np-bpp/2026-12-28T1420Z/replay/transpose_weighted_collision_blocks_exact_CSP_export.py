# Actual raw transpose ONLY, fixed previously measured density threshold96 and greedy complement.
# Exact complete affine phase chart -> nonlinear local exact-one factor tables.
import json,sys,collections,hashlib,itertools,math,time
import numpy as np
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
B={}
for r in R:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in B:v^=B[j]
  else:B[j]=v;break
A=[];d=0
for i in range(N):
 if i not in B:A.append(1<<d);d+=1;continue
 v=B[i]^(1<<i);q=0
 while v:
  bit=v&-v;q^=A[bit.bit_length()-1];v^=bit
 A.append(q)
assert d==448 and d+len(B)==N and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
mu=collections.Counter(A);mu.pop(0,None);S=sorted(mu);P=collections.Counter()
for i,a in enumerate(S):
 for b in S[i+1:]:P[a^b]+=min(mu[a],mu[b])
H=sorted(h for h,n in P.items() if n>=96);assert len(H)==528
b={};basis=[];parent=[]
def find(i):
 while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
 return i
def red(v):
 q=0
 while v:
  j=v.bit_length()-1
  if j in b:u,m=b[j];v^=u;q^=m
  else:break
 return v,q
def add(v,merge):
 w,m=red(v)
 if w:
  j=len(basis);basis.append(v);parent.append(j);b[w.bit_length()-1]=(w,m^(1<<j));return True
 if merge:
  ids=[]
  while m:
   bit=m&-m;ids.append(bit.bit_length()-1);m^=bit
  if ids:
   r=find(ids[0])
   for j in ids[1:]:parent[find(j)]=r
 return False
for v in H:add(v,True)
assert len(basis)==304
for v in sorted(S,key=lambda v:(-mu[v],v)):add(v,False)
assert len(basis)==d
C=collections.defaultdict(list)
for i in range(d):C[find(i)].append(i)
blocks=[C[x] for x in sorted(C)];assert len(blocks)==272
coord={j:(i,z) for i,bs in enumerate(blocks) for z,j in enumerate(bs)}
mask={0:{}};coords={0:0}
for v in S:
 w,m=red(v);assert not w;coords[v]=m;z={}
 while m:
  q=m&-m;m^=q;i,j=coord[q.bit_length()-1];z[i]=z.get(i,0)|(1<<j)
 mask[v]=z
domains={i:np.arange(1<<len(bs),dtype=np.int64) for i,bs in enumerate(blocks)}
def parity_vector(i,k):
 return np.array([(v&k).bit_count()%2 for v in domains[i]],dtype=np.bool_)
cache={}
def eval_norm(v,scope):
 out=False
 for i,k in mask[v].items():
  val=cache.get((i,k))
  if val is None:val=parity_vector(i,k);cache[i,k]=val
  shape=[1]*len(scope);shape[scope.index(i)]=len(val);out=np.logical_xor(out,val.reshape(shape))
 return out
# Actual row types; exact good table iff at least one evaluated bit y=1 in odd reference x=1 xor y.
f={}
for row in {tuple(sorted(A[i] for i in r)) for r in R}:
 sc=tuple(sorted(set(i for v in row for i in mask[v])));assert len(sc)<=3
 good=np.logical_or.reduce([np.broadcast_to(eval_norm(v,sc),tuple(len(domains[i]) for i in sc)) for v in row]) if sc else np.array(False)
 if sc in f:f[sc]&=good
 else:f[sc]=good.copy()
stats={'initial_factor_count':len(f),'initial_domain_hist':dict(collections.Counter(map(len,domains.values()))),'rows':N,'blocks':len(blocks)}
print(stats,flush=True)
def save(status,extra={}):
 result={'scope':'raw transpose fixed measured high-collision blocks and exact finite local table propagation/Boolean variable elimination; exact YES/NO only if completed, width cap otherwise UNKNOWN','raw_sha256':hashlib.sha256(raw).hexdigest(),'stats':stats,'status':status,**extra}
 open(sys.argv[2],'w').write(json.dumps(result,indent=2)+'\n');print({k:v for k,v in result.items() if k!='word'},flush=True)
def gac():
 updates=0;sweeps=0
 while True:
  sweeps+=1;changed=False
  for sc in list(f):
   table=f[sc]
   if not table.any():return False,updates,sweeps
   for k,i in enumerate(sc):
    axes=tuple(j for j in range(len(sc)) if j!=k);keep=table.any(axis=axes) if axes else table
    if not keep.any():return False,updates,sweeps
    if keep.all():continue
    # Shrink domain and ALL factors containing block i.
    inds=np.flatnonzero(keep);domains[i]=domains[i][inds]
    for t in list(f):
     if i in t:f[t]=np.take(f[t],inds,axis=t.index(i))
    table=f[sc];changed=True;updates+=1
  if not changed:return True,updates,sweeps
ok,u,sw=gac();stats.update(gac_updates=u,gac_sweeps=sw,post_gac_domain_hist=dict(collections.Counter(map(len,domains.values()))))
print('GAC',ok,stats,flush=True)
if ok:
 export={'scope':'raw-derived verified weighted collision block phase charts, exact local tables after GAC; no raw IDs or prior target word','block_ranks':[len(b) for b in blocks],'domains':[[int(x) for x in domains[i]] for i in range(len(blocks))],'factors':[{'scope':list(sc),'shape':list(t.shape),'allowed_bits':''.join('1' if x else '0' for x in t.flat)} for sc,t in sorted(f.items())]}
 open(sys.argv[3],'w').write(json.dumps(export,separators=(',',':'))+'\n')

if not ok:save('infeasible_GAC');sys.exit(0)
# Fixed-domain and exact pairwise decomposition.
fixed={i:int(v[0]) for i,v in domains.items() if len(v)==1}
g={};removed=0;split=0
def addf(sc,t):
 if not t.any():return False
 if t.all():return True
 if sc in g:g[sc]&=t
 else:g[sc]=t.copy()
 return g[sc].any()
for sc,t in f.items():
 k=tuple(0 if i in fixed else slice(None) for i in sc);t=t[k];ns=tuple(i for i in sc if i not in fixed)
 if t.all():removed+=1;continue
 if not t.any():save('infeasible_fixed');sys.exit(0)
 if len(ns)==3:
  p01=t.any(axis=2);p02=t.any(axis=1);p12=t.any(axis=0)
  if np.array_equal(t,p01[:,:,None]&p02[:,None,:]&p12[None,:,:]):
   split+=1
   for ss,a in [(ns[:2],p01),((ns[0],ns[2]),p02),(ns[1:],p12)]:
    if not addf(ss,a):save('infeasible_pair_filter');sys.exit(0)
   continue
 if not addf(ns,t):save('infeasible_merge');sys.exit(0)
f=g;stats.update(fixed_blocks=len(fixed),trivial_removed=removed,exact_ternary_pair_splits=split,active_factor_scope_hist=dict(collections.Counter(map(len,f))))
rem=set(domains)-set(fixed);history=[];max_table=0;steps=0
while rem:
 inc=collections.defaultdict(list)
 for sc in f:
  for i in sc:inc[i].append(sc)
 def score(i):
  nb=set(j for sc in inc[i] for j in sc)-{i};return (math.prod(len(domains[j]) for j in nb),len(nb),len(inc[i]),i)
 v=min(rem,key=score);touch=inc[v];nb=tuple(sorted(set(j for sc in touch for j in sc)-{v}));size=math.prod(len(domains[j]) for j in (v,)+nb)
 if size>2**20:stats.update(elimination_steps=steps,max_table=max_table,blocked_table_size=size,blocked_neighbor_count=len(nb));save('width_cap_UNKNOWN');sys.exit(0)
 max_table=max(max_table,size)
 # sorted global scope plus target eliminate axis
 bag=tuple(sorted((v,)+nb));shape=tuple(len(domains[i]) for i in bag);join=np.ones(shape,dtype=np.bool_)
 for sc in touch:
  # sc and bag sorted, arrays already same order.
  sh=tuple(len(domains[i]) if i in sc else 1 for i in bag);join&=f[sc].reshape(sh)
 axis=bag.index(v);allowed=join.any(axis=axis)
 if not allowed.any():stats.update(elimination_steps=steps,max_table=max_table);save('infeasible_exact_elimination');sys.exit(0)
 choice=join.argmax(axis=axis);history.append((v,nb,choice))
 for sc in touch:del f[sc]
 if nb and not allowed.all():
  if nb in f:f[nb]&=allowed
  else:f[nb]=allowed
 rem.remove(v);steps+=1
stats.update(elimination_steps=steps,max_table=max_table)
y={i:0 for i in fixed}
for v,nb,c in reversed(history):y[v]=int(c[tuple(y[j] for j in nb)])
vals={**fixed,**{i:int(domains[i][y[i]]) for i in y if i not in fixed}}
x=[]
for v in A:
 z=0
 for i,k in mask[v].items():z^=(vals[i]&k).bit_count()%2
 x.append(1^z)
assert sum(x)==N//3 and all(sum(x[i] for i in r)==1 for r in R)
save('exact_YES',{'W':sum(x),'D':0,'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'word':x})
