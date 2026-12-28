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
# Common fixed subspace of verified actual reflections from preceding exact replay.
import math,numpy as np
ref=json.load(open(sys.argv[3]));assert ref['raw_sha256']==hashlib.sha256(raw).hexdigest()
F0={};V0=[]
for u in ref['reflections']:
 f={j:F(c)for j,c in u['direction']};v={j:F(c)for j,c in u['v']};V0.append((f,v,u['moved_groups']))
 ins(F0,f)
assert all(sum(c*v.get(j,0)for j,c in f.items())==(1 if a==b else 0)for a,(f,_,_)in enumerate(V0)for b,(_,v,_)in enumerate(V0))
Kf,rd=chart(F0,d)
# All normal forms fixed by every acquired reflection are necessary binary-valued on F.
norms={key(a):a for r in rr for a in r};inv=[a for a in norms.values()if all(sum(c*v.get(j,0)for j,c in a.items())==0 for f,v,g in V0)]
forms=comp(inv,Kf);assert all(forms)
B0={};basis_forms=[]
for a in reversed(forms):
 if ins(B0,a):basis_forms.append(a)
assert len(B0)==rd
# express all invariant forms as combinations of independent fixed readouts
B={}
for i,row in enumerate(basis_forms):
 a=dict(row);w={i:F(1)}
 while a:
  j=max(a);c=a[j]
  if j in B:v,u=B[j];sub(a,v,c);sub(w,u,c)
  else:B[j]=({k:x/c for k,x in a.items()},{k:x/c for k,x in w.items()});break
coeff=[]
for a in forms:
 a=dict(a);w={}
 while a:
  k=max(a);c=a[k];v,u=B[k];sub(a,v,c);sub(w,u,-c)
 check={}
 for j,c in w.items():sub(check,basis_forms[j],-c)
 assert check==forms[len(coeff)]
 coeff.append(w)
# Exact integer filtering of all 2^rd possibilities, bit-vectorized.
assert rd<=26
test=[]
for c in coeff:
 D=math.lcm(*(v.denominator for v in c.values()))
 a={i:int(v*D)for i,v in c.items()}
 # basis singleton constraints tautological
 if len(a)==1 and list(a.values())[0]==D:continue
 test.append((D,a))
test.sort(key=lambda da:(len(da[1]),-da[0],tuple(sorted(da[1].items()))))
X=np.arange(1<<rd,dtype=np.uint32);steps=[]
for D,a in test:
 # exact signed 64-bit guard
 assert 4*sum(abs(v)for v in a.values())+2*D<2**62
 z=np.zeros(len(X),dtype=np.int64)
 for i,c in a.items():z+=((X>>i)&1).astype(np.int64)*(3*c)
 z-=sum(a.values())
 X=X[(z==2*D)|(z==-D)];steps.append(len(X))
 if not len(X):break
res={'scope':'exact raw common fixed subspace of verified rowwise real reflections; exhaustive invariant binary readout enumeration, NO only if none; survivor requires exact movement backfill','raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'real_dimension':d,'verified_reflection_count':len(V0),'independent_reflection_direction_rank':len(F0),'fixed_subspace_dimension':rd,'distinct_actual_invariant_normal_forms':len(inv),'fixed_readout_rank':len(B0),'nontrivial_invariant_checks':len(test),'candidate_count':1<<rd,'remaining_profile_counts':steps,'status':'NO'if not len(X)else'UNKNOWN_requires_backfill'}
print(res,flush=True);open(sys.argv[2],'w').write(json.dumps(res,indent=2)+'\n')
