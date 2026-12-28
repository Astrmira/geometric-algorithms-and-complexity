import json,sys,hashlib,collections
import numpy as np
from scipy.optimize import milp,LinearConstraint,Bounds
from scipy.sparse import coo_matrix
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);sol=json.load(open(sys.argv[2]));x=sol['records'][0]['word'];assert sum(x)==13488 and all(sum(x[i] for i in r)%2==1 for r in R)
bad=[r for r in R if sum(x[i] for i in r)==3];assert len(bad)==72;E=sum(x)-N//3;assert E==48
S=sorted(set(i for r in bad for i in r));assert len(S)>=E
ix={v:i for i,v in enumerate(S)};m=len(S);q=len(bad);I=[];J=[];V=[]
for k,r in enumerate(bad):
 for i in r:I.append(k);J.append(ix[i]);V.append(1)
 I.append(k);J.append(m+k);V.append(-2)
for j in range(m):I.append(q);J.append(j);V.append(1)
A=coo_matrix((V,(I,J)),shape=(q+1,m+q)).tocsr();obj=np.r_[np.zeros(m),-np.ones(q)]
ans=milp(obj,integrality=np.ones(m+q),bounds=Bounds(np.zeros(m+q),np.ones(m+q)),constraints=LinearConstraint(A,np.r_[np.zeros(q),E],np.r_[np.full(q,np.inf),E]),options={'time_limit':60})
print('m',m,'status',ans.status,'message',ans.message,'objective',ans.fun,'mip_gap',getattr(ans,'mip_gap',None),flush=True)
if ans.x is not None:
 y=x.copy();chosen=[v for i,v in enumerate(S) if ans.x[i]>.5]
 assert len(chosen)==E and all(x[v]==1 for v in chosen)
 for v in chosen:y[v]=0
 D=sum(sum(y[i] for i in r)%2==0 for r in R);assert sum(y)==N//3
 threshold=sum(sum(x[i]-y[i] for i in r)>=2 for r in bad);assert D==3*E-2*threshold
 rec={'scope':'only removing exactly48 selected physical bits from one fixed actual odd min-weight word; candidate pool all count3 row materials, exact full physical witness; no global legal min; objective bound solver status not formal proof','raw_sha256':hashlib.sha256(raw).hexdigest(),'starting_word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'candidate_material_count':m,'selected_flips':chosen,'threshold_count':threshold,'W':sum(y),'D':D,'solver_status':int(ans.status),'mip_gap':getattr(ans,'mip_gap',None),'word_sha256':hashlib.sha256(bytes(y)).hexdigest(),'word':y}
 open(sys.argv[3],'w').write(json.dumps(rec,indent=2)+'\n');print({k:v for k,v in rec.items() if k not in ('word','selected_flips')},flush=True)
