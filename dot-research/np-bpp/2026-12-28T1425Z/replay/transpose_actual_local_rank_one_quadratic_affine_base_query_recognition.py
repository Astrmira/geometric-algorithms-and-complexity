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

def rank_basis(vs):
 B={}
 for v in vs:
  while v:
   i=v.bit_length()-1
   if i in B:v^=B[i]
   else:B[i]=v;break
 return B
def reduce(v,B):
 while v:
  i=v.bit_length()-1
  if i not in B:break
  v^=B[i]
 # quotient canonical: reduce all pivot positions, even below nonpivot highest
 for i,w in sorted(B.items(),reverse=True):
  if v>>i&1:v^=w
 return v
def kernel_cols(cols):
 B={};out=[]
 for i,x in enumerate(cols):
  m=1<<i
  while x:
   j=x.bit_length()-1
   if j in B:v,q=B[j];x^=v;m^=q
   else:B[j]=(x,m);break
  if not x:out.append(m)
 return out
def basis(vs):
 B={};out=[]
 for x in vs:
  v=x
  while v:
   j=v.bit_length()-1
   if j in B:v^=B[j]
   else:B[j]=v;out.append(x);break
 return out
unary=collections.defaultdict(set)
for row in {tuple(sorted(A[i] for i in r)) for r in R}:
 sc=set(i for v in row for i in mask[v])
 if len(sc)==1:
  j=next(iter(sc));unary[j].add(tuple(sorted(mask[v].get(j,0) for v in row)))
