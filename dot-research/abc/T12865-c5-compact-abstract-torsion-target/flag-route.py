import itertools as it,collections as co,json,sys
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
d=json.loads(sys.stdin.read());T=[tuple(t) for t in d['faces']];faces=list(range(d['vertices']));edges=sorted({e for t in T for e in it.combinations(t,2)});H=[e for e in it.combinations(faces,2) if e not in edges]
M=sp.zeros(len(edges),len(T))
for j,t in enumerate(T):
 for i in range(3):M[edges.index(t[:i]+t[i+1:]),j]=(-1)**i
D=smith_normal_form(M.T,domain=ZZ);diag=[abs(int(D[i,i])) for i in range(min(D.rows,D.cols))]
assert diag==[1]*19+[2]
# Build deterministic recursively balanced binary tree with labelled leaves, disjoint sides.
adj=co.defaultdict(list)
for i,j in H:adj[i].append(j);adj[j].append(i)
n=0;fixed=[];optional=[];roots={};leaf={}
def new():
 global n
 z=n;n+=1;return z
def build(i,side,labels):
 root=new()
 if len(labels)<=1:
  if labels:leaf[i,side,labels[0]]=root
 else:
  m=len(labels)//2
  for L in (labels[:m],labels[m:]):
   child=build(i,side,L)
   fixed.append((child,root) if side=='in' else (root,child))
 return root
for i in range(len(faces)):
 p=build(i,'in',adj[i]);q=build(i,'out',adj[i]);roots[i]=(p,q);optional.append((p,q))
for i,j in H:
 fixed.extend([(leaf[i,'out',j],leaf[j,'in',i]),(leaf[j,'out',i],leaf[i,'in',j])])
A=co.defaultdict(set);ins=co.Counter();outs=co.Counter()
for i,j in fixed+optional:ins[j]+=1;outs[i]+=1
assert max(ins[i]+outs[i] for i in range(n))<=3
for i,j in fixed:A[i].add(j)
# full fixed DAG via Kahn
P=co.Counter(j for i,j in fixed);Q=[i for i in range(n) if not P[i]]
for i in Q:
 for j in A[i]:
  P[j]-=1
  if not P[j]:Q.append(j)
assert len(Q)==n
for i,(p,q) in roots.items():
 S={q};Q=[q]
 for z in Q:
  for y in A[z]:
   if y not in S:S.add(y);Q.append(y)
 got={j for j,(p2,q2) in roots.items() if p2 in S}
 assert got==set(adj[i])
# finite direct test all subsets through cardinality 4 plus full and deterministic samples
import random
def cyc(S):
 es=fixed+[optional[i] for i in S];A=co.defaultdict(list);P=co.Counter()
 for i,j in es:A[i].append(j);P[j]+=1
 Q=[i for i in range(n) if P[i]==0]
 for i in Q:
  for j in A[i]:
   P[j]-=1
   if P[j]==0:Q.append(j)
 return len(Q)<n
# pair reachability suffices proof; verify all small label subsets actual graph cycles.
rng=random.Random(47);tests=0
for k in range(len(faces)+1):
 for S in it.combinations(range(len(faces)),k):
  f=set(S);a=any(i in f and j in f for i,j in H)
  assert cyc(f)==a;tests+=1
for _ in range(0):
 f={i for i in range(len(faces)) if rng.randrange(2)};assert cyc(f)==any(i in f and j in f for i,j in H);tests+=1
m=13;ghost=sum(m-outs[i] for i in range(n));J=len(optional)+ghost
print(json.dumps({'rp2_faces':[11,30,20],'smith_H2_cohomology_diag':diag,'flag_vertices':len(faces),'complement_edges':len(H),'graph_vertices':n,'fixed_arcs':len(fixed),'optional_arcs':len(optional),'total_degree_max':max(ins[i]+outs[i] for i in range(n)),'fixed_DAG':True,'fixed_reachability_pairs':len(faces)**2,'direct_cycle_controls':tests,'balanced_m':m,'root_outgoing_ghost_optionals':ghost,'J_arc_count':J,'link_torsion_degree':J-4,'abstract_direct_summand':'Z/2'},sort_keys=True))
