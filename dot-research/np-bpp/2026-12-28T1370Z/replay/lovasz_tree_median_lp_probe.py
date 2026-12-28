import json,sys,time,collections
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import csr_matrix
from fractions import Fraction as F
# Pure represented GF(2) row-group control, no raw graph data.
def rank(V):
 B={}
 for v in V:
  while v:
   k=v.bit_length()-1
   if k in B:v^=B[k]
   else:B[k]=v;break
 return len(B)
def tree(d):
 n=2*d-2;adj=[[] for _ in range(n)]
 def e(a,b):adj[a].append(b);adj[b].append(a)
 e(0,d);e(1,d)
 for u in range(d,2*d-3):e(u,u+1)
 for i in range(2,d-2):e(i,d+i-1)
 e(d-2,2*d-3);e(d-1,2*d-3)
 assert sum(map(len,adj))==2*(n-1)
 cuts=[]
 for a in range(n):
  for b in adj[a]:
   if a>b:continue
   seen={a};q=[a]
   for u in q:
    for w in adj[u]:
     if w==b or w in seen:continue
     seen.add(w);q.append(w)
   mask=sum(1<<i for i in seen if i<d);cuts.append((seen,mask))
 return adj,cuts

def greedy(proj,x):
 order=sorted(range(len(x)),key=lambda i:(-x[i],i));co=[0]*len(x);V=[];r=0
 for i in order:
  V+=proj[i];rr=rank(V);co[i]=rr-r;r=rr
 return co,sum(c*v for c,v in zip(co,x))
def solve(d):
 adj,cuts=tree(d);n=len(adj);m=d;allmask=(1<<d)-1;E=[[allmask]]+[[ (1<<i)|(1<<(i+1)) ] for i in range(d-1)];prices=[3]+[1]*(d-1);nv=m*(n+1);t=1
 def idx(i,v):return i*(n+1)+v
 c=np.zeros(nv);eq=np.zeros((m,nv))
 for i in range(m):eq[i,idx(i,0):idx(i,n)+1]=1;c[idx(i,n)]=prices[i]
 cons=[];seencons=set();start=time.monotonic()
 for it in range(1000):
  A=np.asarray(cons) if cons else None;ans=linprog(c,A_ub=A,b_ub=np.ones(len(cons)) if cons else None,A_eq=eq,b_eq=np.ones(m),bounds=(0,1),method='highs');assert ans.success
  u=ans.x.reshape(m,n+1);viol=0
  for S,mask in cuts:
   T=set(range(n))-S;xp=[sum(u[i,v] for v in S) for i in range(m)];yp=[sum(u[i,v] for v in T) for i in range(m)]
   L=[[v&(allmask^mask) for v in E_i] for E_i in E];R=[[v&mask for v in E_i] for E_i in E];lc,lv=greedy(L,xp);rc,rv=greedy(R,yp)
   if lv+rv>t+1e-7:
    line=tuple([lc[i] if v in S else rc[i] if v in T else 0 for i in range(m) for v in range(n+1)])
    if line in seencons:raise RuntimeError('numeric separation repeated')
    seencons.add(line);cons.append(line);viol+=1
  if not viol:break
 else:raise RuntimeError('cap')
 u=[[F(float(v)).limit_denominator(1000000) for v in row] for row in ans.x.reshape(m,n+1)];assert all(sum(row)==1 and all(0<=v<=1 for v in row) for row in u);maxlv=F(0)
 for S,mask in cuts:
  T=set(range(n))-S;xp=[sum(u[i][v] for v in S) for i in range(m)];yp=[sum(u[i][v] for v in T) for i in range(m)];lc,lv=greedy([[v&(allmask^mask) for v in E_i] for E_i in E],xp);rc,rv=greedy([[v&mask for v in E_i] for E_i in E],yp);maxlv=max(maxlv,lv+rv);assert lv+rv<=t
 price=sum(p*row[-1] for p,row in zip(prices,u));assert price==3
 paid=[];placement={}
 for i,row in enumerate(u):
  z=row[-1]
  if z>=F(1,2):paid.append(i);continue
  # A vertex is a median if every branch away from it has <= half remaining mass.
  for v in range(n):
   good=True
   for S,mask in cuts:
    # Given edge cut, median must lie on a side carrying >= half if opposite > half.
    mass=sum(row[w] for w in (S if v in S else set(range(n))-S))
    if mass<(1-z)/2:good=False;break
   if good:placement[i]=v;break
  assert i in placement
 w=0
 for S,mask in cuts:
  L=[v&(allmask^mask) for i,loc in placement.items() if loc in S for v in E[i]];R=[v&mask for i,loc in placement.items() if loc not in S for v in E[i]];w=max(w,rank(L)+rank(R))
 cost=sum(prices[i] for i in paid);assert cost<=2*price and w<=4*t
 return {'d':d,'vertices':n,'groups':m,'cuts':len(cuts),'LP_iterations':it+1,'added_constraints':len(cons),'exact_LP_price':str(price),'max_exact_Lovasz':str(maxlv),'paid':paid,'rounded_price':cost,'rounded_width':w,'seconds':time.monotonic()-start}
records=[]
for d in [7,10,15]:
 r=solve(d);records.append(r);print(json.dumps(r),flush=True)
open(sys.argv[1],'w').write(json.dumps({'scope':'pure supplied mandatory-basis caterpillar LP optimizer via lazy greedy-rank cuts, exact rational recovered Lovasz feasibility and median rounding; theoretical lower price3 proved separately','records':records},indent=2)+'\n')
