import numpy as np,itertools,json,sys,time
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
B=json.loads(sys.argv[1]);P=np.array([[int(x)/int(p[3]) for x in p[:3]] for p in B['P']]);L=[l['e'] for l in B['L']]
d=np.array([8.,11.,-21.]);d/=np.linalg.norm(d)
# Build full pair direction groups, use explicit normalized differences
groups=[];keys=[]
for i,A in enumerate(L):
 for j in range(i+1,len(L)):
  C=L[j];S=set(A)&set(C)
  if S:
   z=next(iter(S));G=[(w,z) for w in A if w!=z]+[(z,w) for w in C if w!=z]
  else:G=list(itertools.product(A,C))
  groups.append(G);keys.append(('pair',i,j))
for w in range(64):
 for j,T in enumerate(L):
  for e0 in [1,-1]:
   groups.append([(w,v) for v in T if v!=w]+[(-1,-1)]);keys.append(('ray',w,j,e0))
G17=np.zeros((len(groups),17,3));pa=np.zeros((len(groups),17),dtype=int);pb=np.zeros((len(groups),17),dtype=int);cnt=np.zeros(len(groups),dtype=int)
for i,G in enumerate(groups):
 cnt[i]=len(G)
 for j,(a,b) in enumerate(G):pa[i,j]=a;pb[i,j]=b
 for j in range(len(G),17):pa[i,j]=G[0][0];pb[i,j]=G[0][1]
# vectorized batch by unique sizes
by={l:np.where(cnt==l)[0] for l in set(cnt)}
idx={l:(np.array(list(itertools.combinations(range(l),2))),np.array(list(itertools.combinations(range(l),3)))) for l in by}
rays=np.array([k[0]=='ray' for k in keys]);rayidx=np.where(rays)[0];rayD=np.array([k[-1]*d if k[0]=='ray' else d for k in keys])
def qual(P):
 X=P[pa]-P[pb];X[pa<0]=np.broadcast_to(rayD[:,None,:],X.shape)[pa<0];lenx=np.linalg.norm(X,axis=2);U=X/np.maximum(lenx,1e-30)[:,:,None]
 N=np.empty((len(groups),3));M=np.empty(len(groups))
 for l,ids in by.items():
  V=U[ids,:l];ij,ijk=idx[l]
  for z in range(0,len(ids),128):
   I=ids[z:z+128];Q=V[z:z+128]
   C=np.cross(Q[:,ijk[:,1]]-Q[:,ijk[:,0]],Q[:,ijk[:,2]]-Q[:,ijk[:,0]]) if l>=3 else np.empty((len(Q),0,3))
   W=np.concatenate([Q,Q[:,ij[:,0]]+Q[:,ij[:,1]],C,-C],axis=1);ln=np.linalg.norm(W,axis=2);W=W/np.maximum(ln,1e-30)[:,:,None]
   m=np.min(np.einsum('gcd,gkd->gck',W,Q),axis=2);m[ln<1e-12]=-2
   if rays[I].any():
    # For ray groups, add all horizontal candidate normals (tilted slightly upward).
    # They are constrained to point strictly along d.
    D0=rayD[I];E=Q.copy();E-=np.einsum('gkd,gd->gk',E,D0)[:,:,None]*D0[:,None,:];F=np.concatenate([E,E[:,ij[:,0]]+E[:,ij[:,1]],np.cross(D0[:,None,:],E),-np.cross(D0[:,None,:],E)],axis=1);fn=np.linalg.norm(F,axis=2);F=F/np.maximum(fn,1e-30)[:,:,None]+1e-5*D0[:,None,:]
    fm=np.min(np.einsum('gcd,gkd->gck',F,Q),axis=2);fm[fn<1e-12]=-2
    m[np.einsum('gkd,gd->gk',W,D0)<1e-8]=-2
    W=np.concatenate([W,F],axis=1);m=np.concatenate([m,fm],axis=1)
   k=np.argmax(m,axis=1);N[I]=W[np.arange(len(I)),k];M[I]=m[np.arange(len(I)),k]
 return N,M,X,lenx
def solve(P,iterations=40):
 N,m,G,ln=qual(P);goal=1e-7;cost=lambda m:np.sum(np.maximum(0,goal-m));best=cost(m)
 print(json.dumps({'initialBadPairs':int(np.sum(m[:1830]<=0)),'initialBadRays':int(np.sum(m[1830:]<=0)),'badKeys':[keys[i] for i in np.where(m<=0)[0]],'min':float(m.min()),'cost':float(best)}),flush=True)
 dp=.02;dn=.15;nv=192
 for it in range(iterations):
  old=np.einsum('gkd,gd->gk',G,N)/np.maximum(ln,1e-30)
  # All constraints that could change under point displacement; all old positives protected in objective.
  active=np.where((m<.01)|(m*np.min(ln,axis=1)<8*dp))[0];aN=N[active];U=np.cross(aN,np.eye(3)[np.argmin(np.abs(aN),axis=1)]);U/=np.linalg.norm(U,axis=1)[:,None];V=np.cross(aN,U)
  ng=len(active);e=nv+2*ng;nvar=e+ng;k=0;rows=[];cols=[];vals=[];rhs=[]
  for hh,h in enumerate(active):
   for q in range(cnt[h]):
    a,b=pa[h,q],pb[h,q];v=N[h]/ln[h,q]
    if a>=0:
     for j in range(3):rows.extend([k,k]);cols.extend([3*a+j,3*b+j]);vals.extend([-v[j],v[j]])
    rows.extend([k,k,k]);cols.extend([nv+2*hh,nv+2*hh+1,e+hh]);vals.extend([-U[hh]@G[h,q]/ln[h,q],-V[hh]@G[h,q]/ln[h,q],-1]);rhs.append(old[h,q]-goal);k+=1
  A=coo_matrix((vals,(rows,cols)),shape=(k,nvar)).tocsr();c=np.r_[np.zeros(e),np.ones(ng)]
  res=linprog(c,A_ub=A,b_ub=np.array(rhs),bounds=[(-dp,dp)]*nv+[(-dn,dn)]*(2*ng)+[(0,3)]*ng,method="highs-ipm",options={"time_limit":30,"primal_feasibility_tolerance":1e-9,"dual_feasibility_tolerance":1e-9})
  if res.x is None:dp*=.5;dn*=.5;print(json.dumps({"it":it,"status":res.status,"dp":dp}),flush=True);continue
  dP=res.x[:nv].reshape(64,3);accepted=False
  for j in range(12):
   t=.5**j;Q=P+t*dP;NN,mm,GG,ll=qual(Q);v=cost(mm)
   if v<best-1e-13:
    P=Q;N=NN;m=mm;G=GG;ln=ll;best=v;accepted=True
    print(json.dumps({'it':it,'step':t,'badPairs':int(np.sum(m[:1830]<=0)),'badRays':int(np.sum(m[1830:]<=0)),'cost':float(best),'min':float(m.min()),'dp':dp,'active':len(active)}),flush=True)
    if np.min(m)>0:print('BANK',json.dumps(P.tolist()),flush=True);return
    if j==0:dp=min(.05,dp*1.3);dn=min(.3,dn*1.3)
    elif j>=3:dp*=.6;dn*=.6
    break
  if not accepted:dp*=.5;dn*=.5
  if dp<1e-10:break
 print('BANK',json.dumps(P.tolist()),flush=True)
solve(P)
