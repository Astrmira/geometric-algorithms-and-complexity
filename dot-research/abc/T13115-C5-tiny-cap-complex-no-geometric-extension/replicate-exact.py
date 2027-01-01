
import json,sys,itertools as it,math,functools
from fractions import Fraction as Q
import sympy as sy
d=json.loads(sys.stdin.read());X=[tuple(x) for x in d['X']];n=len(X)
V=[x+(sum(z*z for z in x),1) for x in X]
P=[list(x[:-1]) for x in V];H=V+[(0,0,0,1,0)]
def det(A):
 A=[list(map(int,r)) for r in A];D=1;sg=1
 for i in range(len(A)-1):
  k=next((j for j in range(i,len(A)) if A[j][i]),None)
  if k is None:return 0
  if k!=i:A[k],A[i]=A[i],A[k];sg=-sg
  a=A[i][i]
  for j in range(i+1,len(A)):
   for k in range(i+1,len(A)):
    b=A[j][k]*a-A[j][i]*A[i][k];assert b%D==0;A[j][k]=b//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def primitive(v):
 g=functools.reduce(math.gcd,v);assert g;return tuple(x//g for x in v)
def normal(A):
 return primitive(tuple((-1)**j*det([r[:j]+r[j+1:] for r in A]) for j in range(5)))
# General position of all finite 5-lifts and all finite4+pole
assert all(det([H[j] for j in I]) for I in it.combinations(range(n+1),5))
traces={};I4=list(it.combinations(range(n+1),4))
for I in I4:
 W=normal([H[j] for j in I]);assert all(dot(W,H[j])==0 for j in I)
 for sign in (-1,1):
  W0=tuple(sign*a for a in W);A=[dot(W0,h) for h in H]
  if A[-1]>0:continue
  S=tuple(j for j in range(n) if A[j]>0);J0=[j for j in I if j<n]
  if len(S)>3:continue
  for J in it.combinations(J0,3-len(S)):
   T=tuple(sorted(S+J))
   if T in traces:continue
   # Rational perturbation assigning all four anchor signs, including negative pole.
   M=sy.Matrix([H[j] for j in I]);b=sy.Matrix([1 if j in T else -1 for j in I])
   u0=M.gauss_jordan_solve(b)[0];u0=u0.subs({s:0 for s in u0.free_symbols})
   u=tuple(Q(x) for x in u0);assert all(dot(u,H[j])==(1 if j in T else -1) for j in I)
   C=[dot(u,h) for h in H];epsilon=min([Q(1)]+[Q(abs(a),2*abs(c)) for a,c in zip(A,C) if a and c])
   l=tuple(Q(a)+epsilon*c for a,c in zip(W0,u));assert l[3]<0
   center=tuple(-l[j]/(2*l[3]) for j in range(3));R2=dot(center,center)-l[4]/l[3];assert R2>0
   powers=[R2-sum((a-b)**2 for a,b in zip(center,x)) for x in X]
   assert 0 not in powers and tuple(j for j,p in enumerate(powers) if p>0)==T
   traces[T]={"center":list(map(str,center)),"radius2":str(R2),"powers":list(map(str,powers)),"anchor":I}
assert sorted(traces)==[tuple(t) for t in d["T"]]
# Circuit vectors exact, indexed by positive/negative support.
circuits=[]
for I in it.combinations(range(n),6):
 w=primitive(tuple((-1)**j*det([V[I[k]] for k in range(6) if k!=j]) for j in range(6)))
 assert all(dot(w,[V[i][k] for i in I])==0 for k in range(5))
 pp=tuple(i for i,a in zip(I,w) if a>0);nn=tuple(i for i,a in zip(I,w) if a<0);assert min(len(pp),len(nn))>=2
 circuits.append((I,w,pp,nn))
# All sphere-triangle faces straight-line properly intersect. For full triangulation search,
# enumerate simplices that are geometrically compatible with every requested triangle.
def compatible(A,B):
 a=set(A);b=set(B)
 return not any((set(p)<=a and set(q)<=b) or (set(p)<=b and set(q)<=a) for I,w,p,q in circuits)
assert all(compatible(A,B) for A,B in it.combinations(traces,2))
F=[]
for I in it.combinations(range(n),4):
 W=normal([V[j] for j in I]);S=[dot(W,V[j]) for j in range(n) if j not in I]
 if all(x>0 for x in S) or all(x<0 for x in S):F.append(I)
vol=sum(abs(det([V[j] for j in (0,)+I])) for I in F if 0 not in I)
simp=[I for I in it.combinations(range(n),5) if all(compatible(I,T) for T in traces)]
vals=[abs(det([V[j] for j in I])) for I in simp]
adj=[sum(1<<j for j,B in enumerate(simp) if i<j and compatible(A,B)) for i,A in enumerate(simp)]
goal=(1<<len(traces))-1
cov=[sum(1<<j for j,T in enumerate(traces) if set(T)<=set(I)) for I in simp]
# Full exhaustive clique enumeration, exact volume and required triangle cover.
count=0;complete=[];bestvol=0;bestcov=0
def search(avail,v,C,chosen):
 global count,bestvol,bestcov
 count+=1;bestvol=max(bestvol,v);bestcov=max(bestcov,C.bit_count())
 if v==vol:
  if C==goal:complete.append(chosen)
  return
 if v>vol:return
 while avail:
  a=avail & -avail;avail-=a;i=a.bit_length()-1
  search(avail&adj[i],v+vals[i],C|cov[i],chosen+[i])
search((1<<len(simp))-1,0,0,[])
assert not complete
# Direct forced ridge certificate, independent of clique enumeration:
P0=[tuple(x) for x in d['pairs']];assert set(F)=={tuple(sorted(I)) for I in it.product(*P0)}
elig={I for I in it.combinations(range(n),5) if all(not (set(p)<=set(I) and q in P0 or set(q)<=set(I) and p in P0) for I0,w,p,q in circuits)}
assert elig==set(simp)
def facet_side(f,I):
 a=next(j for j in I if j not in f);w=normal([V[j] for j in f]);return 1 if dot(w,V[a])>0 else -1
forced=[]
for f in F:
 cand=[I for I in simp if set(f)<=set(I)]
 if len(cand)!=1:continue
 U=cand[0]
 for J in it.combinations(U,4):
  if J in F:continue
  q=facet_side(J,U)
  other=[I for I in it.combinations(range(n),5) if set(J)<=set(I) and facet_side(J,I)!=q]
  admiss=[I for I in other if I in elig and compatible(U,I)]
  if not admiss:
   reasons=[]
   for I in other:
    rr=[(I0,p,q0) for I0,w,p,q0 in circuits if (set(p)<=set(I) and q0 in P0) or (set(q0)<=set(I) and p in P0)]
    if rr:reasons.append((I,"required_edge_Radon",rr))
    else:reasons.append((I,"incompatible_with_forced",[ (I0,p,q0) for I0,w,p,q0 in circuits if (set(p)<=set(I) and set(q0)<=set(U)) or (set(q0)<=set(I) and set(p)<=set(U)) ]))
   forced.append({"boundary_facet":f,"unique_simplex":U,"open_inner_ridge":J,"opposite_candidates":reasons})
assert forced
print(json.dumps({"forced_ridges":forced,"coordinates":X,"traces":[{"T":T,**traces[T]} for T in sorted(traces)],"radon_circuit_count":len(circuits),"all_triangle_pairs_proper":True,"hull_facets":F,"volume_times_24":vol,"allowed_simplices":simp,"allowed_volumes":vals,"compatibility_higher_masks":adj,"clique_nodes":count,"max_covered_volume":bestvol,"max_triangle_count":bestcov,"complete_triangulations":[[simp[i] for i in J] for J in complete]},sort_keys=True))
