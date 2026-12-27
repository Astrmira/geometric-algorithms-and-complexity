#!/usr/bin/env python3
"""Fixed actual quotient exact pair-recourse/retained weighted operator diagnostic.
Usage: python script.py FINAL_QUOTIENT_MAP_JSON MAP_MANIFEST_JSON
No source labels, no spectral or threshold retuning.
"""
import json,hashlib,collections,time,math,sys
from fractions import Fraction as F
import numpy as np
t0=time.time();mb=open(sys.argv[1],'rb').read()
manifest=json.load(open(sys.argv[2]));assert hashlib.sha256(mb).hexdigest()==manifest['sha256']
R=json.loads(mb)['quotient_rows'];n=len(R);assert n==1680
adj=[[] for _ in R]
for r,row in enumerate(R):
 assert len(set(row))==3
 for v in row:adj[v].append(r)
assert all(len(x)==3 for x in adj)
groups=collections.defaultdict(list)
for i,x in enumerate(adj):groups[tuple(x)].append(i)
pairs=sorted([tuple(v) for v in groups.values() if len(v)==2]);assert all(len(v)<=2 for v in groups.values())
paired={x for p in pairs for x in p};single=set(range(n))-paired
parents={v:v for v in single}
def find(x):
 while parents[x]!=x:
  parents[x]=parents[parents[x]];x=parents[x]
 return x
def union(x,y):
 x,y=find(x),find(y)
 if x!=y:parents[max(x,y)]=min(x,y)
removed=set();owner_lists=[]
for p,q in pairs:
 assert adj[p]==adj[q] and len(adj[p])==3
 owners=[]
 for r in adj[p]:
  assert r not in removed;removed.add(r)
  row=R[r];assert p in row and q in row
  o=[v for v in row if v not in (p,q)]
  assert len(o)==1 and o[0] in single
  owners.append(o[0])
 assert len(set(owners))==3
 for o in owners[1:]:union(owners[0],o)
 owner_lists.append(owners)
ret=[r for r in range(n) if r not in removed]
assert all(v in single for r in ret for v in R[r])
aliases=collections.defaultdict(list)
for v in sorted(single):aliases[find(v)].append(v)
anchored=sorted({find(v) for r in ret for v in R[r]});unanchored=sorted(set(aliases)-set(anchored))
ids={a:i for i,a in enumerate(anchored)}
C=[[ids[find(v)] for v in R[r]] for r in ret];nr=len(C);nv=len(ids)
weights=collections.Counter(v for row in C for v in row);assert len(weights)==nv
weight=np.array([weights[i] for i in range(nv)],dtype=np.int64);assert weight.sum()==3*nr
piv={}
for row in C:
 d={j:F(w) for j,w in collections.Counter(row).items()}
 while d:
  k=min(d);z=d[k]
  if k not in piv:
   piv[k]={i:x/z for i,x in d.items()};break
  for j,x in piv[k].items():
   y=d.get(j,F(0))-z*x
   if y:d[j]=y
   else:d.pop(j,None)
free=[j for j in range(nv) if j not in piv];d=len(free)
basis={v:{i:F(1)} for i,v in enumerate(free)}
for v in sorted(piv,reverse=True):
 out={}
 for j,c in piv[v].items():
  if j==v:continue
  for i,x in basis[j].items():
   y=out.get(i,F(0))-c*x
   if y:out[i]=y
   else:out.pop(i,None)
 basis[v]=out
for row in C:
 out={}
 for v in row:
  for j,x in basis[v].items():
   y=out.get(j,F(0))+x
   if y:out[j]=y
   else:out.pop(j,None)
 assert not out
def rank_rows(vs):
 pp={}
 for row in vs:
  dd=dict(row)
  while dd:
   k=min(dd);a=dd[k]
   if k not in pp:
    pp[k]={j:x/a for j,x in dd.items()};break
   for j,x in pp[k].items():
    b=dd.get(j,F(0))-a*x
    if b:dd[j]=b
    else:dd.pop(j,None)
 return len(pp)
rrank=[rank_rows([basis[v] for v in row]) for row in C];assert max(rrank)<=2
prime=65521
assert all(prime%p for p in range(2,int(math.sqrt(prime))+1))
B=np.zeros((nv,d),dtype=np.int64)
for v,q in basis.items():
 for j,x in q.items():B[v,j]=x.numerator*pow(x.denominator,-1,prime)%prime