records=[]
for i,bs in enumerate(blocks):
 dloc=len(bs)
 if dloc not in (4,6):continue
 k=(dloc-2)//2;rr=sorted(unary[i]);poly_index={0:0}
 for j in range(dloc):poly_index[1<<j]=len(poly_index)
 for j in range(dloc):
  for l in range(j+1,dloc):poly_index[(1<<j)|(1<<l)]=len(poly_index)
 def mult(a,b):
  out=0
  for j in range(dloc+1):
   if not a>>j&1:continue
   u=0 if j==0 else 1<<(j-1)
   for l in range(dloc+1):
    if not b>>l&1:continue
    v=0 if l==0 else 1<<(l-1);out^=1<<poly_index[u|v]
  return out
 bad=[]
 for r in rr:
  a,b,c=r
  assert a^b^c==0
  vals=sorted(set(r)-{0})
  if len(vals)==0:raise AssertionError('constant bad row')
  if len(vals)==1:bad.append(mult(1|(vals[0]<<1),1))
  else:bad.append(mult(1|(vals[0]<<1),1|(vals[1]<<1)))
 base_rank=len(rank_basis(bad));QB=rank_basis(bad);closure=[]
 # Exact bounded-degree Boolean ideal consequence closure, eliminate high-degree monomials.
 rev={i:m for m,i in poly_index.items()};lowmask=sum(1<<m for m in poly_index)
 def tofull(p):
  out=0
  while p:
   u=p&-p;p^=u;out^=1<<rev[u.bit_length()-1]
  return out
 def tolow(p):
  out=0
  while p:
   u=p&-p;p^=u;out^=1<<poly_index[u.bit_length()-1]
  return out
 for Dcut in (3,):
  steps=0
  while True:
   ps=[]
   for p0 in QB.values():
    p0=tofull(p0)
    for m in range(1<<dloc):
     if m.bit_count()>Dcut-2:continue
     f=0;v=p0
     while v:
      u=v&-v;v^=u;f^=1<<((u.bit_length()-1)|m)
     ps.append(f)
   Ks=kernel_cols([p&~lowmask for p in ps]);new=[]
   for c0 in Ks:
    v=0
    while c0:
     u=c0&-c0;c0^=u;v^=ps[u.bit_length()-1]
    assert v&~lowmask==0
    new.append(tolow(v))
   old=len(QB);QB=rank_basis(list(QB.values())+new);steps+=1
   if len(QB)==old:break
  closure.append({'degree':Dcut,'rank':len(QB),'iterations':steps})
 found=[];tests=0
 candidates=[]
 for u1,u2 in itertools.combinations(range(1,1<<dloc),2):
  if u1^u2<u2:continue  # unique linear plane
  for c1,c2 in itertools.product((0,1),repeat=2):
   a=(u1<<1)|c1;b=(u2<<1)|c2
   tests+=1
   if reduce(mult(1^a,1^b),QB)==0:candidates.append((a,b))
 for a,b in candidates:
  u1,u2=a>>1,b>>1
  cb=rank_basis([1,a,b]);m=dloc+1;allcols=[reduce(mult(b,1<<j),QB) for j in range(m)]+[reduce(mult(a,1<<j),QB) for j in range(m)]
  K=kernel_cols(allcols);projs=[];lifts=[]
  for x in K:
   v=x&((1<<m)-1);w=x>>m;q=reduce(v,cb)|(reduce(w,cb)<<m)
   if q:projs.append(q);lifts.append(x)
  pp=basis(projs)
  if len(pp)!=k:continue
  selected=[lifts[projs.index(x)] for x in pp];forms=[a,b]
  for x in selected:forms.extend([x&((1<<m)-1),x>>m])
  if len(rank_basis([v>>1 for v in forms]))!=dloc:continue
  # Verify exact local domain equivalence using all 2^d physical phase states (small measured d).
  good=[];model=[]
  for z in range(1<<dloc):
   if all(any((v&z).bit_count()%2 for v in r) for r in rr):good.append(z)
   e=[(v&1)^((v>>1&z).bit_count()%2) for v in forms];u=(e[0],e[1])
   if u!=(0,0) and all(u[0]*e[j+1]^u[1]*e[j]==0 for j in range(2,len(e),2)):model.append(z)
  assert len(model)==3*(1<<k);assert good==model
  found.append({'base':[a,b],'forms':forms,'projected_dim':len(pp),'exact_domain_size':len(good)})
 # Read the first recognized chart as an affine invertible map. Express each raw unary row in it.
 assert found
 cf=found[0]['forms'];invm={}
 for m0 in range(1<<dloc):
  v=0
  for j in range(dloc):
   if m0>>j&1:v^=cf[j]
  invm[v>>1]=(m0,v&1)
 assert len(invm)==1<<dloc
 queries=[];row_profile=[]
 for r in rr:
  vv=sorted(set(r)-{0});assert len(vv)==3
  af=[invm[v] for v in vv[:2]]
  col_mats=[sum(((af[h][0]>>(2+2*j+l))&1)<<(2*h+l) for h in range(2) for l in range(2)) for j in range(k)]
  rank=len(rank_basis(col_mats));assert rank<=1
  q=sum(bool(v)<<j for j,v in enumerate(col_mats));queries.append(q)
  row_profile.append({'raw_row':r,'coordinate_affine_forms':af,'column_matrices':col_mats,'column_matrix_rank':rank,'query':q})
 assert len(rank_basis(queries))==k
 records.append({'block':i,'rank':dloc,'local_rows':len(rr),'direct_bank_rank':base_rank,'quadratic_bank_rank':len(QB),'closure':closure,'row_query_rank':len(rank_basis(queries)),'row_query_histogram':dict(collections.Counter(queries)),'row_profile':row_profile,'base_tests':tests,'quadratic_base_candidates':len(candidates),'recognized_bases':len(found),'first':found[0] if found else None})
 print(records[-1],flush=True)
out={'scope':'fixed actual transpose raw weighted collision derived blocks, local unary actual row quadratic bad indicators; degree-three Macaulay closure and exhaustive affine two-plane base candidates with missing-fiber quadratic; linear determinant relation bank recognition, exact local domain reverse verification; no generic','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records,'recognized_blocks':sum(bool(x['recognized_bases']) for x in records)}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
print('recognized',out['recognized_blocks'],'of',len(records),flush=True)
