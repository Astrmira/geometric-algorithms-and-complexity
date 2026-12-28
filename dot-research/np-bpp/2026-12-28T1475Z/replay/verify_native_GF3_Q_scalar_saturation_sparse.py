# Independent sparse dictionary GF3 check. Different pivot order and opposite initial row order.
import json,sys,hashlib,itertools,numpy as np
raw=open(sys.argv[1],'rb').read();R=np.array(json.loads(raw)['rows'],dtype=np.int32);n=len(R)
for a,b,c in itertools.product(range(3),repeat=3):
 if (a+b+c)%3==1:
  q=(a+b-(a-b)**2)%3
  assert q==(a*a+b*b+c*c-1)%3
  assert (q==0)==(sorted((a,b,c))==[0,0,1])
def sub(v,w,alpha):
 for i,c in w.items():
  z=(v.get(i,0)-alpha*c)%3
  if z:v[i]=z
  elif i in v:del v[i]
def eliminate(rows,d):
 # affine coordinate -1; pivot variable with smallest nonnegative index
 B={};contr=False
 for v in rows:
  v=dict(v)
  while any(i>=0 for i in v):
   k=min(i for i in v if i>=0);a=v[k]
   if k in B:sub(v,B[k],a)
   else:B[k]={j:c*a%3 for j,c in v.items()};break
  else:
   if v.get(-1,0):contr=True;break
 return B,contr
def chart(B,d):
 F=[None]*d;y=np.zeros(d,dtype=np.int32);free=[i for i in range(d)if i not in B];idx={v:j for j,v in enumerate(free)}
 K=np.zeros((d,len(free)),dtype=np.int32)
 for i in reversed(range(d)):
  if i in idx:K[i,idx[i]]=1;continue
  v=B[i];y[i]=-v.get(-1,0)
  for j,c in v.items():
   if j>=0 and j!=i:y[i]-=c*y[j];K[i]-=c*K[j]
  y[i]%=3;K[i]%=3
 return y,K
B,contr=eliminate((dict({int(v):1 for v in r},**{})|{-1:2}for r in reversed(R)),n)
if contr:
 open(sys.argv[2],'w').write(json.dumps({'scope':'actual GF3 incidence affine inconsistency, exact NO','raw_sha256':hashlib.sha256(raw).hexdigest(),'initial_affine_contradiction':True,'records':[]},indent=2)+'\n');print('initial_affine_contradiction',flush=True);sys.exit(0)
Y,M=chart(B,n);assert np.all(Y[R].sum(axis=1)%3==1)and np.all(M[R].sum(axis=1)%3==0)
records=[]
for _ in range(10):
 d=M.shape[1];H={};linear=[];ndep=0
 for row in reversed(R):
  i,j=row[:2];t=(M[i]-M[j])%3;c=int((Y[i]-Y[j])%3);L=(M[i]+M[j]-2*c*t)%3
  v={(-1,-1):int((Y[i]+Y[j]-c*c)%3)}
  for k in np.flatnonzero(L):v[(-1,int(k))]=int(L[k])
  nz=[int(k)for k in np.flatnonzero(t)]
  for p,k in enumerate(nz):
   for l in nz[p:]:
    val=(-int(t[k])*int(t[l])*(1 if k==l else 2))%3
    if val:v[k,l]=val
  v={k:c for k,c in v.items()if c}
  while any(k[0]>=0 for k in v):
   k=min(k for k in v if k[0]>=0);a=v[k]
   if k in H:sub(v,H[k],a)
   else:H[k]={j:c*a%3 for j,c in v.items()};break
  else:
   ndep+=1;linear.append({k[1]:c for k,c in v.items()})
 A,contr=eliminate(linear,d)
 rec={'phase_dimension':d,'homogeneous_rank':len(H),'dependencies':ndep,'linear_rank':len(A),'contradiction':contr};records.append(rec);print(rec,flush=True)
 if contr or not A:break
 X,K=chart(A,d);Y=(Y+M@X)%3;M=M@K%3
 assert np.all(Y[R].sum(axis=1)%3==1)and np.all(M[R].sum(axis=1)%3==0)
open(sys.argv[2],'w').write(json.dumps({'scope':'independent sparse polynomial monomial coefficients with reverse rows, minimum pivot; exact actual raw GF3 binary Q saturation','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records},indent=2)+'\n')
