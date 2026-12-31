
import json,numpy as np,sys
from scipy.optimize import milp,Bounds,LinearConstraint
from scipy.sparse import lil_matrix
DATA=json.load(open(sys.argv[1] if len(sys.argv)>1 else "orbits.json"))
edges=[x['e'] for x in DATA['lines']]
for typ,R in enumerate(DATA['orbits']):
 L=R['L'];H=[i for i in range(61) if i not in L];N=64*4+len(H)*4;cc=np.zeros(N);cc[256:]=-1
 rows=[];lo=[];hi=[]
 def put(r,l,h):rows.append(r);lo.append(l);hi.append(h)
 for v in range(64):put({4*v+c:1 for c in range(4)},1,1)
 for l in L:
  for c in range(4):put({4*v+c:1 for v in edges[l]},1,1)
 for j,e in enumerate(H):
  for c in range(4):
   for v in edges[e]:put({256+4*j+c:1,4*v+c:-1},-np.inf,0)
 A=lil_matrix((len(rows),N))
 for i,r in enumerate(rows):
  for j,z in r.items():A[i,j]=z
 lower=np.zeros(N);upper=np.ones(N)
 for c,v in enumerate(edges[L[0]]):lower[4*v+c]=1
 res=milp(cc,integrality=np.ones(N),bounds=Bounds(lower,upper),constraints=LinearConstraint(A.tocsr(),lo,hi),options={'time_limit':40,'mip_rel_gap':0})
 if res.x is None:print(json.dumps({'typ':typ,'msg':res.message}));continue
 x=np.rint(res.x).astype(int);col=x[:256].reshape(64,4).argmax(1);good=[e for e in H if len(set(col[v] for v in edges[e]))==1]
 Q={v:i for i,l in enumerate(L) for v in edges[l]};F=[sorted(Q[v] for v in edges[e]) for e in good]
 print(json.dumps({'typ':typ,'optimal':res.status==0,'msg':res.message,'count':len(good),'bound':-res.mip_dual_bound,'colors':col.tolist(),'good':good,'proj':F,'distinct':len(set(tuple(f) for f in F))}),flush=True)
