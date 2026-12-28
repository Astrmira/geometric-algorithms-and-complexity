# Fixed actual latent formula control: mixed-integer acquisition of a verified strong renamable-Horn backdoor.
# MILP optimality is not a generic polynomial acquisition; exact branch verifier only at measured small k.
import sys,json,itertools,collections,hashlib
import numpy as np
from scipy.optimize import milp,Bounds,LinearConstraint
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));C=D['clauses'];n=D['stats']['latent_boolean_variables'];m=len(C)
pairs=[(p,q) for c in C for p,q in itertools.combinations(c,2)];A=lil_matrix((len(pairs),2*n));ub=np.ones(len(pairs))
for j,(p,q) in enumerate(pairs):
 for l in [p,q]:
  i=abs(l)-1
  if l>0:A[j,i]+=1
  else:A[j,i]-=1;ub[j]-=1
  A[j,n+i]-=1
o=milp(c=np.array([0]*n+[1]*n,float),integrality=np.ones(2*n),bounds=Bounds(0,1),constraints=LinearConstraint(A.tocsr(),-np.inf,ub),options={'time_limit':35})
out={'raw_sha256':D['raw_sha256'],'vars':n,'clauses':m,'MILP_status':o.status,'MILP_optimal':bool(o.success),'dual_bound':getattr(o,'mip_dual_bound',None),'gap':getattr(o,'mip_gap',None)}
if o.x is not None:
 G={i+1:int(o.x[i]>.5) for i in range(n)};B={i+1 for i in range(n) if o.x[n+i]>.5};out.update(backdoor=sorted(B),gauge=G,k=len(B))
 for c in C:assert sum((l>0)==bool(G[abs(l)]) for l in c if abs(l) not in B)<=1
 # Horn least-model closure, after assignment to every backdoor variable.
 def horn(ass):
  rules=[]
  for c in C:
   if any(abs(l) in B and bool(ass[abs(l)])==(l>0) for l in c):continue
   neg=[];head=None
   for l in c:
    v=abs(l)
    if v in B:continue
    if (l>0)==bool(G[v]):assert head is None;head=v
    else:neg.append(v)
   rules.append((neg,head))
  reached=set();change=True
  while change:
   change=False
   for neg,head in rules:
    if all(v in reached for v in neg):
     if head is None:return None
     if head not in reached:reached.add(head);change=True
  x={**ass,**{i:int((i in reached)==bool(G[i])) for i in range(1,n+1) if i not in B}}
  assert all(any(bool(x[abs(l)])==(l>0) for l in c) for c in C);return x
 if len(B)<=18:
  tested=0;ans=None
  for a in itertools.product((0,1),repeat=len(B)):
   tested+=1;ans=horn(dict(zip(sorted(B),a)))
   if ans is not None:break
  out.update(branches=tested,decision='exact_YES' if ans is not None else 'exact_NO',assignment=ans)
 else:out['decision']='branch_cap_UNKNOWN'
else:out['decision']='no_backdoor_found_UNKNOWN'
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k not in ('gauge','assignment','backdoor')})
