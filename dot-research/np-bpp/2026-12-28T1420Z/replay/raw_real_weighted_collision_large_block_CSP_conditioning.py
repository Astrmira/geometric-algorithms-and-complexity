# Measured automatic block parsing from exact real-normal collision histogram,
# exact CSP on full raw GF2 odd phase chart. Width cap => UNKNOWN.
import json,sys,collections,hashlib,itertools,math,time,struct,heapq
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
assert d+len(B)==N and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
mu=collections.Counter(A);mu.pop(0,None);S=sorted(mu);Q=collections.Counter()
# Input candidate real normal triples from exact linear hash scan. Verify full XOR.
for i,j,k in struct.iter_unpack('<III',open(sys.argv[2],'rb').read()):
 a,b,c=S[i],S[j],S[k]
 if a^b!=c:continue
 Q[a]+=min(mu[b],mu[c]);Q[b]+=min(mu[a],mu[c]);Q[c]+=min(mu[a],mu[b])
t=int(sys.argv[4]);H=sorted(h for h,n in Q.items() if n>=t)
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
  j=len(basis);basis.append(v);parent.append(j);b[w.bit_length()-1]=(w,m^(1<<j));return
 if merge:
  ids=[]
  while m:
   bit=m&-m;ids.append(bit.bit_length()-1);m^=bit
  if ids:
   r=find(ids[0])
   for j in ids[1:]:parent[find(j)]=r
for v in H:add(v,True)
rh=len(basis)
for v in sorted(S,key=lambda v:(-mu[v],v)):add(v,False)
assert len(basis)==d
C=collections.defaultdict(list)
for i in range(d):C[find(i)].append(i)
blocks=[C[x] for x in sorted(C)]
coord={j:(i,z) for i,bs in enumerate(blocks) for z,j in enumerate(bs)}
mask={0:{}}
for v in S:
 w,m=red(v);assert not w;z={}
 while m:
  q=m&-m;m^=q;i,j=coord[q.bit_length()-1];z[i]=z.get(i,0)|(1<<j)
 mask[v]=z
rs=collections.defaultdict(list)
for row in {tuple(sorted(A[i] for i in r)) for r in R}:
 sc=tuple(sorted(set(i for v in row for i in mask[v])));rs[sc].append(row)
stats={'raw_N':N,'rank':d,'high_rank':rh,'threshold':t,'initial_block_rank_hist':dict(collections.Counter(map(len,blocks))),'initial_factor_scope_hist':dict(collections.Counter(map(len,rs)))}
def save(status,extra={}):
 out={'scope':'raw full odd chart; actual collision-derived blocks; exact local tables/GAC/projection/elimination; no target/LP, width cap UNKNOWN; real collision enumeration must be full verified','raw_sha256':hashlib.sha256(raw).hexdigest(),'status':status,'stats':stats,**extra};open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='word'},flush=True)
print('structure',stats,flush=True)
if max(map(len,rs))>3 or max(map(len,blocks))>12:save('structure_cap_UNKNOWN');sys.exit()
domains={i:np.arange(1<<len(bs),dtype=np.int64) for i,bs in enumerate(blocks)};f={};inc={i:set() for i in domains}
def table(sc,rows):
 shape=tuple(len(domains[i]) for i in sc)
 if not sc:return np.array(False)
 good=np.ones(shape,dtype=np.bool_);cache={}
 for rr in rows:
  out=False
  for v in rr:
   x=False
   for i,k in mask[v].items():
    val=cache.get((i,k))
    if val is None:val=np.array([(int(z)&k).bit_count()%2 for z in domains[i]],np.bool_);cache[i,k]=val
    sh=[1]*len(sc);sh[sc.index(i)]=len(val);x=np.logical_xor(x,val.reshape(sh))
   out=np.logical_or(out,x)
  good&=out
 return good
queue=collections.deque();inq=set();updates=0;trivial=0;max_initial=0
def put(sc,a):
 if not a.any():return False
 if a.all():return True
 if sc in f:f[sc]&=a
 else:
  f[sc]=a.copy()
  for i in sc:inc[i].add(sc)
 if sc not in inq:inq.add(sc);queue.append(sc)
 return f[sc].any()
