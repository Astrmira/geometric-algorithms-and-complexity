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
# Remove ternary-valued modes, inspect decomposition of binary interactions and boundary.
V2={i for i,dom in domains.items() if len(dom)==2};V3={i for i,dom in domains.items() if len(dom)==3}
par={i:i for i in V2}
def find2(i):
 while i!=par[i]:par[i]=par[par[i]];i=par[i]
 return i
def merge2(i,j):par[find2(i)]=find2(j)
patterns=collections.Counter();owner_patterns=collections.Counter()
for sc,t in f.items():
 v2=[i for i in sc if i in V2];v3=[i for i in sc if i in V3]
 patterns[(tuple(t.shape),int(t.sum()))]+=1
 if len(v2)>1:
  for i in v2[1:]:merge2(v2[0],i)
 if len(v3)>1:raise AssertionError()
regs=collections.defaultdict(list)
for i in V2:regs[find2(i)].append(i)
nb={i:set() for i in regs};fctr=collections.Counter();inc_mode=collections.defaultdict(set)
for sc,t in f.items():
 v2=[i for i in sc if i in V2];v3=[i for i in sc if i in V3]
 if not v2:continue
 j=find2(v2[0]);fctr[j]+=1
 for i in v3:nb[j].add(i);inc_mode[i].add(j)
profile=collections.Counter((len(xs),len(nb[k]),fctr[k]) for k,xs in regs.items())
stats.update(factor_patterns=[{'shape':s,'true':n,'factors':m} for (s,n),m in sorted(patterns.items())],binary_components=len(regs),component_profile=[{'binary_vars':a,'mode_boundary':b,'factors':c,'components':n} for (a,b,c),n in sorted(profile.items())],mode_component_degree_hist=dict(collections.Counter(map(len,inc_mode.values()))))
# Independently enumerate all binary-region phases as a bitset; existentially eliminate to ternary mode boundary.
regf=collections.defaultdict(list)
for sc,t in f.items():
 v2=[i for i in sc if i in V2]
 assert v2
 regf[find2(v2[0])].append((sc,t))
newf=[];allregions=[];region_spectrum=collections.Counter();modeset=[]
for k,xs in sorted(regs.items()):
 xs=sorted(xs);ys=sorted(nb[k]);n=len(xs);p={v:j for j,v in enumerate(xs)};q={v:j for j,v in enumerate(ys)}
 assert n<=16 and len(ys)<=5
 U=(1<<(1<<n))-1;bm=[]
 for j in range(n):
  bits=np.packbits(np.array([bool(v>>j&1) for v in range(1<<n)],dtype=np.uint8),bitorder='little')
  bm.append(int.from_bytes(bits.tobytes(),'little'))
 base=U;pref=[[U]*3 for _ in ys]
 for sc,t in regf[k]:
  v3=[v for v in sc if v in V3];assert len(v3)<=1
  arrs=[U]*3 if v3 else [U]
  for a in itertools.product(*[range(len(domains[i])) for i in sc]):
   if t[a]:continue
   ban=U;bucket=0
   for v,val in zip(sc,a):
    if v in V3:bucket=val
    else:ban&=bm[p[v]] if val else U^bm[p[v]]
   arrs[bucket]&=U^ban
  if not v3:base&=arrs[0]
  else:
   for c in range(3):pref[q[v3[0]]][c]&=arrs[c]
 allowed=[];backfill=[]
 for a in itertools.product(range(3),repeat=len(ys)):
  w=base
  for j,c in enumerate(a):w&=pref[j][c]
  if w:
   allowed.append(a);witness=(w&-w).bit_length()-1;backfill.append(witness)
   # Independent literal factor verification of selected witness.
   for sc,t in regf[k]:assert t[tuple(a[q[v]] if v in V3 else (witness>>p[v])&1 for v in sc)]
 region_spectrum[(n,len(ys),len(allowed))]+=1
 if not allowed:save('exact_NO_binary_region');sys.exit()
 rec={'scope':ys,'allowed':allowed,'binary_vars':xs,'witnesses':backfill};allregions.append(rec)
 if len(allowed)!=3**len(ys):newf.append(rec)
 stats['region_spectrum']=[{'binary_vars':a,'mode_boundary':b,'allowed':c,'regions':n} for (a,b,c),n in sorted(region_spectrum.items())]
stats['nontrivial_mode_factors']=len(newf)
# Exact pair factorization; each 5-mode relation is equal to conjunction of its 2-projections.
C=set();projection_hist=collections.Counter()
for r in newf:
 sc=r['scope'];S=set(map(tuple,r['allowed']));local=[]
 for i,j in itertools.combinations(range(len(sc)),2):
  proj={(z[i],z[j]) for z in S}
  for a,b in itertools.product(range(3),repeat=2):
   if (a,b) not in proj:local.append((i,a,j,b));C.add((sc[i],a,sc[j],b))
 test={z for z in itertools.product(range(3),repeat=len(sc)) if all(not(z[i]==a and z[j]==b) for i,a,j,b in local)}
 if S!=test:save('pair_factorization_UNKNOWN',{'unfactorized_scope':sc});sys.exit()
 projection_hist[(len(S),len(local))]+=1
# Recognize actual projected biclique graph and invert to Boolean latent formula.
occ=collections.defaultdict(list);latent=[];bh=collections.Counter();clauses=set()
for k,r in enumerate(newf):
 sc=r['scope'];S=set(map(tuple,r['allowed']));col=collections.defaultdict(set);adj=collections.defaultdict(set)
 for i,j in itertools.combinations(range(len(sc)),2):
  proj={(z[i],z[j]) for z in S}
  for a,b in itertools.product(range(3),repeat=2):
   if (a,b) not in proj:col[i].add(a);col[j].add(b);adj[i].add(j);adj[j].add(i)
 assert len(adj)==len(sc) and all(len(t)==1 for t in col.values())
 B=set(adj[0]);A=set(range(len(sc)))-B;assert A and B and all(adj[j]==(B if j in A else A) for j in range(len(sc)))
 signs=[int(i in A) for i in range(len(sc))];colors=[next(iter(col[i])) for i in range(len(sc))]
 assert S=={z for z in itertools.product(range(3),repeat=len(sc)) if len({signs[i] for i in range(len(sc)) if z[i]==colors[i]})<=1}
 latent.append({'scope':sc,'colors':colors,'signs':signs})
 for i,v in enumerate(sc):occ[v].append((k,colors[i],signs[i]))
 bh[tuple(sorted((len(A),len(B))))]+=1
for v,L in occ.items():
 groups=[[(k+1) if s else -(k+1) for k,c,s in L if c==a] for a in range(3)]
 for c in itertools.product(*groups):
  c=set(c)
  if any(-i in c for i in c):continue
  clauses.add(tuple(sorted(c)))
stats.update(biclique_hist=[{'parts':k,'factors':n} for k,n in sorted(bh.items())],mode_occurrence_hist=[{'occurrences':a,'distinct_colors':b,'modes':n} for (a,b),n in sorted(collections.Counter((len(L),len({c for k,c,s in L})) for L in occ.values()).items())],latent_boolean_variables=len(latent),recovered_clauses=len(clauses),clause_width_hist=dict(collections.Counter(map(len,clauses))),latent_degree_hist=dict(collections.Counter(collections.Counter(abs(i) for c in clauses for i in c).values())))
save('exact_latent_CNF_projection_ONLY',{'latent_regions':latent,'clauses':sorted(clauses)})
