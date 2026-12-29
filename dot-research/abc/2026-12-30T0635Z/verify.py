from pathlib import Path
BASE=Path(__file__).resolve().parent
import json
DATA=json.loads((BASE/'witness.json').read_text())
from fractions import Fraction as F
from math import lcm
from itertools import combinations
from collections import Counter
import json,base64,zlib,hashlib
m=60;den=DATA['denominator'];circle=[]
for k in DATA['halfangle_numerators']:
 t=F(k,den);circle.append(((1-t*t)/(1+t*t),2*t/(1+t*t)))
U=[]
for q in range(4):
 for c,s in circle:
  for _ in range(q):c,s=-s,c
  U.append((F(3,5)*c,F(3,5)*s,F(4,5)*(c*c-s*s),F(8,5)*c*s))
assert len(U)==60 and len(set(U))==60 and all(sum(x[k] for x in U)==0 for k in range(4))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
V=[]
for u,v in zip(U,DATA['ambient_integer_vectors']):
 w=tuple(F(x,den) for x in v);z=dot(w,u)
 v=tuple(x-z*y for x,y in zip(w,u));assert dot(u,v)==0 and any(v)
 V.append(v)
assert all(dot(u,u)==1 for u in U)
def introw(P):
 d=lcm(*(p.denominator for p in P));return [int(p*d) for p in P]
H=[introw((F(1),)+u) for u in U];T=[introw(v) for v in V]
def det(M):
 M=[r[:] for r in M];n=len(M);prev=1;sgn=1
 for k in range(n-1):
  p=next((i for i in range(k,n) if M[i][k]),None)
  if p is None:return 0
  if p!=k:M[p],M[k]=M[k],M[p];sgn=-sgn
  d=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    a=M[i][j]*d-M[i][k]*M[k][j];assert a%prev==0;M[i][j]=a//prev
   M[i][k]=0
  prev=d
 return sgn*M[-1][-1]
assert det([H[i] for i in range(5)])!=0
es=[(i,(i+1)%m) for i in range(m)]
FS=sorted({tuple(sorted(e+f)) for i,e in enumerate(es) for f in es[i+1:] if len(set(e+f))==4})
assert len(FS)==m*(m-3)//2
def support_normal(rows,allrows):
 N=[(-1)**j*det([r[:j]+r[j+1:] for r in rows]) for j in range(5)]
 if not any(N):return None,None
 vals=[dot(N,x) for x in allrows]
 if max(vals)>0:
  if min(vals)<0:return None,None
  N=[-x for x in N];vals=[-x for x in vals]
 return N,vals
clauses=[];signs=[]
for f in FS:
 N,vals=support_normal([H[i] for i in f],H)
 assert N is not None and sum(x==0 for x in vals)==4 and max(vals)==0
 sig=[dot(N[1:],T[i])>0 for i in f]
 assert all(dot(N[1:],T[i]) for i in f)
 signs.append(sig)
 # Clause satisfying literals: x positive if forbidden clone is -, negative otherwise.
 clauses.append((sum(1<<i for i,z in zip(f,sig) if not z),sum(1<<i for i,z in zip(f,sig) if z)))
C=Counter();C['exact_old_facets']=len(FS);C['nonzero_tangent_signs']=4*len(FS)
print('exact clauses',len(clauses),flush=True)
def split(u,v,e):
 w=tuple(e*x for x in v);r=dot(w,w)
 return [tuple(((1-r)*x+2*s*y)/(1+r) for x,y in zip(u,w)) for s in (-1,1)]
ep=F(1,2**24)
for trial in range(10):
 P=[p for u,v in zip(U,V) for p in split(u,v,ep)]
 assert len(set(P))==120 and all(dot(p,p)==1 for p in P)
 PH=[introw((F(1),)+p) for p in P];ok=True
 for f,sig in zip(FS,signs):
  v=[2*i+int(z) for i,z in zip(f,sig)]
  N,vals=support_normal([PH[i] for i in v],PH)
  if N is None or sum(x==0 for x in vals)!=4:ok=False;break
 if ok:break
 ep/=16
else:raise AssertionError('lift verification')
C['literal_strict_refined_facets']=len(FS);C['epsilon_retries']=trial
print('all lifted facets exact at epsilon',ep,flush=True)

meta=json.loads((BASE/'resolution-meta.json').read_text())
raw=zlib.decompress(base64.b64decode((BASE/'resolution.b64').read_text().strip()))
assert hashlib.sha256(raw).hexdigest()==meta['proof_sha256']
rr=clauses.copy();proof=json.loads(raw)
assert len(proof)==meta['stats']['compact_resolution_steps']
for a,b,x in proof:
 assert 0<=a<len(rr) and 0<=b<len(rr) and 0<=x<m
 p,q=rr[a];r,s=rr[b];bit=1<<x
 assert (p&bit and s&bit) or (q&bit and r&bit)
 P=(p|r)&~bit;Q=(q|s)&~bit;assert not P&Q
 rr.append((P,Q));C['independent_resolution_checks']+=1
assert rr[-1]==(0,0)
assert [ep.numerator,ep.denominator]==meta['epsilon']
print(json.dumps(C,indent=2,sort_keys=True))
print('verified resolution refutation')

