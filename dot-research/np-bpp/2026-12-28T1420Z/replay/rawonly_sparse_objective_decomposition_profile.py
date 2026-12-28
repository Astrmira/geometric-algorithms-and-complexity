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
  b=v&-v;q^=A[b.bit_length()-1];v^=b
 A.append(q)
assert d+len(B)==N and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
S=set(A)-{0};I=[set() for _ in range(d)]
for v in S:
 t=[];w=v
 while w:
  b=w&-w;t.append(b.bit_length()-1);w^=b
 for i in t:I[i].update(j for j in t if j!=i)
def components(V,complement=False):
 todo=set(V);out=[]
 while todo:
  u=todo.pop();q=[u];c=[u]
  while q:
   v=q.pop()
   nbr=todo-I[v] if complement else todo&I[v]
   todo-=nbr;q.extend(nbr);c.extend(nbr)
  out.append(sorted(c))
 return out
add=components(range(d));records=[]
for C in add:
 comp=components(C,True)
 records.append({'variables':len(C),'complement_components':len(comp),'complement_sizes':sorted(map(len,comp)),'shift_product_rejected_by_connected_complement':len(C)>1 and len(comp)==1})
out={'scope':'raw all-one free-material basis objective, exact additive cooccurrence graph and product-split necessary cross-factor cooccurrence test; no optimizer, no rechart, no arbitrary factor lower','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'d':d,'active_normals':len(S),'additive_components':len(add),'component_size_hist':dict(collections.Counter(map(len,add))),'records':records}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
print({k:v for k,v in out.items() if k!='records'},'multivar records',[v for v in records if v['variables']>1],flush=True)
