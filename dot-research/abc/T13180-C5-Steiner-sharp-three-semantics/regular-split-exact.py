
import sys,json,itertools as it,sympy as s
from fractions import Fraction as Q
d=json.loads(sys.stdin.read());X=d['base']['X'];V=[tuple(map(Q,x))+(Q(sum(a*a for a in x)),Q(1)) for x in X]
z=(Q(0),Q(-1),Q(-1),Q(8),Q(1));assert z==tuple((V[0][j]+2*V[4][j])/3 for j in range(5));V.append(z);n=9
T0=[tuple(t) for t in d['base']['T']];T=[]
for I in T0:
 if 0 in I and 4 in I:
  c=next(j for j in I if j not in (0,4));T.extend([tuple(sorted((0,8,c))),tuple(sorted((4,8,c)))])
 else:T.append(I)
T.sort();r=d['regular'];assert T==[tuple(x) for x in r['triangles']]
h=list(map(Q,r['integer_heights']));forms=[tuple(map(Q,x)) for x in r['support_forms']];mm=None
for I,l in zip(T,forms):
 for j in range(n):
  diff=h[j]-sum(a*b for a,b in zip(l,V[j]))
  if j in I:assert not diff
  else:assert diff>0;mm=diff if mm is None else min(mm,diff)
assert mm==Q(r['min_margin'])
# Independently actual regular lower full simplices; no need perturb if none ties.
cells=[];ties=[];bad=0
for I in it.combinations(range(n),5):
 A=s.Matrix([V[j] for j in I])
 if A.det()==0:continue
 l=tuple(Q(x) for x in A.inv()*s.Matrix([h[j] for j in I]))
 p=[h[j]-sum(a*b for a,b in zip(l,V[j])) for j in range(n) if j not in I]
 if min(p)>=0:
  if min(p)==0:ties.append(I)
  else:cells.append(I)
assert not ties
assert all(any(set(t)<=set(c) for c in cells) for t in T)
F={tuple(sorted(J)) for J in it.product(*[tuple(e) for e in d['base']['pairs']])}
def det(I):return Q(s.Matrix([V[j] for j in I]).det())
vol=sum(abs(det((0,)+J)) for J in F if 0 not in J)
assert sum(abs(det(I)) for I in cells)==vol
print(json.dumps({"Steiner":list(map(str,z[:-1])),"split_trace_triangles":len(T)-len(T0),"subdivision_triangles":len(T),"minimum_support_margin":str(mm),"lower_4_simplices":cells,"maximal_cells":len(cells),"volume_times24":str(vol),"regular_without_extra_perturbation":True},sort_keys=True))