def gac():
 global updates,trivial
 while queue:
  sc=queue.popleft();inq.discard(sc)
  if sc not in f:continue
  for k,i in enumerate(sc):
   a=f[sc]
   if not a.any():return False
   axes=tuple(j for j in range(len(sc)) if j!=k);keep=a.any(axis=axes) if axes else a
   if not keep.any():return False
   if keep.all():continue
   idx=np.flatnonzero(keep);domains[i]=domains[i][idx];updates+=1
   for t in list(inc[i]):
    f[t]=np.take(f[t],idx,axis=t.index(i))
    if not f[t].any():return False
    if f[t].all():
     del f[t];trivial+=1
     for j in t:inc[j].remove(t)
    elif t not in inq:inq.add(t);queue.append(t)
   if sc not in f:break
 return True
# Build smallest scopes first, propagate immediately, then larger tables after shrinking.
for sc in sorted(rs,key=lambda sc:(len(sc),math.prod(len(domains[i]) for i in sc),sc)):
 size=math.prod(len(domains[i]) for i in sc);max_initial=max(max_initial,size)
 if size>2**20:stats.update(blocked_initial_table=size,gac_updates=updates);save('initial_table_cap_UNKNOWN');sys.exit()
 if not put(sc,table(sc,rs[sc])) or not gac():stats.update(gac_updates=updates);save('infeasible_GAC');sys.exit()
stats.update(gac_updates=updates,post_gac_domain_hist=dict(collections.Counter(map(len,domains.values()))),max_initial_table=max_initial,trivial_removed=trivial)
print('after GAC',stats,flush=True)
fixed={i:int(z[0]) for i,z in domains.items() if len(z)==1};g={};split=0
def putg(sc,a):
 if a.all():return True
 if not a.any():return False
 if sc in g:g[sc]&=a
 else:g[sc]=a.copy()
 return bool(g[sc].any())
for sc,t in f.items():
 ns=tuple(i for i in sc if i not in fixed);v=t[tuple(0 if i in fixed else slice(None) for i in sc)]
 if len(ns)==3:
  a=v.any(axis=2);b0=v.any(axis=1);c=v.any(axis=0)
  if np.array_equal(v,a[:,:,None]&b0[:,None,:]&c[None,:,:]):
   split+=1
   for q,j in [(ns[:2],a),((ns[0],ns[2]),b0),(ns[1:],c)]:
    if not putg(q,j):save('infeasible_pair_split');sys.exit()
   continue
 if not putg(ns,v):save('infeasible_merge');sys.exit()
f=g;stats.update(fixed_blocks=len(fixed),exact_ternary_pair_splits=split,active_factor_scope_hist=dict(collections.Counter(map(len,f))))
# Bounded recursive conditioning fallback on residual exact factor tables.
branch_stats={'nodes':0,'conditioned_branches':0,'max_depth':0,'max_table':0,'unknown_leaves':0}
def branch_solve(F,remaining,depth=0):
 branch_stats['nodes']+=1;branch_stats['max_depth']=max(branch_stats['max_depth'],depth)
 if branch_stats['nodes']>200 or depth>12:branch_stats['unknown_leaves']+=1;return 'unknown',None
 F=dict(F);remaining=set(remaining);hist=[]
 while remaining:
  if any(not a.any() for a in F.values()):return 'no',None
  inc=collections.defaultdict(list)
  for sc in F:
   for v in sc:inc[v].append(sc)
  def score(v):
   nb=set(j for sc in inc[v] for j in sc)-{v};return (math.prod(len(domains[j]) for j in nb),len(nb),len(inc[v]),v)
  v=min(remaining,key=score);touch=sorted(inc[v]);nb=tuple(sorted(set(j for sc in touch for j in sc)-{v}));size=math.prod(len(domains[j]) for j in (v,)+nb)
  if size>2**20:
   candidates=(v,)+nb
   # choose variable that touches largest total existing table mass, normalized by branch count
   h=max(candidates,key=lambda i:(sum(F[p].size for p in inc[i])/len(domains[i]),len(inc[i]),-i))
   saw_unknown=False
   for value in range(len(domains[h])):
    branch_stats['conditioned_branches']+=1;G={k:t for k,t in F.items() if h not in k};bad=False
    for sc in inc[h]:
     tt=np.take(F[sc],value,axis=sc.index(h));ss=tuple(i for i in sc if i!=h)
     if not tt.any():bad=True;break
     if tt.all():continue
     if ss in G:G[ss]=G[ss]&tt
     else:G[ss]=tt
     if not G[ss].any():bad=True;break
    if bad:continue
    st,y=branch_solve(G,remaining-{h},depth+1)
    if st=='yes':
     y[h]=value
     for q,n,c in reversed(hist):y[q]=int(c[tuple(y[j] for j in n)])
     return 'yes',y
    if st=='unknown':saw_unknown=True
   return ('unknown' if saw_unknown else 'no'),None
  branch_stats['max_table']=max(branch_stats['max_table'],size);bag=tuple(sorted((v,)+nb));join=np.ones(tuple(len(domains[i]) for i in bag),np.bool_)
  for sc in touch:join&=F[sc].reshape(tuple(len(domains[i]) if i in sc else 1 for i in bag))
  axis=bag.index(v);allow=join.any(axis=axis)
  if not allow.any():return 'no',None
  hist.append((v,nb,join.argmax(axis=axis).astype(np.int32)))
  for sc in touch:del F[sc]
  if nb and not allow.all():F[nb]=F[nb]&allow if nb in F else allow
  remaining.remove(v)
 y={}
 for v,nb,c in reversed(hist):y[v]=int(c[tuple(y[j] for j in nb)])
 return 'yes',y
