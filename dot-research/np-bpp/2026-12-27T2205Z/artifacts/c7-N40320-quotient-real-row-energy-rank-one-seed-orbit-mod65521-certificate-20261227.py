#!/usr/bin/env python3
"""Exact fixed quotient row-energy invariant diagnostic over rational basis and mod65521.
Usage: python script.py FINAL_QUOTIENT_MAP_JSON MAP_MANIFEST_JSON
Map is the already verified raw-only 1680 x 24 quotient; no source labels.
"""
import json,hashlib,collections,time,math,sys
from fractions import Fraction as F
import numpy as np
t0=time.time()
mb=open(sys.argv[1],'rb').read();manifest=json.load(open(sys.argv[2]))
assert hashlib.sha256(mb).hexdigest()==manifest['sha256'];m=json.loads(mb);R=m['quotient_rows'];n=len(R)
assert n==1680
adj=[[] for _ in R]
for i,row in enumerate(R):
 assert len(set(row))==3
 for v in row:adj[v].append(i)
assert all(len(x)==3 for x in adj)
groups=collections.defaultdict(list)
for i,x in enumerate(adj):groups[tuple(x)].append(i)
classes=sorted((list(v) for v in groups.values() if len(v)>1),key=lambda v:v[0])
assert all(len(x)<=3 for x in classes)
peel=sum(len(x)-1 for x in classes)
piv={}
for row in R:
 d={v:F(1) for v in row}
 while d:
  k=min(d); z=d[k]
  if k not in piv:
   piv[k]={j:c/z for j,c in d.items()};break
  for j,c in piv[k].items():
   y=d.get(j,F(0))-z*c
   if y:d[j]=y
   else:d.pop(j,None)
free=[v for v in range(n) if v not in piv];d0=len(free)
assert d0==448
basis={v:{k:F(1)} for k,v in enumerate(free)}
for v in sorted(piv,reverse=True):
 q={}
 for w,c in piv[v].items():
  if w==v:continue
  for i,y in basis[w].items():
   z=q.get(i,F(0))-c*y
   if z:q[i]=z
   else:q.pop(i,None)
 basis[v]=q
# Exact orthogonal projection off identical-column zero-sum modes.
for cl in classes:
 z={}
 for v in cl:
  for j,c in basis[v].items():
   x=z.get(j,F(0))+c/len(cl)
   if x:z[j]=x
   else:z.pop(j,None)
 for v in cl:basis[v]=dict(z)
for row in R:
 d={}
 for v in row:
  for j,c in basis[v].items():
   y=d.get(j,F(0))+c
   if y:d[j]=y
   else:d.pop(j,None)
 assert not d
active=[v for v in range(n) if basis[v]]
rank_expected=d0-peel
def col_pivots(M,p):
 M=M.copy(); rows,cols=M.shape;k=0;piv=[]
 for j in range(cols):
  nz=np.flatnonzero(M[k:,j])
  if not len(nz):continue
  i=k+int(nz[0]);M[[k,i]]=M[[i,k]]
  M[k,j:]=(M[k,j:]*pow(int(M[k,j]),-1,p))%p
  if k+1<rows:
   factor=M[k+1:,j].copy();M[k+1:,j:]=(M[k+1:,j:]-factor[:,None]*M[k,j:])%p
  piv.append(j);k+=1
  if k==rows:break
 return piv
def invmod(A,p):
 d=len(A);M=np.concatenate([A.copy(),np.eye(d,dtype=np.int64)],axis=1)
 for j in range(d):
  nz=np.flatnonzero(M[j:,j])
  if not len(nz):return None
  i=j+int(nz[0]);M[[j,i]]=M[[i,j]]
  M[j]=(M[j]*pow(int(M[j,j]),-1,p))%p
  f=M[:,j].copy();f[j]=0;M=(M-f[:,None]*M[j,:])%p
 assert np.array_equal(M[:,:d],np.eye(d,dtype=np.int64))
 return M[:,d:]
prime=65521
assert all(prime%k for k in range(2,int(math.sqrt(prime))+1))
A=np.zeros((n,d0),dtype=np.int64)
for v,q in basis.items():
 for j,c in q.items(): A[v,j]=c.numerator*pow(c.denominator,-1,prime)%prime
cs=col_pivots(A,prime);assert len(cs)==rank_expected
B=A[:,cs]
G=B.T@B%prime;Gi=invmod(G,prime);assert Gi is not None
assert np.array_equal(G@Gi%prime,np.eye(rank_expected,dtype=np.int64))
C=Gi@B.T%prime
lookup={v:tuple(cl) for cl in classes for v in cl}
seedr=None; seedv=None
for r,row in enumerate(R):
 if any(v in lookup and sum(w in lookup[v] for w in row)>=2 for v in row):
  nz=[v for v in row if basis[v] and np.any(B[v])]
  if nz:seedr=r;seedv=min(nz);break
assert seedr is not None
u=C[:,seedv]
h=B@u%prime
RR=np.asarray(R,dtype=np.int64)
orbit=(C[:,RR[:,0]]*h[RR[:,0]]+C[:,RR[:,1]]*h[RR[:,1]]+C[:,RR[:,2]]*h[RR[:,2]])%prime
orbit_mat=np.column_stack([u,orbit])
witness_idx=col_pivots(orbit_mat,prime)
act=set(active);components=[];spanning=[]
while act:
 start=min(act);act.remove(start);queue=[start]
 for v in queue:
  ph=B@C[:,v]%prime
  nbr=sorted(w for w in act if ph[w]!=0)
  for w in nbr:
   act.remove(w);queue.append(w);spanning.append([v,w,int(ph[w])])
 components.append(queue)
res=dict(n=n,raw_N=40320,map_sha256=hashlib.sha256(mb).hexdigest(),rank_exact=d0,identical_classes=collections.Counter(map(len,classes)),peeled_dimension=peel,residual_dimension=rank_expected,exact_residual_basis_checked=True,modulus=prime,mod_basis_pivots=cs,gram_inverse_verified=True,seed_row=seedr,seed_row_variables=R[seedr],seed_variable=seedv,seed_actual_rank_one=True,seed_nonzero_mod=True,first_step_orbit_rank=len(witness_idx),first_step_orbit_witness_indices=witness_idx,orbit_seed_index_convention='0 seed; index k>0 Q_(k-1) seed',range_graph_mod_components=[len(c) for c in components],exact_active_variables=len(active),exact_zero_variables=n-len(active),seed_mod_inner_product_nonzeros=int(np.count_nonzero(h)),range_spanning_witness_count=len(spanning),runtime_seconds=time.time()-t0)
print(json.dumps(res,sort_keys=True))
