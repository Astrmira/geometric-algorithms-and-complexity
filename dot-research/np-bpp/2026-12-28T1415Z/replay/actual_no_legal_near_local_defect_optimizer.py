# Scoped physical-neighborhood optimization around verified legal witness.
import json,sys,hashlib,collections,time
import numpy as np
from scipy.optimize import milp,LinearConstraint,Bounds
from scipy.sparse import coo_matrix
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
x=json.load(open(sys.argv[2]))['word'];assert len(x)==N and sum(x)<=N//3
adj=[[] for _ in R]
for j,r in enumerate(R):
 for i in r:adj[i].append(j)
bad=lambda x:{j for j,r in enumerate(R) if sum(x[i] for i in r)%2==0}
records=[]
for radius in (0,1,2,3):
 S=set(i for r in bad(x) for i in R[r])
 for _ in range(radius):S.update(i for j in {j for v in S for j in adj[v]} for i in R[j])
 S=sorted(S);ix={v:i for i,v in enumerate(S)};T=sorted({j for i in S for j in adj[i]});gt=len(T);m=len(S);num=m+2*gt
 if m>10000:break
 I=[];J=[];V=[];rhs=[]
 for k,r in enumerate(T):
  rhs.append(-(sum(x[i] for i in R[r])%2==0))
  for i in R[r]:
   if i in ix:I.append(k);J.append(ix[i]);V.append(1)
  I.extend([k,k]);J.extend([m+k,m+gt+k]);V.extend([-1,-2])
 for i,v in enumerate(S):I.append(gt);J.append(i);V.append(1-2*x[v])
 for i in range(m):I.append(gt+1);J.append(i);V.append(1)
 A=coo_matrix((V,(I,J)),shape=(gt+2,num)).tocsr();obj=np.r_[np.zeros(m),np.ones(gt),np.zeros(gt)]
 # Valid equality: sum flips - d - 2z = -old_defect.
 C=LinearConstraint(A,np.r_[rhs,-np.inf,0],np.r_[rhs,N//3-sum(x),min(256,m)])
 ans=milp(obj,integrality=np.ones(num),bounds=Bounds(np.zeros(num),np.r_[np.ones(m+gt),np.full(gt,2)]),constraints=C,options={'time_limit':60,'mip_rel_gap':0.0})
 rec={'radius':radius,'materials':m,'affected_rows':gt,'old_W':sum(x),'old_D':len(bad(x)),'solver_status':int(ans.status),'objective':ans.fun,'gap':getattr(ans,'mip_gap',None)}
 if ans.x is not None:
  y=x.copy();flips=[v for i,v in enumerate(S) if ans.x[i]>.5]
  for v in flips:y[v]^=1
  W=sum(y);D=len(bad(y));assert W<=N//3 and D<=rec['old_D'] and abs(ans.fun-D)<1e-4
  rec.update({'W':W,'D':D,'flips':len(flips)})
  if D<rec['old_D'] or (D==rec['old_D'] and W<rec['old_W']):x=y
 records.append(rec);print(rec,flush=True)
out={'scope':'scoped physical neighborhood MILP constructive actual legal witness, no arbitrary optimality proof. Status only solver report; original rows verified.','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records,'W':sum(x),'D':len(bad(x)),'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'word':x}
open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='word'},flush=True)
