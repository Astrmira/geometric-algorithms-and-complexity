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
signs=[(1,0,0,0)]+[(1,3*a,3*b,3*c)for a,b,c in itertools.product((-1,1),repeat=3)];records=[]
for rd in range(20):
 C={};hist=collections.Counter();rhist=collections.Counter();ambiguity=0;none=0;forced_sel=0;forced_unsel=0
 for v,owner in enumerate(adj):
  ds=[M[v]]
  for i,j in owner:
   a=dict(M[i]);sub(a,M[j]);ds.append(a)
  cols=set().union(*(set(a)for a in ds));V={}
  for k in cols:ins(V,{i:a[k]for i,a in enumerate(ds)if k in a})
  rhist[len(V)]+=1
  S=[s for s in signs if not reduce({i:F(v)for i,v in enumerate(s)if v},V)];hist[len(S)]+=1
  if not S:none+=1
  if S==[(1,0,0,0)]:forced_sel+=1
  if S and (1,0,0,0) not in S:forced_unsel+=1
  Ws={tuple(w*s[1]//9 for w in s[1:]) for s in S if s[1]!=0}
  if len(Ws)>=2:ambiguity+=1
  SB={}
  for s in S:ins(SB,{i:F(v)for i,v in enumerate(s)if v})
  K,z=chart(SB,4)
  for j in range(z):
   a={}
   for i,m in enumerate(K):
    c=m.get(j,0)
    if c:sub(a,ds[i],-c)
   ins(C,a)
 zero=sum(all(not M[i] for i in r)for r in R)
 r={'round':rd,'dimension':d,'owner_difference_image_rank_histogram':dict(rhist),'allowed_sign_line_count_histogram':dict(hist),'ambiguous_materials':ambiguity,'no_allowed_line_materials':none,'forced_selected_only':forced_sel,'forced_unselected_only':forced_unsel,'affine_linear_rank_drop':len(C),'identically_zero_rows':zero}
 records.append(r);print(r,flush=True)
 if zero or none or not C:break
 K,d=chart(C,d);M=comp(M,K)
 for row in R:
  a={}
  for v in row:sub(a,M[v],-1)
  assert not a
out={'scope':'exact rational real-nullspace nine-projective-line owner-star necessary saturation for exact target; zero row excludes all exact targets, fixed residual ambiguity only conditional','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'records':records}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
