import json,collections
import sympy as s
def rankmod(A,p):
 B=[list(map(lambda z:z%p,r)) for r in A];n=len(B);r=0
 for j in range(n):
  k=next((i for i in range(r,n) if B[i][j]),None)
  if k is None:continue
  B[r],B[k]=B[k],B[r];a=pow(B[r][j],-1,p);B[r]=[(a*x)%p for x in B[r]]
  for i in range(r+1,n):
   a=B[i][j]
   if a:B[i]=[(u-a*v)%p for u,v in zip(B[i],B[r])]
  r+=1
 return r
out=[];prior=set()
for L in (3,9,27):
 R=[[i*L+t]+[j*L+(t+1)%L for j in range(3) if j!=i] for i in range(3) for t in range(L)]
 assert len(set(tuple(sorted(r)) for r in R))==3*L
 assert set(collections.Counter(v for row in R for v in row).values())=={3}
 A=[[int(v in r) for v in range(3*L)] for r in R]
 primes=set(s.factorint(2**L+1));new=primes-prior-{3}
 # exact rational rank, GF2 / GF3 / every prime factor
 # GF(2) rank lower bounds real rank; two independent repeated real kernel vectors give matching upper.
 for ba in ([1,-1,0],[1,0,-1]):
  x=[ba[v//L] for v in range(3*L)]
  assert all(sum(x[v] for v in row)==0 for row in R)
 d=3*L-rankmod(A,2)
 assert d==2
 md={str(p):3*L-rankmod(A,int(p)) for p in sorted(primes|{2,3})}
 assert d==2 and md['2']==2 and all(md[str(p)]==3 for p in primes|{3})
 assert all(sum(int(v//L==0) for v in row)==1 for row in R)
 out.append(dict(L=L,physical_rows=3*L,real_nullity=d,finite_field_nullity=md,prime_factors=sorted(map(int,primes)),new_primes=sorted(map(int,new))))
 prior|=primes
print(json.dumps(out,sort_keys=True))
