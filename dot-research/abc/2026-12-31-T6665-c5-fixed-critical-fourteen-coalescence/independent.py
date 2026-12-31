"""Independent weak clone exclusion: direct five-condition masks, only spherical vertices."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import det,kernel,dot,mask,row
from circuits import verify
import math,json
D=Path(__file__).parent
P=json.load(open(D/'points.json'));n=len(P);N=n+1;Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
P2,nc2=verify(Y,k=2,lastplus=False);P2=set(P2)
P3,nc3=verify(Y,k=3,lastplus=False);P3=set(P3);assert len(P3)==144
assert all(det([Y[i]for i in I])for I in C(range(n+1),5))
def prim(a):
 k=math.gcd(*a);assert k;return tuple(x//k for x in a)
def az(a):
 a=prim(a);return a if next(x for x in a if x)>0 else tuple(-x for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def one(p):
 # Map R two untouched labels to all projectively normalized gradient-side vectors.
 # Independently reconstruct all boundary score rays by direct cross equalities and exact dot signs.
 B={}
 for R in C([i for i in range(n)if i!=p],2):
  t=mask(R)
  if t in P2 and t|(1<<p)in P3:B[R]=set()
 for J in C([i for i in range(n+1)if i!=p],3):
  I=(p,)+J;w=kernel([Y[i]for i in I]);assert any(w)and all(dot(w,Y[i])==0 for i in I)
  for e in(-1,1):
   x=[e*a for a in w];s=[dot(x,y)for y in Y]
   if s[-1]>0:continue
   for R in B:
    if any(s[i]<0 for i in R)or any(s[i]>0 for i in range(n)if i!=p and i not in R):continue
    g=prim([x[j]+2*x[4]*P[p][j]for j in range(3)])
    B[R].add(g)
 assert all(B.values())
 # Each uncovered five gets an explicit OR-condition on oriented gradient halfspaces.
 conditions=[];fixed=0;used=set()
 for S in C(range(N),5):
  covered=False;V=set()
  for R in C(S,3):
   k=(p in R)+(n in R)
   if k==0:covered|=mask(R)in P3
   elif k==2:covered|=mask((p,next(i for i in R if i!=p and i!=n)))in P2
   else:
    z=tuple(i for i in R if i!=p and i!=n);e=1 if n in R else -1
    V.update(tuple(e*x for x in v)for v in B.get(z,()))
  if covered:fixed+=1
  else:conditions.append((S,V));used.update(V)
 missing=[S for S,V in conditions if not V]
 M=sorted({az(v)for v in used});idx={g:i for i,g in enumerate(M)}
 if missing:
  return dict(clone=p,fixed=fixed,boundary_pairs=len(B),normals=len(M),all_possible_absent=len(missing),absent_masks=[mask(S)for S in missing])
 # All weak generic or boundary direction covers are subsets of some vertex's weak coverage.
 # Thus only need evaluate the exact vertex axes, no full-cell or edge enumeration.
 A=[]
 for S,V in conditions:
  t=0
  for v in V:
   g=az(v);j=idx[g];t|=1<<(2*j+int(v==g))
  A.append((S,t))
 axes={az(cross(g,h))for g,h in C(M,2)if any(cross(g,h))}
 h=999999;best=None
 for d0 in sorted(axes):
  for sg in(1,-1):
   d=tuple(sg*x for x in d0);active=0
   for j,g in enumerate(M):
    v=dot(d,g)
    if v<=0:active|=1<<(2*j)
    if v>=0:active|=1<<(2*j+1)
   miss=[mask(S)for S,t in A if not active&t]
   if len(miss)<h:h=len(miss);best=(d,miss)
 return dict(clone=p,fixed=fixed,boundary_pairs=len(B),normals=len(M),axes=len(axes),weak_vertices=2*len(axes),minimum_over_weak_directions=h,example_vertex=best[0],example_absent_masks=best[1])
if __name__=='__main__':
 out=[];before=json.load(open(D/'weak.json'))
 for p in range(n):
  z=one(p);q=before[p];assert z['fixed']==q['fixed_covered']and z['normals']==q['normals']and z['boundary_pairs']==q['boundary_pairs']
  if 'all_possible_absent'in z:assert z['all_possible_absent']==q['all_mixed_possible_safe']and sorted(z['absent_masks'])==sorted(q['unavoidable'])
  else:assert z['minimum_over_weak_directions']==q['combined_weak_min_safe']and z['axes']==q['axes']
  out.append(z);print(p,z.get('all_possible_absent',z.get('minimum_over_weak_directions')),z.get('weak_vertices'),flush=True)
 (D/'independent.json').write_text(json.dumps(dict(base_pairs=len(P2),base_triples=len(P3),pair_circuit_count=nc2,triple_circuit_count=nc3,controls=out),indent=2,sort_keys=True))
