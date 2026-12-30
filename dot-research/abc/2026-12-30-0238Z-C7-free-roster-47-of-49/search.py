#!/usr/bin/env python3
from pathlib import Path
CERT=(Path(__file__).resolve().parent/"baseline46.txt").read_text()

import numpy as np, itertools, json
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
A=[list(map(int,x.split())) for x in CERT.splitlines()]
P=np.array(A[1:22],dtype=float)/A[0][0]
X0=np.column_stack([2*P,np.sum(P*P,axis=1)-1])/(1+np.sum(P*P,axis=1))[:,None]
X0=np.vstack([X0,[0,0,0,1]])
Y=-np.ones((49,22))
for i in range(7):
 for j in range(7):Y[7*i+j,[i,7+j,14+4*(i+j)%7]]=1
def fit(X,rows,allneg=False,V0=None):
 H=np.column_stack([X,np.ones(22)])
 M=[];V=[]
 for k,i in enumerate(rows):
  y=Y[i]; A=np.column_stack([-y[:,None]*H,np.ones(22)])
  c=[0]*5+[-1]
  r=linprog(c,A_ub=A,b_ub=np.zeros(22),bounds=[(-1,1)]*5+[(None,None)],method='highs')
  if r.x[5]<=1.e-8:
   best=None
   # choose nontrivial caps, even among not-yet-realized rows
   inds=range(10) if V0 is None or allneg else [2*np.argmax(abs(V0[k]))+int(V0[k,np.argmax(abs(V0[k]))]>0)]
   for q in inds:
    b=[(-1,1)]*5+[(None,None)];s=1 if q%2 else -1;b[q//2]=(s,s)
    u=linprog(c,A_ub=A,b_ub=np.zeros(22),bounds=b,method='highs')
    if u.success and (best is None or u.x[5]>best.x[5]):best=u
   r=best
  M.append(r.x[5]);V.append(r.x[:5])
 return np.array(M),np.array(V)
def normX(X):
 X=X.copy();X[:21]/=np.linalg.norm(X[:21],axis=1)[:,None];return X
def solve(X,rows,V,M,radius):
 H=np.column_stack([X,np.ones(22)]);L=len(rows); K=84+5*L
 mat=Y[rows]*(V@H.T)
 dims=np.arange(L*22).reshape(L,22)
 # derivative signs
 I=[];J=[];D=[]
 ii=np.broadcast_to(dims[:,:21,None],(L,21,4));jj=np.broadcast_to(np.arange(84).reshape(1,21,4),(L,21,4))
 dd=-Y[rows,:21,None]*V[:,None,:4]
 I.extend(ii.ravel());J.extend(jj.ravel());D.extend(dd.ravel())
 ii=np.broadcast_to(dims[:,:,None],(L,22,5));jj=np.broadcast_to((84+np.arange(5*L)).reshape(L,1,5),(L,22,5))
 dd=-Y[rows,:,None]*H[None,:,:]
 I.extend(ii.ravel());J.extend(jj.ravel());D.extend(dd.ravel())
 I.extend(range(L*22));J.extend([K]*(L*22));D.extend([1.]*(L*22))
 # constraints: linearized signed >= t
 A=coo_matrix((D,(I,J)),shape=(L*22,K+1)).tocsr()
 E=coo_matrix((X[:21].ravel(),(np.repeat(np.arange(21),4),np.arange(84))),shape=(21,K+1)).tocsr()
 # anchor cap's largest component, do not let negative row collapse to zero
 bounds=[(-radius,radius)]*84
 for v in V:
  j=np.argmax(abs(v))
  bounds.extend([(0,0) if i==j else (max(-radius,-1-v[i]),min(radius,1-v[i])) for i in range(5)])
 bounds+=[(None,None)]
 c=np.zeros(K+1);c[-1]=-1
 r=linprog(c,A_ub=A,b_ub=mat.ravel(),A_eq=E,b_eq=np.zeros(21),bounds=bounds,method='highs')
 if not r.success:return None
 Z=X.copy();Z[:21]+=r.x[:84].reshape(21,4);Z=normX(Z)
 W=V+r.x[84:K].reshape(L,5)
 return Z,W,r.x[-1]
def run(X,rows,maxiter=150,thresh=1e-4):
 M,V=fit(X,rows,True)
 best=(M.min(),X.copy(),V.copy(),M.copy())
 radius=.005
 for it in range(maxiter):
  z=solve(X,rows,V,M,radius)
  if z is None:radius*=.5;continue
  Z,W,pred=z
  MM= (Y[rows]*(W@np.column_stack([Z,np.ones(22)]).T)).min(1)
  # deliberately allow normal refit to improve
  if MM.min()>M.min()-radius**2*4 or it%5==0:
   MM,W=fit(Z,rows,False,W)
  if MM.min()>M.min()+1e-9:
   old=M.min();X,V,M=Z,W,MM
   gain=M.min()-old
   if M.min()>best[0]:best=(M.min(),X.copy(),V.copy(),M.copy())
   radius=min(.03,radius*(1.35 if gain>.25*(pred-old) else .8))
   if M.min()>thresh:return best
  else:radius*=.5
  if it%15==0:print("step",it,"min",best[0],"radius",radius,flush=True)
  if radius<1e-8:break
 return best

from scipy.optimize import minimize
def softopt(X,V,rows,stages,maxit=1500):
 L=len(rows);YY=Y[rows];n=84
 x0=np.r_[X[:21].ravel(),V.ravel()]
 def eval(z,temperature,goal):
  x=z[:n].reshape(21,4);v=z[n:].reshape(L,5)
  xn=np.linalg.norm(x,axis=1)[:,None];vn=np.linalg.norm(v,axis=1)[:,None]
  XX=x/xn;VV=v/vn
  H=np.column_stack([np.vstack([XX,[0,0,0,1]]),np.ones(22)])
  margin=YY*(VV@H.T)
  E=(goal-margin)/temperature
  # smooth hinge, gradually enforcing every constraint
  val=temperature*np.logaddexp(0,E).sum()
  dM=-1/(1+np.exp(-np.clip(E,-80,80)))*YY
  gx=(dM.T@VV)[:21,:4];gv=dM@H
  gx=(gx-XX*np.sum(gx*XX,axis=1)[:,None])/xn
  gv=(gv-VV*np.sum(gv*VV,axis=1)[:,None])/vn
  # mild raw norm regularizer
  a=1e-4
  val+=a*(np.sum((xn-1)**2)+np.sum((vn-1)**2))
  gx+=2*a*(xn-1)*XX;gv+=2*a*(vn-1)*VV
  return val,np.r_[gx.ravel(),gv.ravel()]
 for temp,goal in stages:
  r=minimize(lambda z:eval(z,temp,goal),x0,jac=True,method='L-BFGS-B',options={'maxiter':maxit,'ftol':1e-13,'gtol':1e-10,'maxcor':20})
  x0=r.x
  x=x0[:n].reshape(21,4);v=x0[n:].reshape(L,5)
  X=np.vstack([x/np.linalg.norm(x,axis=1)[:,None],[0,0,0,1]])
  V=v/np.linalg.norm(v,axis=1)[:,None]
  M,refit=fit(X,rows,True)
  print("SOFT",temp,goal,"loss",r.fun,"steps",r.nit,"margin",M.min(),"positive",sum(M>1e-8),flush=True)
  if M.min()>1e-7:return (M.min(),X,refit,M)
 return (M.min(),X,refit,M)
bad=[19,27,31];good=[i for i in range(49) if i not in bad]
rr=np.random.default_rng(81231)
for target in [31,27,19]:
 rows=np.array(sorted(good+[target]))
 b=run(X0,rows,90)
 print("SLP",target,b[0],[(int(i),float(m)) for i,m in zip(rows,b[3]) if m<1e-4],flush=True)
 for seed in range(5):
  X=normX((b[1] if seed%2==0 else X0)+np.vstack([rr.normal(0,.002*(seed+1),(21,4)),[0,0,0,0]]));M,V=fit(X,rows,True)
  ans=softopt(X,V,rows,[(.003,.004),(.001,.002),(.0003,.0007),(.0001,.0003),(.00003,.0001),(.00001,.00005)],1000)
  if ans[0]>1e-7:
   print("WITNESS",json.dumps({"rows":rows.tolist(),"X":ans[1].tolist(),"V":ans[2].tolist(),"M":ans[3].tolist()}),flush=True)
   M,V=fit(ans[1],list(range(49)),True);print("ALL",sum(M>1e-8),[(i,float(m)) for i,m in enumerate(M) if m<=1e-8],flush=True);break
