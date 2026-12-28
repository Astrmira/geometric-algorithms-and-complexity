import json, collections, sympy as sp
p=json.load(open('/tmp/graph_z7_oriented_triangle_topology_fixed_result_20261228.json'))
N=p['N']; rows=p['rows']; basis=p['fill_basis_rows']; edges=p['edge_order']
rs=[r for r in range(N) if r not in basis][:2]
sockets=[(r,min(rows[r])) for r in rs]
assert sockets==[(25,11),(31,15)] # fixed first two omitted rows, minimum actual edge ID
assert len(set(sum([edges[e] for r,e in sockets],[])))==4
A=sp.zeros(N,N)
for r,L in enumerate(rows):
 for e in L:A[r,e]=1
assert A[basis,:].rank()==A.rank()==36
adj=[[] for _ in range(2*N)]
for r,L in enumerate(rows):
 for e in L:
  if (r,e) in sockets:continue
  adj[r].append(N+e);adj[N+e].append(r)
seen={0};Q=[0]
while Q:
 v=Q.pop()
 for w in adj[v]:
  if w not in seen:seen.add(w);Q.append(w)
W=sp.Matrix([[sp.Rational(a) for a in row] for row in p['fill_matrix']])
H=A.T[p['chords'],:]
loads=[sum(abs(W[r,j]) for j in range(W.cols)) for r in range(W.rows)]
assert max(loads)==sp.Rational(55,3)
assert A.T*W*H==A.T
for r,e in sockets:
 coeff=W*H[:,r]
 assert A.T*coeff==A[r,:].T and sum(coeff)==1
 assert all(coeff[i]==0 for i in range(N) if i not in basis)
result={'sockets':[(r,e,edges[e]) for r,e in sockets],'basis_rank':36,'removed_two_incidence_connectivity':len(seen),'base_Gamma':str(max(loads)),'uniform_chain_Gamma_upper':str(36*max(loads)+37*(1+max(loads))),'socket_row_combo_loads':[str(sum(abs(x) for x in W*H[:,r])) for r,e in sockets]}
print(json.dumps(result,sort_keys=True))
open('/tmp/graph_z7_fixed_socket_check_result_20261228.json','w').write(json.dumps(result,sort_keys=True))
