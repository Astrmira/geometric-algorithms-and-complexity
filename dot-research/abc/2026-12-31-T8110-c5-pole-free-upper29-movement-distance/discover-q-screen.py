import sys,json,itertools,math,time,collections
from pathlib import Path
import numpy as np
from scipy.optimize import linprog,minimize
from scipy.spatial import HalfspaceIntersection
C=itertools.combinations
P0=json.load(open(Path(sys.argv[1])/'banks.json'))[0]['P'];P=np.array(P0,dtype=float)/1e14;n=len(P)
J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};I5={J:i for i,J in enumerate(J5)}
D=set(json.loads(sys.argv[2]));M=json.loads(sys.argv[3])
A4=np.array([P[list(J)]for J in J4]);c=np.linalg.solve(2*(A4[:,1:]-A4[:,:1]),((A4[:,1:]**2-A4[:,:1]**2).sum(2))[:,:,None])[:,:,0]
r2=((c-A4[:,0])**2).sum(1);bs=(c*c).sum(1)-r2;pv=((P[:,None,:]-c[None,:,:])**2).sum(2)-r2[None,:]
res=[];h=collections.Counter();rng=np.random.default_rng(612)
for V in M:
 W=[i for i in range(n)if i not in V];js=[I4[J]for J in C(W,4)]
 for w in V:
  marks=[j for j in js if I5[tuple(sorted((*J4[j],w)))]in D]
  if not marks:res.append([V,w,'original',None]);h['original']+=1;continue
  s=np.array([np.sign(pv[w,j])*(-1 if I5[tuple(sorted((*J4[j],w)))]in D else 1)for j in js])
  a=s[:,None]*np.column_stack((-2*c[js],np.ones(len(js))));b=s*bs[js];norm=np.linalg.norm(a,axis=1);a/=norm[:,None];b/=norm
  lp=linprog([0,0,0,0,-1],A_ub=np.column_stack((-a,np.ones(len(js)))),b_ub=b,bounds=[(None,None)]*4+[(None,1.)],method='highs')
  assert lp.success and lp.x[4]>0,(V,w,lp.message,lp.x)
  x0=lp.x[:4]
  # If open lifted point already below graph, seek positive g or vice versa.
  g=lambda x: x[3]-x[:3]@x[:3]
  q=minimize(lambda x:-g(x),x0,jac=lambda x:np.r_[2*x[:3],-1.],constraints={'type':'ineq','fun':lambda x:a@x+b,'jac':lambda x:a},method='SLSQP',options={'ftol':1e-10,'maxiter':200})
  if q.success and g(q.x)<=1e-9:
   K=[js[j]for j in np.argsort(abs(a@q.x+b))[:12]]
   tag='quadratic-below';z=[float(g(q.x)),K,q.x.tolist()]
  else:
   hi=(.99999*q.x+.00001*x0)if q.success and g(q.x)>0 else None
   lo=x0 if g(x0)<0 else None
   if hi is None:
    # Pick enlarged neutral lifted region; no huge floating coordinate rounding.
    for z0 in [x0]+[x0+np.array([0,0,0,t])for t in [1,10,100]]:
     if np.min(a@z0+b)>0 and g(z0)>0:hi=z0;break
    if hi is None:
     t=linprog([0,0,0,-1],A_ub=-a,b_ub=b,bounds=[(-10,10)]*4,method='highs')
     if t.success:
      z0=.99999*t.x+.00001*x0
      if g(z0)>0:hi=z0
   if lo is None:
    for v in np.vstack((np.eye(4),-np.eye(4),rng.normal(size=(12,4)))):
     t=linprog(v,A_ub=-a,b_ub=b,bounds=[(-10,10)]*4,method='highs')
     if t.success:
      z0=.99999*t.x+.00001*x0
      if g(z0)<0:lo=z0;break
   if lo is not None and hi is not None and g(lo)<0<g(hi):
    l=lo.copy();h0=hi.copy()
    for j in range(70):
     m=(l+h0)/2
     if g(m)>0:h0=m
     else:l=m
    cand=(h0+l)/2;x=cand[:3];z0=np.r_[x,x@x];margin=np.min(a@z0+b)
    tag='physical-witness'if margin>1e-10 else 'thin';z=[x.tolist(),float(margin)]
   elif hi is not None:
    tag='above-or-unresolved';z=[x0.tolist(),hi.tolist(),float(g(x0))]
   else:tag='unresolved';z=[x0.tolist(),float(g(q.x)),q.message]
  res.append([V,w,tag,z]);h[tag]+=1
print('COUNTS',dict(h),'sets excluded',len(set(tuple(V)for V,w,t,z in res if t=='quadratic-below')),flush=True)
print('RAW',json.dumps(res,separators=(',',':')),flush=True)
