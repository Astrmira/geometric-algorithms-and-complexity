# Exact raw-only unrestricted odd GF2 chart, degree2 row-all-ones bad indicator span.
import json,sys,hashlib,collections,itertools
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=D['rows'] if 'rows' in D else D['physicalRows'];n=len(R);assert len({v for r in R for v in r})==n and all(len(set(r))==3 for r in R)
B={}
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
# monomial 0 constant, 1..d linear, quadratic sorted lex pairs.
ix={(i,j):d+1+i*d-i*(i+1)//2+j-i-1 for i in range(d) for j in range(i+1,d)}
assert len(set(ix.values()))==len(ix)
def p(a,b):
 z=1;z^=a<<1;z^=b<<1;u=a
 while u:
  t=u&-u;i=t.bit_length()-1;u^=t;v=b
  while v:
   t=v&-v;j=t.bit_length()-1;v^=t
   z^=1<<(i+1 if i==j else ix[tuple(sorted((i,j)))])
 return z
bank=[p(A[i],A[j]) for i,j,k in R];B={}
for i,v in enumerate(bank):
 q=1<<i
 while v:
  j=v.bit_length()-1
  if j in B:b,t=B[j];v^=b;q^=t
  else:B[j]=v,q;break
v=1;q=0
while v:
 j=v.bit_length()-1
 if j not in B:break
 b,t=B[j];v^=b;q^=t
out={'raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'odd_chart_dimension':d,'row_quadratic_bank_rank':len(B),'distinct_row_quadratic':len(set(bank)),'status':'UNKNOWN' if v else 'exact_odd_NO_via_GF2_quadratic_xor'}
if not v:
 ids=[i for i in range(n) if q>>i&1];w=0
 for i in ids:w^=bank[i]
 assert w==1;out['selected_row_ids']=ids
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='selected_row_ids'})
