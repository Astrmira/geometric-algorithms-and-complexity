import json,itertools,math,os
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__))
z=json.load(open(os.path.join(p,'input.json')))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);d=0
 for J in itertools.permutations(range(n)):
  v=(-1)**sum(i>j for i,j in itertools.combinations(J,2))
  for i,j in enumerate(J):v*=A[i][j]
  d+=v
 return d
def trans(A):return list(map(list,zip(*A)))
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
A=[list(map(F,a))for a in z['A']];G=[[F(1)]+a for a in A];V=z['V'];n=len(G);assert n==8
assert all(det([G[i]for i in I])and det([V[i]for i in I])for I in itertools.combinations(range(n),4))
assert all(dot(g,v)==0 for g in trans(G)for v in trans(V));assert all(sum(v)==0 for v in trans(V))
q=list(map(F,z['q']));u=list(map(F,z['u']));S=list(map(F,z['separator']));assert q[0]==u[0]==1
# Three supporting depth-2 planes intersect exactly at q.
T=z['triangles'];assert len(T)==3;R=[];supportChecks=0
for k,I in enumerate(T):
 w=null([G[i]for i in I]);assert any(w);assert dot(w,G[k])!=0
 if dot(w,G[k])>0:w=[-x for x in w]
 assert all(dot(w,G[j])>0 for j in range(n)if j not in I and j!=k)and dot(w,q)==0
 R.append(w);supportChecks+=n
 # Nonnegative exact barycentric coordinates by Cramer on some independent three rows.
 for J in itertools.combinations(range(4),3):
  M=[[G[i][j]for i in I]for j in J];d=det(M)
  if d:break
 else:raise AssertionError
 x=[det([[q[J[a]]if b==c else M[a][b]for b in range(3)]for a in range(3)])/d for c in range(3)]
 assert min(x)>0 and all(sum(x[b]*G[i][j]for b,i in enumerate(I))==q[j]for j in range(4))
assert det([w[1:]for w in R]);assert [sum(w[j]for w in R)for j in range(4)]==S
# Every delete-one hull full dimension; q is on three supporting lines/planes and u strictly inside every hull.
facetChecks=0
for i in range(n):
 I=[j for j in range(n)if j!=i]
 for J in itertools.combinations(I,3):
  w=null([G[j]for j in J]);vals=[dot(w,G[j])for j in I if j not in J]
  if min(vals)>0 or max(vals)<0:
   sig=1 if min(vals)>0 else -1;assert sig*dot(w,q)>=0 and sig*dot(w,u)>0;facetChecks+=1
# All Radon points: exact homogeneous positive-side/negative-side circuit arithmetic.
D=set()
for I in itertools.combinations(range(n),5):
 c=null(trans([G[i]for i in I]));assert all(c) and sum(c)==0 and all(sum(x*G[i][k]for x,i in zip(c,I))==0 for k in range(4));a=sum(x for x in c if x>0)
 x=tuple(sum(t*G[i][j]for t,i in zip(c,I)if t>0)/a for j in range(4));assert x[0]==1;D.add(x)
mu=min(dot(S,x)for x in D);delta=dot(S,u);assert 0<delta<mu==F(z['minimumRadonSeparator']) and delta==F(z['targetSeparator']) and dot(S,q)==0
# Independently compute projected generator profiles of the rank-four arrangement. Exact equality with circuit catalogue.
Z=set()
for I in itertools.combinations(range(n),3):
 w=null([V[i]for i in I]);a=[abs(dot(w,v))for v in V];assert sum(x>0 for x in a)==5
 x=tuple(dot(a,g)/sum(a) if isinstance(dot(a,g),F)else F(dot(a,g),sum(a))for g in trans(G));assert x[0]==1;Z.add(x)
assert Z==D and len(D)==56
# Positive profile realizing the strict convex gauge with G^T s=u.
s=list(map(F,z['s']));sl=[[F(x)for x in a]for a in z['slackRepresentations']];H=[[F(x)for x in h]for h in z['normals']];assert all(x>0 for x in s)
assert [sum(w[j]for w in sl)/n for j in range(n)]==s
assert [dot(s,g)for g in trans(G)]==u;scoreChecks=0
for i,(w,h) in enumerate(zip(sl,H)):
 assert w[i]==0 and min(w[j]for j in range(n)if j!=i)>0 and [dot(w,g)for g in trans(G)]==u
 for j,v in enumerate(V):
  assert s[j]-dot(h,v)==w[j];scoreChecks+=1
  assert (dot(h,v)/s[j]==1)if j==i else (dot(h,v)/s[j]<1)
# Strict convex hull witnesses can be uniformly increased slightly to strict singleton caps at common threshold one.
strictScores=0
for i,h in enumerate(H):
 k=1+min([F(1)]+[s[j]/dot(h,V[j])-1 for j in range(n)if j!=i and dot(h,V[j])>0])/2;assert k>1
 for j in range(n):assert (k*dot(h,V[j])-s[j])*(1 if i==j else -1)>0;strictScores+=1
print(json.dumps(dict(MATCH=True,physicalRankFourRays=n,bothFullMinorChecks=2*math.comb(n,4),kernelEquations=16,positiveKernel=True,depthSupportChecks=supportChecks,deleteOneFacetChecks=facetChecks,radonCircuits=math.comb(n,5),projectedGenerators=math.comb(n,3),distinctRadonGenerators=len(D),strictGaugeExposures=scoreChecks,strictSingletonScores=strictScores,separatorMinimum=str(mu),separatorTarget=str(delta),strictGap=True)))
