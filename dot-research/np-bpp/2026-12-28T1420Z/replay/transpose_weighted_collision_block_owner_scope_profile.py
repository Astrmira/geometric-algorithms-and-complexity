import json,sys,collections,hashlib,itertools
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
assert d+len(B)==N
mu=collections.Counter(A);mu.pop(0,None);S=sorted(mu);P=collections.Counter()
for i,a in enumerate(S):
 for b in S[i+1:]:P[a^b]+=min(mu[a],mu[b])
def profile(t):
 H=sorted(h for h,n in P.items() if n>=t);b={};basis=[];parent=[]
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
 rank0=len(basis)
 for v in sorted(S,key=lambda v:(-mu[v],v)):add(v,False)
 assert len(basis)==d
 C=collections.Counter(find(i) for i in range(d));ids={x:i for i,x in enumerate(sorted(C))};size={ids[x]:n for x,n in C.items()};maps={0:()}
 for v in S:
  w,m=red(v);assert not w
  q=set()
  while m:
   u=m&-m;m^=u;q.add(ids[find(u.bit_length()-1)])
  maps[v]=tuple(sorted(q))
 normalhist=collections.Counter();weight=collections.Counter();ownerhist=collections.Counter();scopes=collections.Counter()
 for v in S:normalhist[len(maps[v])]+=1;weight[len(maps[v])]+=mu[v]
 for r in R:
  scope=tuple(sorted({i for j in r for i in maps[A[j]]}));ownerhist[len(scope)]+=1;scopes[scope]+=1
 # merge exact same block scopes, incidence degree over retained <=3 owner tables
 deg=collections.Counter()
 for sc in scopes:
  if len(sc)<=3:
   for i in sc:deg[i]+=1
 return {'threshold':t,'rank_high':rank0,'components_extended':len(C),'block_rank_hist':dict(collections.Counter(size.values())),'normal_scope_hist':dict(normalhist),'normal_scope_physical_mass':dict(weight),'owner_scope_hist':dict(ownerhist),'distinct_scope_hist':dict(collections.Counter(map(len,scopes))),'retained_le3_block_degree_hist':dict(collections.Counter(deg.values())),'max_block_degree_le3':max(deg.values(),default=0)}
out={'scope':'fixed actual weighted collision high-span block threshold, canonical complement singleton extension by descending actual multiplicity, full basis actual verified, exact owner scopes only not optimized','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'d':d,'profiles':[profile(x) for x in (120,96)]}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print(out,flush=True)
