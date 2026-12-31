import sys,json,itertools,hashlib
from pathlib import Path
C=itertools.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 A=[list(r)for r in A];n=len(A);last=1;sg=1
 for i in range(n-1):
  h=next((j for j in range(i,n)if A[j][i]),None)
  if h is None:return 0
  if h!=i:A[i],A[h]=A[h],A[i];sg=-sg
  p=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    q=A[j][k]*p-A[j][i]*A[i][k];assert q%last==0;A[j][k]=q//last
   A[j][i]=0
  last=p
 return sg*A[-1][-1]
def verify(R):
 checks=0;facet_checks=0;circs=0;N=[]
 for r in R:
  d,n,P=r['d'],r['n'],r['P'];assert len(P)==n and all(len(p)==d-1 for p in P)
  A=[[1,*p,dot(p,p)]for p in P];D={J:det([A[i]for i in J])for J in C(range(n),d+1)}
  assert all(D.values())and len(D)==r['checked_bases'];checks+=len(D)
  def sign(J):
   x=D[tuple(sorted(J))];return (1 if x>0 else -1)*(-1)**sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))
  def edge(V):
   nonlocal facet_checks
   for F in C(V,d):
    if 0 not in F or 1 not in F:continue
    z=[sign(F+(j,))for j in V if j not in F];facet_checks+=len(z)
    if z and len(set(z))==1:return True
   return False
  assert not edge(list(range(n)))
  R0=[w for w in range(2,n)if edge([j for j in range(n)if j!=w])]
  assert R0==r['repair'] and len(R0)==(d if n==d+2 else d-1)
  S0=[]
  for W in C(range(2,n),d):
   J=(0,1)+W;v=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(d+2)];circs+=1
   assert all(sum(x*A[j][k]for j,x in zip(J,v))==0 for k in range(d+1))
   if (v[0]>0)==(v[1]>0) and all((q>0)!=(v[0]>0)for q in v[2:]):S0.append(list(W))
  assert S0==r['supports'];N.append([d,n,len(R0),len(S0)])
 return dict(banks=len(R),basis_determinants=checks,facet_power_signs=facet_checks,circuit_equalities=circs,results=N)
raw=Path(sys.argv[1]).read_bytes()if len(sys.argv)>1 and not sys.argv[1].startswith('[')else sys.argv[1].encode()
assert len(raw)==5020 and hashlib.sha256(raw).hexdigest()=='8d9df779f95a6eecebc8df24e6cc235efd5294805d4c8fa88a09dd24a32cf9d9'
print('PASS',json.dumps(verify(json.loads(raw)),separators=(',',':'),sort_keys=True))
