import json,sys,collections,hashlib,math,time
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);B={}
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
cnt=collections.Counter(A);cnt.pop(0,None);s=len(cnt)
if d>2000:raise RuntimeError('census cap')
I=[set() for i in range(d)]
for v,n in cnt.items():
 q=v
 while q:
  bit=q&-q;I[bit.bit_length()-1].add(v);q^=bit
# Ordinary coordinate swaps in all-one origin, exact coefficient invariance.
hist=[collections.Counter(cnt[v] for v in p) for p in I];P=list(range(d))
def find(i):
 while P[i]!=i:P[i]=P[P[i]];i=P[i]
 return i
swaps=0;checked=0;pre=0
for i in range(d):
 for j in range(i+1,d):
  checked+=1
  if hist[i]!=hist[j]:continue
  pre+=1;mask=(1<<i)|(1<<j)
  if all(cnt.get(v^mask)==cnt[v] for v in I[i]^I[j]):
   swaps+=1;P[find(i)]=find(j)
groups=collections.defaultdict(list)
for i in range(d):groups[find(i)].append(i)
recs=[];dim=0;orbitlog=0
for g in groups.values():
 n=len(g);mask=sum(1<<i for i in g);deg=set((v&mask).bit_count() for v in cnt)
 linear=deg<=set((0,1));parity=deg<=set((0,1,n-1,n))
 k=1 if linear else min(2,n) if parity else n
 dim+=k;orbitlog+=math.log2(n+1)
 recs.append({'size':n,'degrees':sorted(deg),'conditional_endpoint_bits':k,'coordinate_ids':g})
out={'scope':'fixed raw all-one free-material coordinate basis ordinary exact swaps only; measured orbit and existence-safe endpoint recourse dimension, not solved or universal','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'d':d,'active_normals':s,'pairs':checked,'hist_equal_pairs':pre,'exact_swaps':swaps,'class_count':len(groups),'class_sizes':dict(collections.Counter(len(x) for x in groups.values())),'log2_count_orbits':orbitlog,'conditional_endpoint_dimension':dim,'classes':recs}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='classes'},flush=True)
