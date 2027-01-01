
import sys,json,itertools as it,collections as co
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());X=d['original']['X'];V=[tuple(map(Q,x))+(Q(sum(a*a for a in x)),Q(1)) for x in X];w=d['weights'];den=sum(w);z=tuple(sum(w[i]*V[i][j] for i in range(8))/den for j in range(5));assert all(a>0 for a in w) and z[-1]==1;V.append(z)
D={I:Q(s.Matrix([V[j] for j in I]).det()) for I in it.combinations(range(9),5)};assert all(D.values())
C=[]
for I in it.combinations(range(9),6):
 W=[(-1)**j*D[I[:j]+I[j+1:]] for j in range(6)]
 A={i for i,a in zip(I,W) if a>0};B={i for i,a in zip(I,W) if a<0};C.append((A,B))
cells=[tuple(I) for I in d['cells']];assert len(set(cells))==24
for A,B in it.combinations(cells,2):
 a=set(A);b=set(B)
 assert not any((p<=a and q<=b) or (p<=b and q<=a) for p,q in C)
assert all(any(set(t)<=set(I) for I in cells) for t in d['original']['T'])
F={tuple(sorted(I)) for I in it.product(*[tuple(e) for e in d['original']['pairs']])}
vol=sum(abs(D[tuple(sorted((0,)+J))]) for J in F if 0 not in J)
assert sum(abs(D[I]) for I in cells)==vol
R=co.Counter(J for I in cells for J in it.combinations(I,4))
assert {J for J,k in R.items() if k==1}==F and set(R.values())<={1,2}
print(json.dumps({"Steiner_coordinates":list(map(str,z[:-1])),"height_weight_denominator":den,"positive_convex_weights":w,"augmented_five_GP":len(D),"pairwise_proper_cell_pairs":len(cells)*(len(cells)-1)//2,"all_35_trace_triangles_literal_faces":True,"maximal_cells":len(cells),"volume_times_24":str(vol),"boundary_ridge_count":len(F),"inner_ridge_count":sum(k==2 for k in R.values()),"one_Steiner_exact":True},sort_keys=True))
