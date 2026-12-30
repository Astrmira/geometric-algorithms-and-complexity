import json,itertools,math,os,sys
from fractions import Fraction as F
assert __debug__
z=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),sys.argv[1])))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);s=0
 for J in itertools.permutations(range(n)):
  v=(-1)**sum(i>j for i,j in itertools.combinations(J,2))
  for i,j in enumerate(J):v*=A[i][j]
  s+=v
 return s
def trans(A):return list(map(list,zip(*A)))
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
V=z['V'];G=z['G'];n=len(V);k=len(G[0]);assert n==9 and k==5 and all(v[0]==1 for v in G)
assert all(det([V[i]for i in I])for I in itertools.combinations(range(n),4));assert all(det([G[i]for i in I])for I in itertools.combinations(range(n),k));assert all(dot(v,g)==0 for v in trans(V)for g in trans(G));assert all(sum(v)==0 for v in trans(V))
s=list(map(F,z['s']));H=[[F(x)for x in h]for h in z['normals']];assert min(s)>0 and sum(s)==1
sm=None;ss=0
for i,h in enumerate(H):
 for j,v in enumerate(V):
  a=dot(h,v);assert a==s[i] if i==j else abs(a)<s[j]
  if i!=j:sm=s[j]-abs(a)if sm is None else min(sm,s[j]-abs(a))
  ss+=1
T=z['requests'];assert len(T)==3 and sorted(t.bit_count()for t in T)==[3,4,5];ns=0
for t,h in zip(T,z['requestNormals']):
 a=list(map(F,h));assert all((dot(a,v)-s[i])*(1 if t>>i&1 else -1)>0 for i,v in enumerate(V));ns+=n
W=z['walls'];assert len(W)==4 and set(w['request']for w in W)==set(T);C=[F(0)]*k
for w in W:
 c=w['galeNormal'];r=w['row'];a=F(w['weight']);t=w['request'];assert a>0 and [dot(c,g)for g in G]==r
 assert sum(bool(x)for x in r)==5 and all(dot(r,v)==0 for v in trans(V))
 assert all(x<=0 if t>>i&1 else x>=0 for i,x in enumerate(r))and dot(r,s)>0
 C=[x+a*y for x,y in zip(C,c)]
D=[];P=[];A=[]
for I in itertools.combinations(range(n),3):
 h=null([V[i]for i in I]);a=[dot(h,v)for v in V];l=sum(abs(x)for x in a);assert sum(bool(x)for x in a)==6 # rank-four generic V, 9-3=6 supported
 p=[F(abs(x),l)for x in a];q=tuple(dot(p,g)for g in trans(G));assert q[0]==1 and dot(C,q)<0;D.append(q);P.append(p);A.append([F(x,l)for x in h])
assert max(dot(C,q)for q in D)==F(z['maximumResidual'])<0
R=[]
for J in itertools.combinations(range(n),k+1):
 c=null(trans([G[i]for i in J]));assert all(c) and sum(c)==0;a=sum(x for x in c if x>0);q=tuple(F(sum(x*G[i][j]for x,i in zip(c,J)if x>0),a)for j in range(k));assert q[0]==1 and dot(C,q)<0;R.append(q)
assert set(R)==set(D)
# Each pair has a true common positive zonoid norm, not merely approximate relaxed wall feasibility.
metricCount=0;metricScores=0;pairScores=0;pairSupport=0;cnt=0
for pc in z['pairControls']:
 U=pc['requests'];assert len(U)==2 and set(U)<=set(T);w=list(map(F,pc['generatorWeights']));assert len(w)==len(P)and min(w)>0 and sum(w)==1
 t=[sum(x*g[i]for x,g in zip(w,P))for i in range(n)];assert t==list(map(F,pc['s'])) and min(t)>0
 # Actual signed support through the finite sum of absolute linear functions.
 for i,v in enumerate(V):
  h=[sum(c*((dot(a,v)>0)-(dot(a,v)<0))*a[l]for c,a in zip(w,A))for l in range(4)]
  for j,u in enumerate(V):
   q=dot(h,u);assert q==t[j] if i==j else abs(q)<t[j];pairSupport+=1
 for m,h0 in zip(U,pc['requestNormals']):
  h=list(map(F,h0));assert all((dot(h,v)-t[i])*(1 if m>>i&1 else -1)>0 for i,v in enumerate(V));pairScores+=n
 if 'metricFactor' in pc:
  L=[[F(x)for x in row]for row in pc['metricFactor']];assert det(L)!=0
  rho=[sum(dot(v,a)**2 for a in trans(L))for v in V];assert min(rho)>0
  for t,h0 in zip(U,pc['metricNormals']):
   h=list(map(F,h0))
   for i,v in enumerate(V):
    a=dot(h,v)
    if t>>i&1:assert a>0 and a*a>rho[i]
    else:assert a<=0 or a*a<rho[i]
    metricScores+=1
  metricCount+=1
 cnt+=1
assert cnt==3 and {tuple(sorted(pc['requests']))for pc in z['pairControls']}==set(itertools.combinations(sorted(T),2))
print(json.dumps(dict(MATCH=True,actualRays=n,rank4AndRank5Minors=math.comb(n,4)+math.comb(n,k),kernelEquations=4*k,normSupportChecks=ss,minimumNormSupportMargin=str(sm),actualCommonNormRequests=len(T),requestCardinalities=sorted(t.bit_count()for t in T),strictCapScores=ns,positiveDualWalls=len(W),exactGenerators=len(D),independentRadonCircuits=len(R),distinctGenerators=len(set(D)),maximumStrictResidual=z['maximumResidual'],properPairsZonoid=cnt,properPairGeneratorWeights=cnt*len(P),properPairActualNormSupportChecks=pairSupport,properPairStrictCapScores=pairScores,properPairTrueSPDControls=metricCount,properPairTrueSphereStrictScores=metricScores)))
