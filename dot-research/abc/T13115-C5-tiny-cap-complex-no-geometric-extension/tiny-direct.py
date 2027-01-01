
import json,sys,itertools as it,collections as co
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());X=d['X'];V=[tuple(x)+(sum(z*z for z in x),1) for x in X];H=V+[(0,0,0,1,0)]
D={I:int(s.Matrix([H[j] for j in I]).det()) for I in it.combinations(range(9),5)}
assert all(D.values())
def det(I):return D[tuple(sorted(I))]*(-1)**sum(a>b for a,b in it.combinations(I,2))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
req={tuple(e) for e in d['pairs']}
for rec in d['simple']:
 c=list(map(Q,rec['center']));R=Q(rec['radius2']);powers=[R-sum((Q(a)-b)**2 for a,b in zip(x,c)) for x in X]
 assert R>0 and all(powers) and [i for i,a in enumerate(powers) if a>0]==rec['T'] and list(map(str,powers))==rec['powers']
assert all(any(set(e)<=set(r['T']) for r in d['simple']) for e in req)
# All augmented circuits (including ordinary pole), direct sign condition on T vs complement.
C=[];C0=[]
for I in it.combinations(range(9),6):
 w=[(-1)**j*D[I[:j]+I[j+1:]] for j in range(6)]
 assert all(dot(w,[H[i][k] for i in I])==0 for k in range(5))
 p=tuple(i for i,a in zip(I,w) if a>0);q=tuple(i for i,a in zip(I,w) if a<0);assert min(len(p),len(q))>=2;C.append((p,q))
 if 8 not in I:C0.append((p,q))
T=[]
for I in it.combinations(range(8),3):
 v=set(I)
 if not any((set(p)<=v and not (set(q)&v)) or (set(q)<=v and not (set(p)&v)) for p,q in C):T.append(I)
assert T==[tuple(x) for x in d['T']]
# Strict supporting tetrahedron and forced internal ridge side table.
F=(0,1,2,7);R=(0,1,3,7);U=(0,1,2,3,7)
sf={j:det(F+(j,)) for j in range(8) if j not in F};sr={j:det(R+(j,)) for j in range(8) if j not in R}
assert sf=={3:7886,4:1092,5:4078,6:2950};assert sr=={2:-7886,4:294,5:188,6:3524}
blocked=set()
for rec in d['blocks']:
 I=rec['I'];w=rec['w'];pair=tuple(i for i,a in zip(I,w) if a<0);positive=tuple(i for i,a in zip(I,w) if a>0)
 assert pair==tuple(rec['e']) and pair in req and all(dot(w,[V[i][k] for i in I])==0 for k in range(5)) and set(positive)<=set(rec['U'])
 blocked.add(tuple(rec['U']))
assert blocked=={tuple(sorted(F+(j,))) for j in (4,5,6)}|{tuple(sorted(R+(j,))) for j in (4,5,6)}
# independent eligibility from all ordinary finite 2/4 circuits; no interior volume search.
bad=set()
for p,q in C0:
 if p in req:bad.add(q)
 if q in req:bad.add(p)
allowed=[I for I in it.combinations(range(8),5) if all(not set(O)<=set(I) for O in bad)]
assert U in allowed and not any(I in allowed for I in blocked)
facets=[]
for J in it.combinations(range(8),4):
 sg=[det(J+(j,)) for j in range(8) if j not in J]
 if min(sg)>0 or max(sg)<0:facets.append(J)
assert set(facets)=={tuple(sorted(J)) for J in it.product(*[tuple(e) for e in d['pairs']])}
di=[(a,b) for a,b in d['pairs']]
dd=int(s.Matrix([[V[a][k]-V[b][k] for k in range(4)] for a,b in di]).det());vol=sum(abs(det((0,)+J)) for J in facets if 0 not in J);assert abs(dd)==vol
print(json.dumps({"all_augmented_5_nonzero":len(D),"minimum_abs_augmented_determinant":min(abs(x) for x in D.values()),"all_ordinary_traces":len(T),"all_augmented_Radon_circuits":len(C),"hull_facets":len(facets),"forbidden_4_sides":len(bad),"eligible_4_simplices":len(allowed),"four_simple_strict_ball_witnesses":len(d['simple']),"forced_boundary":F,"forced_simplex":U,"boundary_determinants":sf,"internal_ridge":R,"internal_ridge_determinants":sr,"all_six_competitors_blocked":sorted(blocked),"difference_determinant":dd,"volume_times24":vol,"any_geometric_extension":False},sort_keys=True))
