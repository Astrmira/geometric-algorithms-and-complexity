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
proof=json.load(open(sys.argv[3]));assert proof['raw_sha256']==hashlib.sha256(raw).hexdigest()
assert proof['status']=='infeasible_exact_elimination'
log=proof['proof'];domains={i:list(range(1<<len(bs))) for i,bs in enumerate(blocks)}
def good(sc,vals,rows):
 z=dict(zip(sc,vals))
 for row in rows:
  # In actual all-one origin the only bad odd profile is all material bits one.
  if all(sum((z[i]&k).bit_count() for i,k in mask[v].items())%2==0 for v in row):return False
 return True
# Validate every exact arc-removal directly against actual owner rows, independent of vectorized primary.
for n,step in enumerate(log['gac']):
 sc=tuple(step['factor']);i=step['block'];assert sc in rs and i in sc
 found=set()
 for vals in itertools.product(*(domains[j] for j in sc)):
  if good(sc,vals,rs[sc]):found.add(vals[sc.index(i)])
 removed=set(domains[i])-found;assert removed==set(step['removed']) and found
 domains[i]=[v for v in domains[i] if v in found]
 if (n+1)%1000==0:print('GAC verified',n+1,flush=True)
fixed={i:v[0] for i,v in domains.items() if len(v)==1};f={}
def put(sc,t):
 if len(t)==math.prod(len(domains[i]) for i in sc):return True
 assert t
 if sc in f:f[sc]&=t
 else:f[sc]=set(t)
 assert f[sc]
 return True
split=0
for sc,rs0 in rs.items():
 ns=tuple(i for i in sc if i not in fixed);t=set()
 for vals in itertools.product(*(domains[i] for i in sc)):
  if good(sc,vals,rs0):t.add(tuple(x for i,x in zip(sc,vals) if i not in fixed))
 assert t
 if len(t)==math.prod(len(domains[i]) for i in ns):continue
 if len(ns)==3:
  p01={(a,b) for a,b,c in t};p02={(a,c) for a,b,c in t};p12={(b,c) for a,b,c in t}
  joined={(a,b,c) for a,b,c in itertools.product(*(domains[i] for i in ns)) if (a,b) in p01 and (a,c) in p02 and (b,c) in p12}
  if joined==t:
   split+=1;put(ns[:2],p01);put((ns[0],ns[2]),p02);put(ns[1:],p12);continue
 put(ns,t)
assert split==proof['stats']['exact_ternary_pair_splits']
rem=set(domains)-set(fixed);inc={i:set() for i in rem}
for sc in f:
 for i in sc:inc[i].add(sc)
maxsize=0;contradiction=False
for step,v in enumerate(log['elimination_order']):
 assert v in rem
 touch=sorted(inc[v]);nb=tuple(sorted(set(j for sc in touch for j in sc)-{v}));size=math.prod(len(domains[j]) for j in (v,)+nb);maxsize=max(maxsize,size)
 allowed=set()
 for t in itertools.product(*(domains[j] for j in nb)):
  z=dict(zip(nb,t))
  for q in domains[v]:
   z[v]=q
   if all(tuple(z[j] for j in sc) in f[sc] for sc in touch):allowed.add(t);break
 if not allowed:
  assert step+1==len(log['elimination_order']);contradiction=True;break
 for sc in touch:
  del f[sc]
  for j in sc:inc[j].remove(sc)
 if nb and len(allowed)!=math.prod(len(domains[j]) for j in nb):
  if nb in f:f[nb]&=allowed
  else:
   f[nb]=allowed
   for j in nb:inc[j].add(nb)
 rem.remove(v)
 if (step+1)%2000==0:print('elimination verified',step+1,flush=True)
assert contradiction
print(json.dumps({'raw_rows':N,'verified_full_phase_rank':d,'verified_block_count':len(blocks),'GAC_removals_verified':len(log['gac']),'exact_ternary_pair_splits_verified':split,'elimination_steps_before_contradiction':len(log['elimination_order'])-1,'max_table':maxsize,'exact_NO':True,'scope':'independent direct owner-row parity evaluation, explicit tuple sets and existential projection; no primary solver or target word'}))
