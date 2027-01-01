
import sys,json,itertools as it,collections as co
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());X=[tuple(x) for x in d['candidate']['X']];V=[x+(sum(a*a for a in x),1) for x in X];n=len(X);T=[tuple(x) for x in d['candidate']['T']]
D={I:int(s.Matrix([V[j] for j in I]).det()) for I in it.combinations(range(n),5)}
assert all(D.values())
# independent exact finite sphere powers for integer-centred witnesses
for rec in d['simple']:
 c=rec['center'];r2=rec['radius2_twice'];power=[r2-2*sum((a-b)**2 for a,b in zip(x,c)) for x in X]
 assert r2>0 and power==rec['powers_twice'] and all(power) and [j for j,z in enumerate(power) if z>0]==rec['T']
E={A for t in T for A in it.combinations(t,2)}
def det_ord(I):
 sg=(-1)**sum(a>b for a,b in it.combinations(I,2));return sg*D[tuple(sorted(I))]
F=set()
for I in it.combinations(range(n),4):
 ss=[det_ord(I+(j,)) for j in range(n) if j not in I]
 if min(ss)>0 or max(ss)<0:F.add(I)
# Independent restricted simplex criterion: 3/3 side cannot be trace; all obstructions
# to triangle extension are exactly 4-side opposite a required repairable pair.
bad=set();pairs=set()
for I in it.combinations(range(n),6):
 w=[(-1)**j*D[tuple(k for k in I if k!=i)] for j,i in enumerate(I)]
 pp=tuple(i for i,a in zip(I,w) if a>0);nn=tuple(i for i,a in zip(I,w) if a<0)
 if len(pp)==2 and pp in E:bad.add(nn);pairs.add(pp)
 if len(nn)==2 and nn in E:bad.add(pp);pairs.add(nn)
 assert pp not in T and nn not in T
simp=[I for I in it.combinations(range(n),5) if all(not set(B)<=set(I) for B in bad)]
assert simp==[tuple(x) for x in d['exact']['allowed_simplices']]
# Independent oriented-ridge backtracking. A full cover has every original boundary tetrahedron
# once and every other used tetrahedron twice on opposite geometric sides; all chosen connected.
R={I:list(it.combinations(I,4)) for I in simp}
FI=co.defaultdict(list)
for I in simp:
 for J in R[I]:
  a=next(j for j in I if j not in J);sg=1 if det_ord(J+(a,))>0 else -1;FI[J].append((I,sg))
def compatible_extend(I,cnt):
 for J in R[I]:
  a=next(j for j in I if j not in J);sg=1 if det_ord(J+(a,))>0 else -1
  if J in F:
   if J in cnt:return False
  elif J in cnt:
   old=cnt[J]
   if len(old)==2 or old[0]==sg:return False
 return True
def update(I,cnt):
 z={J:list(sg) for J,sg in cnt.items()}
 for J in R[I]:
  a=next(j for j in I if j not in J);sg=1 if det_ord(J+(a,))>0 else -1;z.setdefault(J,[]).append(sg)
 return z
visited=set();closed=[];nodes=0
def go(chosen,cnt):
 global nodes
 key=tuple(sorted(chosen))
 if key in visited:return
 visited.add(key);nodes+=1
 openface=[J for J,v in cnt.items() if J not in F and len(v)==1]
 if not openface:
  if F<=set(cnt):closed.append(key)
  return
 choices=[]
 for J in openface:
  opts=[I for I,sg in FI[J] if I not in chosen and sg!=cnt[J][0] and compatible_extend(I,cnt)]
  if not opts:return
  choices.append(opts)
 for I in min(choices,key=len):go(chosen|{I},update(I,cnt))
J=min(F)
for I,sg in FI[J]:
 go({I},update(I,{}))
volume=sum(abs(det_ord((0,)+J)) for J in F if 0 not in J)
assert volume==d['exact']['volume_times_24']
# This independent search is a superset: no global compatibility test except local ridge orientation.
actual=[]
for U in closed:
 if sum(abs(D[I]) for I in U)==volume and all(any(set(t)<=set(I) for I in U) for t in T):actual.append(U)
assert [list(x) for x in actual]==[[tuple(I) for I in U] for U in d['exact']['complete_triangulations']]
print(json.dumps({"integer_ball_witness_count":len(d['simple']),"repairable_missing_edges":sorted(pairs),"forbidden_four_sides":sorted(bad),"allowed_simplices":len(simp),"oriented_ridge_search_nodes":nodes,"oriented_ridge_closed":len(closed),"complete":actual,"full_volume_times24":volume},sort_keys=True))
