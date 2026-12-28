# Exact rational sign-line owner image saturation. Fixed actual math control only.
import json,sys,hashlib,collections,itertools
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];n=len(R)
def add(a,k,c):
 z=a.get(k,0)+c
 if z:a[k]=z
 elif k in a:del a[k]
def sub(a,b,c=1):
 for k,v in b.items():add(a,k,-c*v)
def reduce(a,B):
 a=dict(a)
 while True:
  z=[k for k in a if k in B]
  if not z:return a
  j=max(z);sub(a,B[j],a[j])
def ins(B,a):
 a=reduce(a,B)
 if not a:return False
 k=max(a);x=a[k];B[k]={j:F(v,x) for j,v in a.items()};return True
def chart(B,d):
 M=[];free=[]
 for i in range(d):
  if i not in B:M.append({len(free):F(1)});free.append(i);continue
  a={}
  for k,c in B[i].items():
   if k!=i:sub(a,M[k],c)
  M.append(a)
 return M,len(free)
def comp(M,K):
 ret=[]
 for row in M:
  a={}
  for j,c in row.items():sub(a,K[j],-c)
  ret.append(a)
 return ret
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
B={}
for row in R:ins(B,{i:F(1)for i in row})
M,d=chart(B,n);print('initial exact real rank',len(B),'dimension',d,flush=True)
adj=[[]for _ in range(n)]
for r in R:
 for v in r:adj[v].append(tuple(i for i in r if i!=v))
assert all(len(a)==3 for a in adj)
signs=[(1,a,b)for a,b in itertools.product((-1,1),repeat=2)];records=[]
for rd in range(20):
 C={};hist=collections.Counter();rhist=collections.Counter()
 for owner in adj:
  ds=[]
  for i,j in owner:
   a=dict(M[i]);sub(a,M[j]);ds.append(a)
  cols=set().union(*(set(a)for a in ds));V={}
  for k in cols:ins(V,{i:a[k]for i,a in enumerate(ds)if k in a})
  rhist[len(V)]+=1
  S=[s for s in signs if not reduce({i:F(v)for i,v in enumerate(s)},V)];hist[len(S)]+=1
  if not S:L=[(1,0,0),(0,1,0),(0,0,1)]
  elif len(S)==1:
   s=S[0];L=[(-s[1],1,0),(-s[2],0,1)]
  elif len(S)==2:L=[cross(*S)]
  else:L=[]
  for l in L:
   a={}
   for j,c in enumerate(l):
    if c:sub(a,ds[j],-c)
   ins(C,a)
 zero=sum(all(not M[i] for i in r)for r in R)
 r={'round':rd,'dimension':d,'owner_difference_image_rank_histogram':dict(rhist),'allowed_sign_line_count_histogram':dict(hist),'ambiguous_materials':sum(v for k,v in hist.items()if k>=2),'affine_linear_rank_drop':len(C),'identically_zero_rows':zero}
 records.append(r);print(r,flush=True)
 if zero or not C:break
 K,d=chart(C,d);M=comp(M,K)
 for row in R:
  a={}
  for v in row:sub(a,M[v],-1)
  assert not a
out={'scope':'exact rational real-nullspace sign-line necessary saturation for exact target; zero row excludes all exact targets, fixed residual ambiguity only conditional','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'records':records}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
