from itertools import product
from fractions import Fraction as F
import math,json
import numpy as np
from scipy.optimize import linprog
from sympy import Matrix
G=[3,1,1,1,1,1]
TH=[]
for i in range(1,6):
 for s in [-1,1]:
  x=[2]+[0]*5;x[i]=6*s;TH.append(x)
TH.append([-4,0,0,0,0,0])
for signs in product([-1,1],repeat=5):
 if signs.count(-1)%2==0:TH.append([-1]+[3*z for z in signs])
assert len(TH)==27 and all(sum(g*x*x for g,x in zip(G,t))==48 for t in TH)
def dot(a,b):return sum(g*x*y for g,x,y in zip(G,a,b))
def line(h,points=TH):
 i=next(i for i,x in enumerate(h) if x)
 H=dot(h,h)
 costs=[F(dot(t,t)*H-dot(t,h)**2,36*H) for t in points]
 A=[[1]*len(points)]+[[t[j]*h[i]-t[i]*h[j] for t in points] for j in range(6) if j!=i]
 b=[1]+[0]*5
 z=linprog(np.array([float(x) for x in costs]),A_eq=np.array(A),b_eq=np.array(b),bounds=(0,None),method='highs')
 assert z.success,z
 S=[j for j,x in enumerate(z.x) if x>1e-9]
 AA=Matrix([[row[j] for j in S] for row in A])
 ww,params=AA.gauss_jordan_solve(Matrix(b))
 assert not params.rows and all(x>=0 for x in ww)
 w=[F(int(x.p),int(x.q)) for x in ww]
 assert all(sum(F(A[i][j])*a for j,a in zip(S,w))==b[i] for i in range(len(b)))
 val=sum((costs[j]*a for j,a in zip(S,w)),F(0))
 # recover exact dual via equalities on support and greedily choose active near-equality extra rows
 # numerical dual only diagnostic; exact cert if primal <= threshold
 return val,[(j,str(a)) for j,a in zip(S,w)],z.eqlin.marginals.tolist(),[str(x) for x in costs]
def main():
 out=[];bad=[]
 for h in product([-1,0,1],repeat=6):
  if not any(h) or next(x for x in h if x)!=1:continue
  val,supp,dual,costs=line(h)
  item={'h':h,'nearest_primal':str(val),'mixture':supp}
  out.append(item)
  if val>F(5,6):bad.append((h,val,dual))
 assert len(out)==364
 print('count',len(out),'bad',len(bad),'max',max(F(x['nearest_primal']) for x in out),'min',min(F(x['nearest_primal']) for x in out),flush=True)
 print('bad',bad[:10],flush=True)
 print('hist',sorted({x['nearest_primal']:sum(y['nearest_primal']==x['nearest_primal'] for y in out) for x in out}.items()),flush=True)
 open('/tmp/graph_e7_rank5_predeclared_result.json','w').write(json.dumps({'nearest_points_scaled6':TH,'metric_diag':G,'tests':out,'positive_nearest_gap':[(h,str(v),d) for h,v,d in bad]},indent=2))
if __name__=='__main__':main()
