
import json,sys,itertools as it,sympy as s
d=json.loads(sys.stdin.read());X=d['X'];P=[tuple(x)+(sum(a*a for a in x),) for x in X]
pairs=[(0,2),(1,3),(4,6),(5,7)]
D=s.Matrix([[P[b][j]-P[a][j] for j in range(4)] for a,b in pairs]);det=int(D.det());assert det
V=[x+(1,) for x in P];F=[]
for I in it.combinations(range(8),4):
 A=[int(s.Matrix([V[j] for j in I+(k,)]).det()) for k in range(8) if k not in I]
 if min(A)>0 or max(A)<0:F.append(I)
assert sorted(F)==sorted(tuple(sorted(I)) for I in it.product(*pairs))
T=[tuple(t) for t in d['T']];repair={str(e):sorted(next(j for j in t if j not in e) for t in T if set(e)<=set(t)) for e in pairs}
assert all(repair.values())
print(json.dumps({"opposite_pairs":pairs,"difference_determinant":det,"crosspolytope_facets":F,"actual_ordinary_repairs":repair},sort_keys=True))
