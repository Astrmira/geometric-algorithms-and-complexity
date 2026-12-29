from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random,json
R=random.Random(214291229);C=Counter()
def det(M):
 M=[list(map(F,r)) for r in M];n=len(M);z=F(1)
 for i in range(n):
  p=next((j for j in range(i,n) if M[j][i]),None)
  if p is None:return F(0)
  if p!=i:M[p],M[i]=M[i],M[p];z=-z
  a=M[i][i];z*=a
  for j in range(i+1,n):
   t=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=t*M[i][k]
   M[j][i]=0
 return z
def inv(M):
 n=len(M);d=det(M);assert d
 return [[F((-1)**(i+j))*det([r[:i]+r[i+1:] for k,r in enumerate(M) if k!=j])/d for j in range(n)] for i in range(n)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def facets(P):
 out={}
 for S in combinations(range(len(P)),4):
  H=[[F(1)]+list(P[i]) for i in S]
  N=tuple((-1)**j*det([r[:j]+r[j+1:] for r in H]) for j in range(5))
  if not any(N):continue
  v=[N[0]+dot(N[1:],p) for p in P]
  C['literal_fourpoint_support_tests']+=1
  if any(a>0 for a in v) and any(a<0 for a in v):continue
  if any(a>0 for a in v):N=tuple(-x for x in N)
  S0=frozenset(i for i,a in enumerate(v) if a==0)
  assert all(N[0]+dot(N[1:],p)<=0 for p in P)
  out[S0]=N[1:]
 return out
U=[tuple(F(int(i==j)) for j in range(4)) for i in range(4)]+[tuple(F(-1,2) for i in range(4))]
assert all(dot(u,u)==1 for u in U)
OF=facets(U);assert len(OF)==5
Cf={}
for F0,N in OF.items():
 j,*others=sorted(F0);D=[sub(U[i],U[j]) for i in others]
 G=[[dot(a,b) for b in D] for a in D]
 I=inv(G);Cf[F0]=4*sum(abs(a) for r in I for a in r)
 for row in D:assert dot(row,N)==0
Bi={}
for i in range(5):
 A=[list(N) for F0,N in OF.items() if i in F0]
 assert len(A)==4 and det(A)!=0
 I=inv(A)
 B=sum(I[j][k]**2*dot(A[k],A[k]) for j in range(4) for k in range(4))
 Bi[i]=B
 C['four_independent_incident_normals']+=1
def near(u,w):
 v=dot(u,w);z=tuple(a-v*b for a,b in zip(w,u));s=dot(z,z);assert dot(z,u)==0
 return tuple(((1-s)*a+2*b)/(1+s) for a,b in zip(u,z))
for trial in range(45):
 P=[];groups=[];eps=F(0)
 for i,u in enumerate(U):
  m=2 if trial%3!=0 or i==0 else 1
  T=[]
  base=tuple(F(R.randrange(-5,6),2**(trial%9+16)) for _ in range(4))
  for j in range(m):
   if j==0 and trial%2==0:v=u
   else:
    w=tuple(a+F(R.randrange(-5,6),2**(trial%9+23+3*j)) for a in base)
    v=near(u,w)
    if v in [P[a] for a in T]:v=near(u,tuple(a+F((k==i),2**64) for k,a in enumerate(w)))
   assert v not in P
   assert dot(v,v)==1
   eps=max(eps,dot(sub(v,u),sub(v,u)))
   T.append(len(P));P.append(v)
  groups.append(T)
 FF=facets(P);assert FF
 for i,B in Bi.items():
  assert B*sum(2*Cf[F0] for F0 in OF if i in F0)*eps<1
  C['quantitative_inverse_normal_bounds']+=1
 cross={F0:[] for F0 in OF}
 for F0,N in OF.items():
  for G,M in FF.items():
   if not all(set(groups[i])&set(G) for i in F0):continue
   cross[F0].append(G)
   sc=dot(N,M);a=dot(N,N);b=dot(M,M)
   assert sc>0 and 1-sc*sc/(a*b)<=Cf[F0]*eps
   C['exact_cross_normal_angles']+=1
 for i,grp in enumerate(groups):
  universals=[x for x in grp if all(any(x in G for G in cross[F0]) for F0 in OF if i in F0)]
  assert len(universals)<=1
  C['universal_membership_checks']+=len(grp)
  for a,b in combinations(grp,2):
   d=sub(P[a],P[b]);dd=dot(d,d);assert dd>0
   for F0,N in OF.items():
    if i not in F0:continue
    if any(a in G for G in cross[F0]) and any(b in G for G in cross[F0]):
     assert dot(N,d)**2/dot(N,N)<=2*Cf[F0]*eps*dd
     C['both_local_membership_projection_bounds']+=1
  C['local_cluster_checks']+=1
 C['complete_rational_4polytope_refinements']+=1
 C['actual_refined_facets']+=len(FF)

# Degenerate but exact five-contact refinement: move one clone along the
# old facet x_1+...+x_4=1, intersected with the unit sphere.
center=tuple(F(1,4) for _ in range(4));y=sub(U[0],center);r2=dot(y,y)
for z in range(1,13):
 w=(F(0),F(z,2**24),F(-z,2**24),F(0));assert dot(y,w)==0 and sum(w)==0
 q=dot(w,w)/r2
 a=tuple(c+((1-q)*v+2*ww)/(1+q) for c,v,ww in zip(center,y,w))
 assert a!=U[0] and dot(a,a)==1 and sum(a)==1
 P=[U[0],a]+U[1:];groups=[[0,1],[2],[3],[4],[5]]
 FF=facets(P)
 assert frozenset((0,1,2,3,4)) in FF
 F0=frozenset((0,1,2,3));N=OF[F0];assert dot(N,sub(P[0],P[1]))==0
 eps=dot(sub(a,U[0]),sub(a,U[0]))
 assert all(Bi[i]*sum(2*Cf[S] for S in OF if i in S)*eps<1 for i in range(5))
 univ=[x for x in groups[0] if all(any(x in G and all(set(groups[i])&G for i in S) for G in FF) for S in OF if 0 in S)]
 assert len(univ)<=1
 C['degenerate_both_local_membership_controls']+=1
 C['actual_refined_facets']+=len(FF)

print(json.dumps(C,indent=2,sort_keys=True))

