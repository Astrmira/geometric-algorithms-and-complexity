# Measured baseline/combinatorial cost comparator and restricted MILP only, no generic claim.
import json,sys,collections,itertools,hashlib
import numpy as np
from scipy.optimize import milp,Bounds,LinearConstraint
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));C=D['clauses'];n=D['stats']['latent_boolean_variables'];m=len(C);cnt=collections.Counter(i for c in C for i in c)
x={i:int(cnt[i]>=cnt[-i]) for i in range(1,n+1)}
t=lambda l:bool(x[abs(l)])==(l>0)
U=[j for j,c in enumerate(C) if not any(t(i) for i in c)];cover=collections.defaultdict(set)
for j in U:
 for i in C[j]:cover[abs(i)].add(j)
V=sorted(cover);free=set(range(1,n+1))-set(V);risk=[j for j,c in enumerate(C) if j not in U and not any(t(i) and abs(i) in free for i in c)]
owner=collections.Counter()
for j in risk:
 i=min((abs(i) for i in C[j] if t(i)),key=lambda i:(owner[i]/len(cover[i]),owner[i],i));owner[i]+=1
# Maximum weight matching encoded as finite integer matching control; ordinary graph matching suffices.
# Each edge/singleton assigns one or two initially unsatisfied clauses to a selected variable.
items=[]
for i in V:
 for k in range(1,len(cover[i])+1):
  for c in itertools.combinations(sorted(cover[i]),k):
   gain=len(c)-owner[i]
   if gain>0:items.append((i,c,gain))
if items:
 A=lil_matrix((len(U),len(items)),dtype=float);ui={c:j for j,c in enumerate(U)}
 for k,(i,cs,g) in enumerate(items):
  for j in cs:A[ui[j],k]=1
 o=milp(c=-np.array([g for i,c,g in items],float),integrality=np.ones(len(items)),bounds=Bounds(0,1),constraints=LinearConstraint(A.tocsr(),-np.inf,1),options={'time_limit':20});assert o.success
 picked=[items[i] for i,v in enumerate(o.x) if v>.5]
else:picked=[]
flip=set(i for i,c,g in picked);z={i:v^(i in flip) for i,v in x.items()};loss=sum(not any(bool(z[abs(l)])==(l>0) for l in c) for c in C);uncovered=sum(not any(j in cover[i] for i in flip) for j in U);bound=uncovered+sum(owner[i] for i in flip);assert loss<=bound
# Restricted exact MILP control: all noncandidate truth values fixed. One private penalty per clause.
idx={i:j for j,i in enumerate(V)};A=lil_matrix((m,len(V)+m),dtype=float);lb=np.ones(m)
for j,c in enumerate(C):
 A[j,len(V)+j]=1
 for l in c:
  i=abs(l)
  if i in idx:
   if t(l):lb[j]-=1;A[j,idx[i]]-=1
   else:A[j,idx[i]]+=1
  elif t(l):lb[j]-=1
o=milp(c=np.array([0]*len(V)+[1]*m,float),integrality=np.ones(len(V)+m),bounds=Bounds(0,1),constraints=LinearConstraint(A.tocsr(),lb,np.inf),options={'time_limit':30})
out={'raw_sha256':D['raw_sha256'],'source_vars':n,'clauses':m,'baseline_unsat':len(U),'candidate_flips':len(V),'candidate_cover_hist':dict(collections.Counter(map(len,cover.values()))),'risky_owner_clauses':len(risk),'matching_items':len(items),'matching_flips':len(flip),'matching_loss':loss,'matching_safe_bound':bound,'restricted_MILP_status':o.status,'restricted_MILP_optimal':bool(o.success)}
if o.x is not None:
 flip2={i for i,j in idx.items() if o.x[j]>.5};z={i:v^(i in flip2) for i,v in x.items()};loss2=sum(not any(bool(z[abs(l)])==(l>0) for l in c) for c in C);out.update(restricted_loss=loss2,restricted_flips=len(flip2),restricted_assignment=z)
 if o.success:assert abs(loss2-o.fun)<1e-6
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='restricted_assignment'})
