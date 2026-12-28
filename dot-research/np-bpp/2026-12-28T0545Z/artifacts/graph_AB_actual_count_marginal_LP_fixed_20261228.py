# Two existing fixed N45 original physical stocks only. Exact rational primal/dual checks.
import json,itertools,collections
from fractions import Fraction as F
import numpy as np
from scipy.optimize import linprog
raw=json.load(open('graph_AB_packing_requests_fixed_20261228_result.json'))['controls']
fine=json.load(open('graph_AB_raw_fine_typed_deck_fixed_20261228_result.json'))
Ae=[(0,2),(0,2),(0,3),(1,2),(1,3),(1,3)];Be=[(0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)]
types={'A':(Ae,[0,0,1,2,1,2],[0,1,2],[]),'Bg':(Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]),'Bf':(Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1])}
LR={t:[sum(1<<i for i,e in enumerate(E) if v in e) for v in range(1+max(max(e) for e in E))]+[sum(1<<i for i,z in enumerate(col) if z==c) for c in priv] for t,(E,col,act,priv) in types.items()}
def run(st,deck,objective):
 R=st['row_masks'];N=len(R);role={v:tuple(r) for v,r in deck['role_map']};own=sorted({o for o,i in role.values()});obs=collections.defaultdict(set);mat={r:v for v,r in role.items()}
 for r in R:
  V=[role[v] for v in role if r>>v&1];O={o for o,i in V}
  if len(O)==1:obs[next(iter(O))].add(sum(1<<i for o,i in V))
 typ={o:next(t for t in types if set(LR[t])==obs[o]) for o in own};rowmap={r:i for i,r in enumerate(R)};AB={}
 for o,t in typ.items():
  E=types[t][0];nv=1+max(max(e) for e in E)
  AB[o]=[rowmap[sum(1<<mat[o,i] for i,e in enumerate(E) if v in e)] for v in range(nv)]
 C=sorted(set(range(N))-{r for RR in AB.values() for r in RR});assert len(C)==15
 M={o:sorted(v for v in role if role[v][0]==o) for o in own}
 G={(o,c):[v for v in M[o] if R[c]>>v&1] for o in own for c in C};G={k:v for k,v in G.items() if v}
 assert all(sum(len(G[o,c]) for c in C if (o,c) in G)==len(M[o]) for o in own);assert all(sum(len(G[o,c]) for o in own if (o,c) in G)==3 for c in C)
 def bad(n):return int(n!=1) if objective=='Q' else int(n%2==0)
 # Local owner count-profile table; exact min physical cost per profile and witness.
 J={o:sorted(c for oo,c in G if oo==o) for o in own};I={c:sorted(o for o,cc in G if cc==c) for c in C};T={}
 for o in own:
  d={}
  for mask in range(1<<len(M[o])):
   W=sum(1<<v for i,v in enumerate(M[o]) if mask>>i&1);z=tuple((W&R[c]).bit_count() for c in J[o]);q=sum(bad((W&R[r]).bit_count()) for r in AB[o]);d[z]=min(d.get(z,(999,0)),(q,mask))
  T[o]=d
 # LP equations: per owner/color normalize, full incidence tuple marginals.
 rows=[('owner',o) for o in own]+[('color',c) for c in C]+[('margin',o,c,k) for (o,c),V in sorted(G.items()) for k in range(len(V)+1)]
 idx={r:i for i,r in enumerate(rows)};cols=[];cost=[];weights=[];info=[]
 for o in own:
  for z,(q,mask) in sorted(T[o].items()):
   col={idx['owner',o]:1};col.update({idx['margin',o,c,k]:1 for c,k in zip(J[o],z)});cols.append(col);cost.append(q);weights.append(sum(z));info.append(('owner',o,z,mask))
 for c in C:
  for z in itertools.product(*(range(len(G[o,c])+1) for o in I[c])):
   col={idx['color',c]:1};col.update({idx['margin',o,c,k]:-1 for o,k in zip(I[c],z)});cols.append(col);cost.append(bad(sum(z)));weights.append(0);info.append(('color',c,z))
 b=[int(r[0]!='margin') for r in rows];A=np.zeros((len(rows),len(cols)))
 for j,col in enumerate(cols):
  for i,v in col.items():A[i,j]=v
 res=linprog(cost,A_eq=A,b_eq=b,A_ub=[weights] if objective=='D' else None,b_ub=[N//3] if objective=='D' else None,bounds=(0,None),method='highs');assert res.success,res.message
 rat=lambda v:F(float(v)).limit_denominator(10**6)
 x=list(map(rat,res.x));y=list(map(rat,res.eqlin.marginals));z=rat(res.ineqlin.marginals[0]) if objective=='D' else F(0)
 assert min(x)>=0 and z<=0
 lhs=[F(0) for _ in rows]
 for j,col in enumerate(cols):
  for i,v in col.items():lhs[i]+=v*x[j]
 assert lhs==b
 wt=sum(w*v for w,v in zip(weights,x));assert objective!='D' or wt<=N//3
 slack=[F(q)-sum(y[i]*a for i,a in col.items())-z*w for q,col,w in zip(cost,cols,weights)];assert min(slack)>=0
 p=sum(q*v for q,v in zip(cost,x));dual=sum(a*v for a,v in zip(b,y))+z*(N//3);assert p==dual
 # Store only nonzero rational variables and exact dual entries, complete table dictionary for independent replay.
 return dict(types=st['types'],objective=objective,opt=str(p),weight=str(wt),rows=rows,cols=len(cols),owner_profiles={o:len(T[o]) for o in own},color_profiles=sum(1 for q in info if q[0]=='color'),groups=[(o,c,V) for (o,c),V in sorted(G.items())],AB=AB,C=C,owners=M,primal=[(j,str(v)) for j,v in enumerate(x) if v],dual=[(i,str(v)) for i,v in enumerate(y) if v],weight_dual=str(z),tight_cols=sum(v==0 for v in slack),positive_cols=sum(v>0 for v in x),vars=info,cost=cost,weights=weights)
result=[run(s,d,ob) for s,d in zip(raw,fine) for ob in ['Q','D']];json.dump(result,open('graph_AB_actual_count_marginal_LP_fixed_20261228_result.json','w'),separators=(',',':'),sort_keys=True)
for r in result:print({k:r[k] for k in ['types','objective','opt','weight','cols','owner_profiles','color_profiles','weight_dual','tight_cols','positive_cols']})
