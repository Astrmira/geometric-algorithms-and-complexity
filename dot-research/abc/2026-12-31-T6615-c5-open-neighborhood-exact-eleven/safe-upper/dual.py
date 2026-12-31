"""Discover small positive cone duals numerically, then verify every coefficient exactly."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
import numpy as np,json
from scipy.optimize import linprog
from verify import inv,make,norm,dot
D=Path(__file__).parent
P=[[F(x)for x in z.split()]for z in (D/'sharp8.txt').read_text().splitlines()[1:]]
s=max(abs(x)for p in P for x in p);P=[[x/s for x in p]for p in P]
G=[make(P,0),make(P,1)];E=F(G[0]['Ecoef'])
def find(A,b):
 M=np.array(A,float).T;v=np.array(b,float)
 r=linprog(np.ones(len(A)),A_eq=M,b_eq=v,bounds=[(0,None)]*len(A),method='highs')
 assert r.success
 for tol in (1e-7,1e-9,1e-11,1e-14,0):
  I=[i for i,x in enumerate(r.x)if x>tol]
  if not 1<=len(I)<=5:continue
  for J in C(range(5),len(I)):
   B=[[A[i][j]for i in I]for j in J];D0=inv(B)
   if D0 is None:continue
   x=[dot(v,[b[j]for j in J])for v in D0]
   if min(x)<0:continue
   if all(sum(x[k]*A[i][j]for k,i in enumerate(I))==b[j]for j in range(5)):return I,x
 raise AssertionError('exact support recovery')
out=[];maxsum=F(0)
for g in G:
 S=g['S'];sub=[]
 for Q in C(S,3):
  A=[]
  for i,p in enumerate(P):
   z=1 if i in Q else -1;A.append([z*x for x in [*p,F(1),-norm(p)]])
  A.append([F(0)]*4+[F(1)])
  faces=[]
  for j in range(5):
   for sig in ((-1,1)if j<4 else(1,)):
    b=[F(-sig*(i==j))for i in range(5)];I,x=find(A,b);w=sum(x[k]for k,i in enumerate(I)if i<16);assert w>0
    maxsum=max(maxsum,w);faces.append(dict(coordinate=j,sign=sig,support=I,weights=list(map(str,x)),point_weight=str(w)))
  sub.append(dict(triple=Q,faces=faces))
 out.append(dict(S=S,certificates=sub))
eps=1/(2*E*maxsum)
print('DUAL EPS',float(eps),'weightmax',float(maxsum),'faces',sum(len(t['faces'])for z in out for t in z['certificates']),flush=True)
(D/'dual.json').write_text(json.dumps(dict(P=[[str(x)for x in p]for p in P],Ecoef=str(E),max_weight=str(maxsum),epsilon=str(eps),safe_sets=out),indent=2,sort_keys=True))
