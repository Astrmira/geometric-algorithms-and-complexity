import json, itertools, collections
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
n=7
V=list(range(n))
f1={tuple(sorted((i,(i+1)%n,(i+3)%n))) for i in V}
f2={tuple(sorted((i,(i+2)%n,(i+3)%n))) for i in V}
assert len(f1)==len(f2)==7 and not f1&f2
pairs=list(itertools.combinations(V,2))
for f in (f1,f2):
 assert all(sum(set(p)<=set(t) for t in f)==1 for p in pairs)
tri=[t for t in itertools.combinations(V,3) if t not in f1|f2]
edges=[(i,j) for i in V for j in V if i!=j]; E={e:i for i,e in enumerate(edges)}
rows=[]
for a,b,c in tri:
 rows.append([E[a,b],E[b,c],E[c,a]])
 rows.append([E[a,c],E[c,b],E[b,a]])
assert len(rows)==len(edges)==42 and len({tuple(sorted(r)) for r in rows})==42 and all(len(set(r))==3 for r in rows)
deg=collections.Counter(e for r in rows for e in r);assert set(deg.values())=={3}
A=sp.zeros(42,42)
for i,r in enumerate(rows):
 for j in r:A[i,j]=1
# incidence connectivity
seen={0}; stack=[0]
adj=[[] for _ in range(84)]
for i,r in enumerate(rows):
 for j in r:adj[i].append(42+j);adj[42+j].append(i)
while stack:
 u=stack.pop()
 for v in adj[u]:
  if v not in seen:seen.add(v);stack.append(v)
# symmetric and antisymmetric oriented cycle matrices
P={p:i for i,p in enumerate(pairs)}
S=sp.zeros(21,21); T=sp.zeros(21,21)
for i,(a,b,c) in enumerate(tri):
 for u,v in [(a,b),(b,c),(c,a)]:
  j=P[tuple(sorted((u,v)))];S[i,j]=1;T[i,j]=1 if u<v else -1
# graph incidence
B=sp.zeros(n,42)
for j,(u,v) in enumerate(edges): B[u,j]=-1; B[v,j]=1
assert B*A.T==sp.zeros(n,42)
rankS,rankT,rankA=S.rank(),T.rank(),A.rank()
out={'excluded_orbit1':sorted(f1),'excluded_orbit2':sorted(f2),'triangles':tri,'edge_order':edges,'rows':rows,'N':42,'connected_incidence_vertices':len(seen),'rank_symmetric':rankS,'rank_antisymmetric':rankT,'rank_A':rankA,'rank_graph_incidence':B.rank(),'symmetric_det':int(S.det())}
if rankA==36:
 # predeclared forest edges 0->i
 tree={E[0,i] for i in range(1,n)}; chords=[j for j in range(42) if j not in tree]
 C=sp.zeros(42,len(chords))
 for k,j in enumerate(chords):
  u,v=edges[j]; C[j,k]=1
  if v!=0:C[E[0,v],k]-=1
  if u!=0:C[E[0,u],k]+=1
 assert B*C==sp.zeros(n,len(chords))
 assert C[chords,:]==sp.eye(len(chords))
 H=A.T[chords,:]
 SNF=smith_normal_form(H,domain=ZZ); diag=[abs(int(SNF[i,i])) for i in range(len(chords))]
 out['forest']=sorted(tree);out['chords']=chords;out['H1_smith_invariants']=diag
 out['H1_order']=int(sp.prod(diag))
 h=[int(sum(C[:,k]))%3 for k in range(len(chords))]
 assert all(sum(h[k]*int(H[k,j]) for k in range(len(chords)))%3==0 for j in range(42))
 out['h_character_on_chords']=h;out['h_nonzero']=sum(x!=0 for x in h)
 # one fixed exact fill rule: lexicographic independent rows, zero unchosen.
 basis=list(A.T.rref()[1]); assert len(basis)==36
 Wsmall=A.T[:,basis].gauss_jordan_solve(C)[0]
 W=sp.zeros(42,len(chords))
 for i,r in enumerate(basis):
  for j in range(len(chords)):W[r,j]=Wsmall[i,j]
 assert A.T*W==C
 loads=[sum(abs(W[r,j]) for j in range(len(chords))) for r in range(42)]
 out['fill_basis_rows']=basis;out['fill_matrix']=[[str(W[r,j]) for j in range(len(chords))] for r in range(42)]
 out['fill_loads']=[str(x) for x in loads];out['fill_Gamma']=str(max(loads))
 hist=collections.Counter(); best=None
 for a in itertools.product(range(3),repeat=6):
  p=(0,)+a
  bad=sum((p[v]-p[u])%3!=2 for u,v in edges)
  hist[bad]+=1
  if best is None or bad<best[0]:best=(bad,p)
 out['phase_hist']=dict(sorted(hist.items()));out['phase_Bstar']=best[0];out['phase_best']=best[1]
 out['legal_D_lower_from_fills']=str(sp.Rational(best[0])/(6*max(loads)))
 ds=[]
 for c in range(3):
  x=[int(best[1][u]==c and best[1][v]==(c-1)%3) for u,v in edges]
  rr=[sum(x[j] for j in r) for r in rows]; assert max(rr)<=1
  ds.append({'phase':c,'W':sum(x),'D':rr.count(0)})
 out['three_packings']=ds
 open('/tmp/graph_z7_oriented_triangle_topology_fixed_result_20261228.json','w').write(json.dumps(out,sort_keys=True))
 print(json.dumps({k:v for k,v in out.items() if k not in ('fill_matrix','rows','edge_order','triangles','h_character_on_chords','fill_loads')},sort_keys=True))
else:
 print(out)
