# Fixed actual raw signed-support weighted collision census, no target/LP or rechart.
import json,sys,collections,hashlib,math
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
mu=collections.Counter(A);mu.pop(0,None);S=sorted(mu);M=sum(mu.values());P=collections.Counter()
for i,a in enumerate(S):
 for b in S[i+1:]:P[a^b]+=min(mu[a],mu[b])
counts=collections.Counter(P.values());T=sorted(counts,reverse=True);print('raw',N,'d',d,'s',len(S),'diffs',len(P),'thresholds',len(T),flush=True)
def profile(H):
 b={};basis=[];parent=[]
 def root(i):
  while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
  return i
 def reduce(v):
  m=0
  while v:
   j=v.bit_length()-1
   if j in b:u,t=b[j];v^=u;m^=t
   else:break
  return v,m
 for v in H:
  w,m=reduce(v)
  if w:
   j=len(basis);basis.append(v);parent.append(j);b[w.bit_length()-1]=(w,m^(1<<j))
  else:
   idx=[]
   while m:
    bit=m&-m;idx.append(bit.bit_length()-1);m^=bit
   if idx:
    j=root(idx[0])
    for i in idx[1:]:parent[root(i)]=j
 comp=collections.Counter(root(i) for i in range(len(basis)))
 mass=collections.Counter();num=0;outspace=0;mix=0
 for v,w in mu.items():
  a,m=reduce(v)
  if a:outspace+=w;continue
  ids=set()
  while m:
   b0=m&-m;ids.add(root(b0.bit_length()-1));m^=b0
  if len(ids)==1:mass[next(iter(ids))]+=w;num+=1
  else:mix+=w
 return {'rank':len(basis),'components':len(comp),'max_component_rank':max(comp.values(),default=0),'rank_hist':dict(collections.Counter(comp.values())),'pure_mass2W':sum(mass.values()),'pure_distinct_normals':num,'out_of_span_mass2W':outspace,'mixed_mass2W':mix,'tail_mass2W':M-sum(mass.values())}
n=0;records=[]
for t in T:
 n+=counts[t]
 if n>10000:break
 H=sorted(h for h,v in P.items() if v>=t);assert len(H)==n
 r=profile(H);r.update({'threshold':t,'high_directions':n});records.append(r)
 print(r,flush=True)
out={'scope':'raw-only all-one full odd chart; exact weighted collision histogram p(h)=sum min physical occurrence coefficients on actual nonzero labels, predeclared all descending thresholds with ≤10000 high directions; pure direct-sum matroid component census only, no solver or generic guarantee','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'rank':d,'normal_count':len(S),'mass2W':M,'difference_count':len(P),'threshold_hist':dict(counts),'records':records}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
