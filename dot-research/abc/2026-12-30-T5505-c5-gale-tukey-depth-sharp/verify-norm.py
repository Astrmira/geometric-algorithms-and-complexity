import json,itertools,math,os
from fractions import Fraction as F
assert __debug__
z=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'norm-input.json')))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);r=0
 for J in itertools.permutations(range(n)):
  v=(-1)**sum(i>j for i,j in itertools.combinations(J,2))
  for i,j in enumerate(J):v*=A[i][j]
  r+=v
 return r
def trans(A):return list(map(list,zip(*A)))
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
G=[[1]+a for a in z['A']];V=z['V'];n=len(V);assert n==len(G)==8
assert all(det([G[i]for i in I])and det([V[i]for i in I])for I in itertools.combinations(range(n),4))
assert all(dot(g,v)==0 for g in trans(G)for v in trans(V));assert all(sum(v)==0 for v in trans(V))
s=list(map(F,z['s']));H=[[F(x)for x in h]for h in z['supportNormals']];assert min(s)>0 and sum(s)==1
smin=None;scores=0;sscores=0
for i,h in enumerate(H):
 for j,v in enumerate(V):
  t=dot(h,v);assert t==s[j] if i==j else abs(t)<s[j]
  if i!=j:
   m=s[j]-abs(t);smin=m if smin is None else min(smin,m)
  scores+=1
 q=1+min([F(1)]+[s[j]/abs(dot(h,V[j]))-1 for j in range(n)if j!=i and dot(h,V[j])])/2;assert q>1
 for j,v in enumerate(V):
  h0=q*dot(h,v);assert h0+s[j]>0 and (h0-s[j])*(1 if i==j else -1)>0;sscores+=2
q=[dot(s,g)for g in trans(G)];assert q==list(map(F,z['u']));S=z['separator'];assert dot(S,q)==F(z['targetSeparator'])<0
R=[]
for I in itertools.combinations(range(n),5):
 c=null(trans([G[i]for i in I]));assert all(c) and sum(c)==0 and all(sum(x*G[i][j]for x,i in zip(c,I))==0 for j in range(4));a=sum(x for x in c if x>0)
 u=tuple(F(sum(x*G[i][j]for x,i in zip(c,I)if x>0),a)for j in range(4));assert u[0]==1 and dot(S,u)>=0;R.append(u)
assert len(set(R))==47 and min(dot(S,u)for u in R)==0
I=z['radonFacet'];assert len(set(I))==3 and all(dot(S,R[j])==0 for j in I)
assert any(det([[R[i][j]for j in J]for i in I])for J in itertools.combinations(range(4),3))
G0=set()
for I in itertools.combinations(range(n),3):
 w=null([V[i]for i in I]);a=[abs(dot(w,v))for v in V];assert sum(bool(x)for x in a)==5
 u=tuple(F(dot(a,g),sum(a))for g in trans(G));assert u[0]==1 and dot(S,u)>=0;G0.add(u)
assert G0==set(R)
# The symmetric polytope conv{+/-v_i/s_i} contains origin internally, spans R4, and every listed signed point is exposed.
# These are direct physical norm certificates, no optimizer conclusions are trusted.
print(json.dumps(dict(MATCH=True,rays=n,bothFullMinorChecks=2*math.comb(n,4),kernelEquations=16,strictSymmetricSupportScoreChecks=scores,strictSignedSingletonScores=sscores,minimumSymmetricMargin=str(smin),radonCircuits=len(R),distinctProjectedGenerators=len(G0),separatorTarget=str(dot(S,q)),allGeneratorSeparations=True,facetRankThree=True)))
