# Sparse squarefree degree3 Macaulay on actual raw odd chart. Exact finite certificate or UNKNOWN.
import json,sys,hashlib,collections,itertools,time
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=D['rows'] if 'rows' in D else D['physicalRows'];n=len(R);B={}
for r in R:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in B:v^=B[j]
  else:B[j]=v;break
A=[];d=0
for i in range(n):
 if i not in B:A.append(1<<d);d+=1;continue
 v=B[i]^(1<<i);q=0
 while v:b=v&-v;q^=A[b.bit_length()-1];v^=b
 A.append(q)
assert all(A[i]^A[j]^A[k]==0 for i,j,k in R)
def mon(a):
 out=[0]
 while a:z=a&-a;a^=z;out.append(z)
 return out
def poly(a,b):
 z=set()
 for i in mon(a):
  for j in mon(b):
   k=i|j
   if k in z:z.remove(k)
   else:z.add(k)
 return frozenset(z)
unique={}
for k,(i,j,l) in enumerate(R):unique.setdefault(poly(A[i],A[j]),k)
P=sorted(unique.items(),key=lambda r:r[1]);B={};proof=[];fill=0;mx=0;processed=0;found=None;t=time.monotonic()
for j,(p,r) in enumerate(P):
 for v in [0]+[1<<i for i in range(d)]:
  z=set()
  for m in p:
   k=m|v
   if k in z:z.remove(k)
   else:z.add(k)
  pr=1<<len(proof);proof.append((r,v.bit_length()-1 if v else -1));processed+=1
  while z:
   if z=={0}:found=pr;break
   i=max(z,key=lambda x:(x.bit_count(),x))
   if i in B:w,a=B[i];z.symmetric_difference_update(w);pr^=a
   else:
    B[i]=frozenset(z),pr;fill+=len(z);mx=max(mx,len(z));break
  if found or fill>5_000_000:break
 if found or fill>5_000_000:break
 if (j+1)%20==0:print(j+1,processed,len(B),fill,mx,flush=True)
out={'raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'odd_chart_d':d,'unique_actual_row_polys':len(P),'processed_Macaulay_rows':processed,'sparse_basis_rank':len(B),'stored_terms':fill,'max_sparse_row':mx,'basis_degree_hist':dict(collections.Counter(i.bit_count() for i in B)),'status':'exact_degree3_odd_NO' if found else 'UNKNOWN','elapsed':time.monotonic()-t}
if found is not None:
 z=set();ids=[]
 while found:
  b=found&-found;found^=b;i=b.bit_length()-1;r,k=proof[i];ids.append((r,k));a,b,c=R[r];p=poly(A[a],A[b]);v=1<<k if k>=0 else 0
  for m in p:
   w=m|v
   if w in z:z.remove(w)
   else:z.add(w)
 assert z=={0};out['exact_multiplier_certificate']=ids
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='exact_multiplier_certificate'},flush=True)
