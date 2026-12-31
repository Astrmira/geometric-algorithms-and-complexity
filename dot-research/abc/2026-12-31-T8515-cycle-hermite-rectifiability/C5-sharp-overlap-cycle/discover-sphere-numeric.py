import numpy as np,scipy.optimize as so,sys,json,time,itertools,random
from fractions import Fraction as F
D=json.loads(sys.argv[1]);basis=np.array([[i for i in range(8)if b>>i&1]for b in D['B']],dtype=np.int32);targets=np.array(D['solutions'],dtype=np.float64)*-2+1 # sign bit 1=negative, 0=positive; global sign immaterial
rng=np.random.default_rng(38339113);t0=time.time();best=None
def fun(p,t,margin):
 U=p.reshape(8,4);norm=np.linalg.norm(U,axis=1);Y=U/norm[:,None];A=np.concatenate([np.ones((8,1)),Y],axis=1)[basis]
 det=np.linalg.det(A);err=np.maximum(0,margin-t*det);loss=np.sum(err*err)
 if loss==0:return 0.,np.zeros(32)
 # robust direct cofactor derivatives of 5x5 determinants (no inverse at singular)
 grad=np.zeros((8,4));coeff=-2*err*t
 ids=np.flatnonzero(err>0)
 for row in range(5):
  for col in range(1,5):
   a=np.delete(np.delete(A[ids],row,axis=1),col,axis=2)
   co=np.linalg.det(a)*((-1)**(row+col))
   np.add.at(grad[:,col-1],basis[ids,row],coeff[ids]*co)
 grad=(grad-Y*np.sum(grad*Y,axis=1)[:,None])/norm[:,None]
 return loss,grad.ravel()
def calc(x,t):
 y=x.reshape(8,4);Y=y/np.linalg.norm(y,axis=1)[:,None];det=np.linalg.det(np.concatenate([np.ones((8,1)),Y],axis=1)[basis]);return Y,float(np.min(t*det)),int(np.sum(t*det>0))
for it in range(400):
 j=int(rng.integers(len(targets)));t=targets[j];x=rng.normal(size=32)
 z=so.minimize(fun,x,args=(t,0.04),jac=True,method='L-BFGS-B',options={'maxiter':180,'ftol':1e-11,'gtol':1e-9,'maxls':35})
 Y,m,n=calc(z.x,t)
 if best is None or n>best[0] or (n==best[0] and m>best[1]):
  best=(n,m,j,Y.tolist());print('BEST',it,n,m,j,'sec',round(time.time()-t0,2),flush=True)
 if m>1e-6:
  print('FOUND',j,n,m,flush=True);print('RAW',json.dumps(dict(target=j,Y=Y.tolist(),minmargin=m)),flush=True);break
else:print('NO',best[:3],flush=True);print('RAW',json.dumps(dict(best=best)),flush=True)
