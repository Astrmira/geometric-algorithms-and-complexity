import itertools,json,math,os
from fractions import Fraction as F
assert __debug__
z=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'signed-input.json')))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);s=1;D=[list(map(int,r))for r in A];p=1
 for k in range(n-1):
  i=next((i for i in range(k,n)if D[i][k]),None)
  if i is None:return 0
  if i!=k:D[i],D[k]=D[k],D[i];s=-s
  q=D[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    a=D[i][j]*q-D[i][k]*D[k][j];assert a%p==0;D[i][j]=a//p
   D[i][k]=0
  p=q
 return s*D[-1][-1]
def cofactor(A):return [(-1)**j*det([[v[k]for k in range(len(v))if k!=j]for v in A])for j in range(len(A[0]))]
def scale(r):
 den=math.lcm(*(a.denominator for a in r));return [int(a*den)for a in r],den
def mask(I):return sum(1<<i for i in I)
U=[[F(x)for x in a]for a in z['axes']];assert len(U)==5 and all(dot(u,u)==1 for u in U);X=[v for u in U for v in (u,[-x for x in u])];A=[v+[F(-1)]for v in X];N=len(A);D=len(A[0]);ax=[scale(v)for v in A];J0=list(itertools.combinations(range(N),D));delta=min(F(abs(det([ax[i][0]for i in J])),math.prod(ax[i][1]for i in J))for J in J0 if det([ax[i][0]for i in J]))
R=max(F(1),*(abs(x)for v in X for x in v));eta0=delta/(D*math.factorial(D)*R**(D-1));eps0=eta0/(2*(D-1));assert eps0==F(587562773,132495410750000)
# Independently reconstruct base cap catalogue by exact via feasible slope vertices.
# For each support of four distinct axes solve U a = signs using scaled integer rows and Cramer.
T=set();slopeChecks=0
for J in itertools.combinations(range(5),4):
 R0=[scale(U[i])for i in J];M=[x[0]for x in R0];d=det(M);assert d
 for S0 in itertools.product((-1,1),repeat=4):
  b=[sg*e for sg,(_,e)in zip(S0,R0)];q=[F(det([[b[i]if k==j else a for k,a in enumerate(r)]for i,r in enumerate(M)]),d)for j in range(4)];h=[dot(q,u)for u in U];B=[2*i+int(x<0)for i,x in enumerate(h)if abs(x)==1];A0=[2*i+int(x<0)for i,x in enumerate(h)if abs(x)>1];assert len(B)==4;slopeChecks+=len(h)
  if len(A0)<=3:
   for K in itertools.combinations(B,3-len(A0)):T.add(mask(A0+list(K)))
assert sorted(T)==z['base5'] and len(T)==66
# Signed homogeneous hulls of every genuinely missing cap. Independent facet reconstruction proves exact interior origin.
count=0;tests=0;facetCount=0;minEta=None;limiting=None
for I in itertools.combinations(range(N),3):
 t=mask(I)
 if t in T:continue
 S=[1 if t>>i&1 else -1 for i in range(N)];B=[[sg*x for x in a]+[den]for sg,(a,den)in zip(S,ax)];f=0
 for J in J0:
  a=cofactor([B[i]for i in J]);tests+=1
  if not any(a):continue
  h=[dot(a,v)for v in B];assert all(h[i]==0 for i in J)
  if max(h)>0 and min(h)<0:continue
  if max(h)==min(h)==0:raise AssertionError('full-dimensional hull failed')
  if max(h)>0:a=[-x for x in a];h=[-x for x in h]
  assert max(h)==0 and min(h)<0 and a[-1]<0
  eta=F(-a[-1],sum(abs(x)for x in a[:-1]));assert eta>=eta0
  f+=1
  if minEta is None or eta<minEta:minEta=eta;limiting=(list(I),list(J),a)
 assert f>0;facetCount+=f;count+=1
# Contained cube radius minEta yields exact stronger displacement radius eta/(2d).
assert count==54 and minEta>0;eps1=minEta/(2*(D-1));assert eps1>=eps0
# Actual previously verified perturbed sphere controls are contained even in the general formula radius.
cs=[]
for r in z['fiveStableStocks']:
 Y=[[F(x)for x in a]for a in r['sphere']];assert len(Y)==N and all(dot(v,v)==1 for v in Y);mx=max(abs(x-y)for u,v in zip(X,Y)for x,y in zip(u,v));assert mx<=eps0;cs.append(str(mx))
print(json.dumps(dict(MATCH=True,baseUnsignedTriples=len(T),missingTriples=count,baseSlopeScores=slopeChecks,allBaseNonzeroMinorMinimum=str(delta),genericRadius=str(eps0),facetSupportTests=tests,signedHullFacets=facetCount,exactUniformSignedHullCubeRadius=str(minEta),strongerAllMissingRadius=str(eps1),limitingTriple=limiting[0],limitingSupport=limiting[1],literalPerturbedStocksWithinGenericRadius=len(cs))))
