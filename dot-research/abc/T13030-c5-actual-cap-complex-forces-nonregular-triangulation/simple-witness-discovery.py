
import json,sys,numpy as np
from scipy.optimize import linprog
d=json.loads(sys.stdin.read());X=np.array(d['X'],dtype=np.int64);out=[]
for T in d['T']:
 # center c only, require squared distance of every inside < every outside
 A=[];b=[]
 for i in T:
  for j in range(len(X)):
   if j not in T:A.append([*(2*(X[j]-X[i])),1]);b.append(int(X[j]@X[j]-X[i]@X[i]))
 r=linprog([0,0,0,-1],A_ub=A,b_ub=b,bounds=[(-1000,1000)]*3+[(0,None)],method="highs")
 assert r.success and r.x[3]>0
 c=np.rint(r.x[:3]).astype(np.int64);D=((X-c)**2).sum(axis=1);lo=max(int(D[i]) for i in T);hi=min(int(D[j]) for j in range(len(X)) if j not in T)
 if hi<=lo:raise ValueError((T,r.x,D))
 R=(lo+hi)/2;out.append({"T":T,"center":c.tolist(),"radius2_twice":lo+hi,"powers_twice":[int(lo+hi-2*x) for x in D]})
print(json.dumps(out,sort_keys=True))