def invmod(A,p):
 k=len(A);M=np.concatenate([A.copy(),np.eye(k,dtype=np.int64)],axis=1)
 for j in range(k):
  nz=np.flatnonzero(M[j:,j])
  if not len(nz):return None
  i=j+int(nz[0]);M[[j,i]]=M[[i,j]]
  M[j]=(M[j]*pow(int(M[j,j]),-1,p))%p
  f=M[:,j].copy();f[j]=0;M=(M-f[:,None]*M[j,:])%p
 assert np.array_equal(M[:,:k],np.eye(k,dtype=np.int64))
 return M[:,k:]
G=B.T@(weight[:,None]*B)%prime;Gi=invmod(G,prime);assert Gi is not None
assert np.array_equal(G@Gi%prime,np.eye(d,dtype=np.int64))
U=Gi@B.T%prime
seedrank=1 if 1 in rrank else 2
seed=next(i for i,r in enumerate(rrank) if r==seedrank)
seedcols=[]
for v in sorted(set(C[seed])):
 if not np.any(U[:,v]):continue
 if not seedcols:seedcols.append(v)
 elif seedrank==2 and len(seedcols)==1:
  a=U[:,seedcols[0]];b=U[:,v];k=int(np.flatnonzero(a)[0])
  if np.any((a[k]*b-b[k]*a)%prime):seedcols.append(v)
assert len(seedcols)==seedrank
CC=np.asarray(C,dtype=np.int64)
orbit=[U[:,v] for v in seedcols]
for v in seedcols:
 y=B@U[:,v]%prime
 T=(U[:,CC[:,0]]*y[CC[:,0]]+U[:,CC[:,1]]*y[CC[:,1]]+U[:,CC[:,2]]*y[CC[:,2]])%prime
 orbit.extend(T[:,i] for i in range(nr))
O=np.column_stack(orbit)
def col_pivots(M,p):
 M=M.copy();rows,cols=M.shape;k=0;piv=[]
 for j in range(cols):
  nz=np.flatnonzero(M[k:,j])
  if not len(nz):continue
  i=k+int(nz[0]);M[[k,i]]=M[[i,k]]
  M[k,j:]=(M[k,j:]*pow(int(M[k,j]),-1,p))%p
  if k+1<rows:
   f=M[k+1:,j].copy();M[k+1:,j:]=(M[k+1:,j:]-f[:,None]*M[k,j:])%p
  piv.append(j);k+=1
  if k==rows:break
 return piv
op=col_pivots(O,prime)
active={i for i in range(nv) if basis[i]};rem=set(active);components=[]
while rem:
 s=min(rem);rem.remove(s);q=[s]
 for v in q:
  g=B@U[:,v]%prime
  nxt=sorted(w for w in rem if g[w]!=0)
  for w in nxt:rem.remove(w);q.append(w)
 components.append(len(q))
res=dict(map_sha256=hashlib.sha256(mb).hexdigest(),n=n,pairs=len(pairs),removed_rows=len(removed),singleton_variables=len(single),alias_count=len(aliases),alias_size_hist=dict(collections.Counter(map(len,aliases.values()))),anchored_aliases=len(anchored),unanchored_aliases=len(unanchored),retained_rows=nr,retained_distinct_row_multisets=len(set(tuple(sorted(row)) for row in C)),retained_arity_hist=dict(collections.Counter(len(set(row)) for row in C)),retained_degree_hist=dict(collections.Counter(weight.tolist())),retained_real_rank=len(piv),retained_real_nullity=d,actual_row_form_rank_hist=dict(collections.Counter(rrank)),weighted_gram_inverse_verified=True,modulus=prime,seed_rank=seedrank,seed_retained_index=seed,seed_actual_old_row_id=ret[seed],seed_alias_ids=C[seed],seed_original_variables=R[ret[seed]],seed_coeff_alias_ids=seedcols,first_step_orbit_rank=len(op),first_step_orbit_indices=op,orbit_index_convention='first seed_rank columns are seed readouts; then for each seed in order all retained actual row operators in retained order',active_aliases=len(active),zero_aliases=nv-len(active),range_graph_mod_components=components,runtime_seconds=time.time()-t0)
print(json.dumps(res,sort_keys=True))
