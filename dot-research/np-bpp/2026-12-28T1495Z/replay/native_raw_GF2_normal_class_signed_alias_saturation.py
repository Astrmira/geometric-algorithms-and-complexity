import sys,json,collections,hashlib,heapq
# Exact rational sign-line owner image saturation. Fixed actual math control only.
import json,sys,hashlib,collections,itertools
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=D['rows'] if 'rows'in D else D['physicalRows'];n=len(R)
B={}
for r in R:
 z=sum(1<<i for i in r)
 while z:
  j=z.bit_length()-1
  if j in B:z^=B[j]
  else:B[j]=z;break
M=[];d=0
for i in range(n):
 if i not in B:M.append(1<<d);d+=1;continue
 z=B[i]^(1<<i);w=0
 while z:
  b=z&-z;w^=M[b.bit_length()-1];z^=b
 M.append(w)
assert all(M[i]^M[j]^M[k]==0 for i,j,k in R)
print('GF2 rank',len(B),'phase dimension',d,flush=True)
# Independent binary normal-class exact-one system, literal propagation with exhaustive branch.
normal=M;T={};C=[]
for row in R:
 a=[]
 for i in row:
  k=normal[i]
  if k not in T:T[k]=len(T)
  a.append(T[k])
 C.append(tuple(sorted(a)))
C=list(sorted(set(C)))
V=len(T);# Exact local truth-table saturation on signed aliases and constants.
parent=list(range(V+1));parity=[0]*(V+1);rank=[0]*(V+1);const=V
def root(i):
 if parent[i]!=i:
  j,b=root(parent[i]);parity[i]^=b;parent[i]=j
 return parent[i],parity[i]
def join(i,j,b):
 # x_i xor x_j = b
 a,p=root(i);c,q=root(j)
 if a==c:return (p^q)==b,False
 if rank[a]<rank[c]:a,c=c,a;p,q=q,p
 parent[c]=a;parity[c]=p^q^b
 if rank[a]==rank[c]:rank[a]+=1
 return True,True
rounds=[];contr=False
for step in range(100):
 changes=0;badrow=None
 for r in C:
  cr,cp=root(const);slots=[]
  for i in r:
   a,b=root(i);slots.append((-1,b^cp)if a==cr else(a,b))
  U=sorted({i for i,b in slots if i>=0});ix={i:j for j,i in enumerate(U)}
  allowed=[z for z in range(1<<len(U))if sum(b if i<0 else b^(z>>ix[i]&1)for i,b in slots)==1]
  if not allowed:contr=True;badrow=list(r);break
  pins=[]
  for i in U:
   z=allowed[0]>>ix[i]&1
   if all((a>>ix[i]&1)==z for a in allowed):pins.append((i,const,z))
  for i,j in itertools.combinations(U,2):
   z=(allowed[0]>>ix[i]&1)^(allowed[0]>>ix[j]&1)
   if all(((a>>ix[i]&1)^(a>>ix[j]&1))==z for a in allowed):pins.append((i,j,z))
  for i,j,z in pins:
   ok,new=join(i,j,z)
   if not ok:contr=True;break
   changes+=new
  if contr:break
 cr,cp=root(const);free={root(i)[0]for i in range(V)}-{cr};rounds.append({'round':step,'merged_or_pinned':changes,'free_classes':len(free),'exact_contradiction':contr});print(rounds[-1],flush=True)
 if contr or not changes:break
out={'scope':'actual exact signed alias/constant saturation on homogeneous GF2 normal class quotient; contradiction exact NO, stable UNKNOWN unless independently solved','N':n,'raw_sha256':hashlib.sha256(raw).hexdigest(),'original_alias_count':V,'distinct_rows':len(C),'rounds':rounds,'status':'NO'if contr else 'UNKNOWN_stable'}
if not contr:
 cr,cp=root(const);free=sorted({root(i)[0]for i in range(V)}-{cr});ix={i:j for j,i in enumerate(free)}
 clauses=set()
 for r in C:
  slots=[]
  for i in r:
   a,b=root(i);slots.append((-1,b^cp)if a==cr else(ix[a],b))
  U=sorted({i for i,b in slots if i>=0});idx={i:j for j,i in enumerate(U)}
  allow=[z for z in range(1<<len(U))if sum(b if i<0 else b^(z>>idx[i]&1)for i,b in slots)==1]
  if len(allow)==1<<len(U):continue
  for z in range(1<<len(U)):
   if z not in allow:clauses.add(tuple((-(i+1)if z>>j&1 else i+1)for j,i in enumerate(U)))
 out.update({'residual_variables':len(free),'residual_CNF_clauses':len(clauses),'residual_clause_width_histogram':dict(collections.Counter(map(len,clauses)))})
print(out,flush=True);open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