rem=set(domains)-set(fixed);inc={i:set() for i in rem}
for sc in f:
 for i in sc:inc[i].add(sc)
heap=[];version={i:0 for i in rem};history=[];maxsize=0;steps=0
def push(i):
 if i not in rem:return
 nb=set(j for sc in inc[i] for j in sc)-{i};version[i]+=1
 heapq.heappush(heap,(math.prod(len(domains[j]) for j in nb),len(nb),len(inc[i]),i,version[i]))
for i in rem:push(i)
while rem:
 while True:
  score,nd,nf,v,z=heapq.heappop(heap)
  if v in rem and version[v]==z:break
 touch=sorted(inc[v]);nb=tuple(sorted(set(i for sc in touch for i in sc)-{v}));size=math.prod(len(domains[i]) for i in (v,)+nb)
 if size>2**20:
  stats.update(elimination_steps_before_branch=steps,max_table_before_branch=maxsize,blocked_table_size=size)
  st,ybranch=branch_solve(f,rem)
  stats['branch_stats']=branch_stats
  if st!='yes':save('infeasible_exact_conditioning' if st=='no' else 'bounded_conditioning_UNKNOWN');sys.exit()
  rem.clear()
  break
 maxsize=max(maxsize,size);bag=tuple(sorted((v,)+nb));join=np.ones(tuple(len(domains[i]) for i in bag),np.bool_)
 for sc in touch:join&=f[sc].reshape(tuple(len(domains[i]) if i in sc else 1 for i in bag))
 axis=bag.index(v);allow=join.any(axis=axis)
 if not allow.any():stats.update(elimination_steps=steps,max_table=maxsize);save('infeasible_exact_elimination');sys.exit()
 history.append((v,nb,join.argmax(axis=axis).astype(np.int32)))
 for sc in touch:
  del f[sc]
  for i in sc:inc[i].remove(sc)
 if nb and not allow.all():
  if nb in f:f[nb]&=allow
  else:
   f[nb]=allow
   for i in nb:inc[i].add(nb)
 rem.remove(v);steps+=1
 for i in nb:push(i)
 if steps%2000==0:print('elim',steps,'remain',len(rem),'maxsize',maxsize,flush=True)
stats.update(elimination_steps=steps,max_table=maxsize)
y={i:0 for i in fixed}
if 'ybranch' in globals():y.update(ybranch)
for v,nb,c in reversed(history):y[v]=int(c[tuple(y[i] for i in nb)])
vals={**fixed,**{i:int(domains[i][y[i]]) for i in y if i not in fixed}}
x=[]
for v in A:
 z=0
 for i,k in mask[v].items():z^=(vals[i]&k).bit_count()%2
 x.append(1^z)
assert sum(x)==N//3 and all(sum(x[i] for i in r)==1 for r in R)
save('exact_YES',{'W':sum(x),'D':0,'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'word':x})
