from pathlib import Path
import json
DATA=json.loads(Path(__file__).with_name('witness.json').read_text())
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
# Resolution proof: proof[i]=(left,right,var) with all indices into original+earlier proof clauses.
orig=clauses.copy();proof=[]
def resolve(a,b,x):
 A,B=clauses[a],clauses[b];bit=1<<x
 if A[0]&bit and B[1]&bit:pass
 elif A[1]&bit and B[0]&bit:A,B=B,A
 else:raise AssertionError('wrong resolvent')
 pos=(A[0]|B[0])&~bit;neg=(A[1]|B[1])&~bit
 assert not pos&neg
 clauses.append((pos,neg));proof.append((a,b,x));return len(clauses)-1
def falsified(cid,known,vals):
 p,q=clauses[cid];return not ((p&vals)|(q&known&~vals)) and not ((p|q)&~known)
def unwind(cid,trail,known,vals):
 assert falsified(cid,known,vals)
 for x,reason in reversed(trail):
  bit=1<<x
  if (clauses[cid][0]|clauses[cid][1])&bit:
   cid=resolve(cid,reason,x)
  known&=~bit;vals&=~bit
  assert falsified(cid,known,vals)
 return cid
def dpll(known,vals,active):
 C['nodes']+=1;trail=[]
 while True:
  units=[];nactive=[]
  for cid in active:
   p,q=clauses[cid]
   if (p&vals)|(q&known&~vals):continue
   rem=(p|q)&~known
   if not rem:C['conflicts']+=1;return unwind(cid,trail,known,vals)
   if rem&(rem-1)==0:units.append((rem,bool(p&rem),cid))
   nactive.append(cid)
  active=nactive
  if not active:return None
  if not units:break
  for bit,sgn,cid in units:
   if known&bit:
    if bool(vals&bit)!=sgn:
     C['conflicting_units']+=1;return unwind(cid,trail,known,vals)
   else:
    # Other unit assignments in the same batch can never turn this clause's
    # already fixed false literals into true, so the reason is still unit.
    known|=bit
    if sgn:vals|=bit
    trail.append((bit.bit_length()-1,cid));C['unit_forces']+=1
 pos=[0]*m;neg=[0]*m
 for cid in active:
  p,q=clauses[cid];rem=(p|q)&~known;w=1<<(4-rem.bit_count())
  z=rem
  while z:
   bit=z&-z;z-=bit;i=bit.bit_length()-1
   if p&bit:pos[i]+=w
   else:neg[i]+=w
 i=max(range(m),key=lambda i:pos[i]+neg[i]);bit=1<<i
 assert not known&bit and pos[i]+neg[i]>0
 C['branch_nodes']+=1
 # Preferred branch first, but each must be refuted unless conflict independent of i.
 order=(1,0) if pos[i]>=neg[i] else (0,1);last=None
 for sg in order:
  child=dpll(known|bit,vals|(bit if sg else 0),active)
  if child is None:return None
  if not (clauses[child][0]|clauses[child][1])&bit:
   C['branch_independent_conflicts']+=1;return unwind(child,trail,known,vals)
  if last is None:last=child
  else:
   jid=resolve(last,child,i);return unwind(jid,trail,known,vals)
 raise AssertionError
root=dpll(0,0,list(range(len(orig))))
assert root is not None and clauses[root]==(0,0)
C['raw_resolution_steps']=len(proof)
# Retain only ancestors of root and renumber, yielding compact independent certificate.
used=set();stack=[root]
while stack:
 i=stack.pop()
 if i<len(orig) or i in used:continue
 used.add(i);a,b,x=proof[i-len(orig)];stack.extend((a,b))
index={i:i for i in range(len(orig))};compact=[]
for i in sorted(used):
 a,b,x=proof[i-len(orig)];index[i]=len(orig)+len(compact);compact.append((index[a],index[b],x))
assert index[root]==len(orig)+len(compact)-1
C['compact_resolution_steps']=len(compact)
# independent resolution replay recomputes all clauses directly.
rr=orig.copy()
for a,b,x in compact:
 assert 0<=a<len(rr) and 0<=b<len(rr)
 p,q=rr[a];r,s=rr[b];bit=1<<x
 assert (p&bit and s&bit) or (q&bit and r&bit)
 P=(p|r)&~bit;Q=(q|s)&~bit;assert not P&Q;rr.append((P,Q));C['independent_resolution_checks']+=1
assert rr[-1]==(0,0)
raw=json.dumps(compact,separators=(',',':')).encode()
print(json.dumps({'stats':C,'epsilon':[ep.numerator,ep.denominator],'proof_sha256':hashlib.sha256(raw).hexdigest(),'proof_b64':base64.b64encode(zlib.compress(raw,9)).decode()},separators=(',',':')),flush=True)

