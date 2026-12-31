import numpy as np
from scipy.optimize import linprog
from itertools import combinations
import json,sys,math
from fractions import Fraction as F
def oracle(d,row,w,frames,details=False):
 E=list(combinations(range(8),2));t=E[d['vertical']][0];live=[j for j in range(7) if j!=t];p=len(live);NF=len(frames)
 arc=[];aa=[];nv=p+8*NF+1
 for slot,k in enumerate(frames):
  for e,(i,j) in enumerate(E):
   if e==d['vertical']:continue
   mid=row['centers'][k][e];lo,hi=max(0,mid-w),min(10**8,mid+w)
   D=np.array([float(i<=b<j) for b in live])
   for u,v,z in [(i,j,None if hi==10**8 else -1/math.tan(math.pi*hi/1e8)),(j,i,None if lo==0 else 1/math.tan(math.pi*lo/1e8))]:
    if z is None:continue
    A=np.zeros(nv);A[:p]=-z*D;A[p+8*slot+v]=1;A[p+8*slot+u]=-1;A[-1]=-1
    arc.append((k,u,v,z*D));aa.append(A)
 C=np.zeros(nv);C[-1]=1;eq=np.zeros(nv);eq[:p]=1
 bounds=[(0,None)]*p+[(None,None)]*(8*NF)+[(None,None)]
 for slot in range(NF):bounds[p+8*slot]=(0,0)
 res=linprog(C,A_ub=np.array(aa),b_ub=np.zeros(len(aa)),A_eq=eq.reshape(1,-1),b_eq=[1],bounds=bounds,method='highs-ds')
 if not res.success:return None if details else False
 if not details:return res.fun>1e-7
 if res.fun<=1e-8:return None
 flow=-res.ineqlin.marginals
 for threshold in [1e-8,1e-12]:
  cycles=[];cf=[]
  for k in frames:
   adj=[[] for _ in range(8)];edge={}
   for h,(ff,u,v,z) in enumerate(arc):
    if ff==k and flow[h]>threshold:adj[u].append(v);edge[u,v]=z
   for u0 in range(8):
    def find(U):
     u=U[-1]
     for v in adj[u]:
      if v==u0 and len(U)>=2:
       a=sum((edge[u,v] for u,v in zip(U,U[1:]+U[:1])),np.zeros(p))
       cycles.append((k,U));cf.append(a)
      elif v>u0 and v not in U:find(U+[v])
    find([u0])
  if not cycles:continue
  A=np.array(cf).T;K=len(cycles);eq=np.ones(K+1);eq[-1]=0
  opt=linprog([0.]*K+[1.],A_ub=np.column_stack((A,-np.ones(p))),b_ub=np.zeros(p),A_eq=eq.reshape(1,-1),b_eq=[1.],bounds=[(0,None)]*K+[(None,None)],method='highs-ds')
  if not opt.success or opt.fun>=-1e-8:continue
  keep=np.flatnonzero(opt.x[:-1]>1e-11)
  if len(keep)>p:continue
  ans=[dict(frame=cycles[i][0],sites=cycles[i][1],weight=str(F(round(opt.x[i]*10**12),10**12))) for i in keep]
  return dict(path=row['path'],grid_halfwidth=w,cycles=ans)
 return None
def produce(d):
 rec=[]
 for row in d['rows']:
  if row['result']!='primal':continue
  def max_w(frames):
   l,h=0,40_000_000
   if not oracle(d,row,100,frames):return 0
   for it in range(16):
    m=(l+h)//2
    if oracle(d,row,m,frames):l=m
    else:h=m
   return l
  widths=[max_w([i]) for i in range(3)];u=max_w([0,1,2]);best=None
  for mult in [.99,.96,.9,.8,.6]:
   w=int(u*mult)
   if w<100:continue
   c=oracle(d,row,w,[0,1,2],True)
   if c is not None:
    c['numeric_individual_thresholds']=widths;c['numeric_joint_threshold']=u
    try:verify(d,c)
    except AssertionError:continue
    best=c;break
  if best:rec.append(best)
  print('LP',d['class'],row['path'],widths,u,False if best is None else (w,len(best['cycles'])),flush=True)
 return rec

if __name__=='__main__':
 import importlib.util,pathlib
 mod=importlib.util.spec_from_file_location('checker',pathlib.Path(__file__).with_name('verify.py'));mod0=importlib.util.module_from_spec(mod);mod.loader.exec_module(mod0);verify=mod0.verify
 for name in sys.argv[1:]:
  d=json.load(open(name));d['certificates']=produce(d);print('RESULT_JSON',json.dumps(d,separators=(',',':')))
