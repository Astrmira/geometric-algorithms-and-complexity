import sys,json,collections,hashlib,heapq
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

# Complete candidate scan rank-one rowwise affine-normal reflections on actual real normal chart.
# Rows with repeated or collinear normals are handled conservatively: if a candidate touches
# such row test is skipped unless unique distinct pair with multiplicity one; never overclaim completeness there.
key=lambda a:tuple(sorted(a.items()))
def direction(a,b):
 v=dict(a);sub(v,b)
 if not v:return None
 c=v[min(v)];return key({k:x/c for k,x in v.items()})
K={};rr=[]
for row in R:
 N0=tuple(sorted(key(M[i]) for i in row))
 if N0 not in K:K[N0]=len(rr);rr.append([dict(t)for t in N0])
DIRE={}
for i,r in enumerate(rr):
 for a,b in itertools.combinations(range(3),2):
  f=direction(r[a],r[b])
  if f is not None:DIRE.setdefault(f,{}).setdefault(i,[]).append((a,b))
cover=set();found=[];skipped=0
for f,rs in DIRE.items():
 if any(len(p)!=1 for p in rs.values()):
  skipped+=1;continue
 Bc={}
 # affine equation f(v)=1 represented as constant -1 and homogeneous normal f.
 a=dict(f);a[-1]=F(-1);ins(Bc,a)
 for i,r in enumerate(rr):
  if i in rs:
   a,b=rs[i][0];c=3-a-b;normals=[r[c]]
  else:normals=r
  for a in normals:ins(Bc,a)
  if -1 in Bc:break
 if -1 in Bc:continue
 # exact backsolve all free coords to zero, with constant coordinate value1.
 v={}
 for i in range(d):
  if i in Bc:v[i]=-sum(c*(F(1)if j==-1 else v.get(j,0))for j,c in Bc[i].items()if j!=i)
  else:v[i]=F(0)
 dot=lambda a:sum(c*v.get(j,F(0))for j,c in a.items())
 assert dot(dict(f))==1
 moved=[]
 for i,r in enumerate(rr):
  T=[]
  for a in r:
   z=dict(a);sub(z,dict(f),2*dot(a));T.append(key(z))
  assert sorted(T)==sorted(map(key,r))
  if T!=list(map(key,r)):moved.append(i)
 cover.update(moved);found.append({'direction':[(j,str(c))for j,c in f],'moved_groups':moved,'v':[(j,str(c))for j,c in v.items()if c]})
t0=1
while any(sum(F(c)*t0**j for j,c in q['v'])==0 for q in found):t0+=1
mode_sets=[set(range(3))for _ in rr]
for q in found:
 f=tuple((j,F(c))for j,c in q['direction']);c0=sum(F(c)*t0**j for j,c in q['v']);assert c0
 for i in q['moved_groups']:
  r=rr[i];p=DIRE[f][i];assert len(p)==1
  a,b=p[0];z=dict(r[a]);sub(z,r[b]);c=z[min(z)]/dict(f)[min(z)]
  # If selected a, f(h)=3/(2c), if selected b negative. Third gives zero.
  if c0/c<0:mode_sets[i].discard(a)
  else:mode_sets[i].discard(b)
res={'scope':'exact rank-one real row-normal multiset reflection synthesis, candidate scans excluding multiple parallel pair cases; fixed actual control','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'real_dimension':d,'distinct_groups':len(rr),'candidate_directions':len(DIRE),'skipped_multiple_parallel_pair_cases':skipped,'verified_reflections':len(found),'covered_groups':len(cover),'moment_curve_parameter':t0,'remaining_mode_histogram':dict(collections.Counter(map(len,mode_sets))),'reflections':found,'remaining_group_modes':[sorted(a)for a in mode_sets]}
print({k:v for k,v in res.items()if k!='reflections'},flush=True);open(sys.argv[2],'w').write(json.dumps(res,indent=2)+'\n')
