# Independent exact certificate checker, no min-sum or LP.
import json,hashlib,sys,collections
from fractions import Fraction
R0=open(sys.argv[1],'rb').read();R=json.loads(R0)['rows'];N=len(R)
cert=json.load(open(sys.argv[2]));assert cert['raw_sha256']==hashlib.sha256(R0).hexdigest()
# Same canonical raw chart coordinate convention verified independently.
p={}
for r in R:
 u=sum(1<<i for i in r)
 while u:
  k=u.bit_length()-1
  if k in p:u^=p[k]
  else:p[k]=u;break
A=[];free=0
for i in range(N):
 if i in p:
  v=0;u=p[i]^(1<<i)
  for j in range(i):
   # Iterate only support instead of all coordinates.
   if not u:break
   k=(u&-u).bit_length()-1;v^=A[k];u^=1<<k
  A.append(v)
 else:A.append(1<<free);free+=1
assert free==cert['rank']==N-len(p) and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
sol=json.load(open(sys.argv[3]));x=sol['word'];assert len(x)==N and [i for i,r in enumerate(R) if sum(x[j] for j in r)%2==0]==[12526,31300]
target=collections.Counter()
for a,z in zip(A,x):target[a]+=3 if z else -3
target[0]+=N
out=collections.defaultdict(Fraction);out[0]=Fraction(cert['beta_4Q'])
for atom in cert['atoms']:
 B=[int(x,16) for x in atom['basis']];r=len(B);assert 1<=r<=cert['max_indicator_rank'] and atom['lambda_4Q']>0 and 0<=atom['phase']<1<<r
 S=[]
 for mask in range(1<<r):
  u=0
  for i,a in enumerate(B):
   if mask>>i&1:u^=a
  S.append(u)
 assert len(set(S))==1<<r
 q=Fraction(atom['lambda_4Q'],1<<r)
 for i,a in enumerate(S):out[a]+=q*(-1 if (i&atom['phase']).bit_count()%2 else 1)
assert all(out[x]==target.get(x,0) for x in set(out)|set(target))
# Actual candidate attains beta, not a supplied target.
sol=json.load(open(sys.argv[3]));x=sol['word'];assert len(x)==N and all(q in (0,1) for q in x)
assert sum(x)==cert['min_W']==13494 and [i for i,r in enumerate(R) if sum(x[j] for j in r)%2==0]==[12526,31300]
assert 6*sum(x)-2*N==cert['beta_4Q']==324
print(json.dumps({'exact_coefficients_checked':len(set(out)|set(target)),'positive_atoms':len(cert['atoms']),'max_rank':cert['max_indicator_rank'],'beta_4Q':cert['beta_4Q'],'raw_attainment_W':sum(x),'scope':'exact raw chart and rational Fourier sum only; no LP or factor solver'}))
