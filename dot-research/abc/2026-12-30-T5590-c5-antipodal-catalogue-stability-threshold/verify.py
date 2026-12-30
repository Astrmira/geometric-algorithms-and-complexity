import json,itertools,math,os
from fractions import Fraction as F
assert __debug__
z=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'input.json')))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);s=0
 for J in itertools.permutations(range(n)):
  v=(-1)**sum(i>j for i,j in itertools.combinations(J,2))
  for i,j in enumerate(J):v*=A[i][j]
  s+=v
 return s
def solve(A,b):
 d=det(A);return [det([[b[j]if h==i else a for h,a in enumerate(r)]for j,r in enumerate(A)])/d for i in range(len(A))]
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
def mask(I):return sum(1<<i for i in I)
def emb(t):
 q=sum(x*x for x in t);return [2*x/(1+q)for x in t]+[(q-1)/(q+1)]
def inv(x):return [x0/(1-x[-1])for x0 in x[:3]]
def scale(a):
 a=list(map(F,a));d=math.lcm(*(x.denominator for x in a));V=[int(x*d)for x in a];g=math.gcd(*V);return [x//g for x in V]
U=[[F(x)for x in a]for a in z['axes']];assert len(U)==5 and all(dot(u,u)==1 for u in U);assert all(det([U[i]for i in J])for J in itertools.combinations(range(5),4));assert all(det([[1]+[sg*x for x in u] for sg,u in zip(S,U)])for S in itertools.product((-1,1),repeat=5))
baseChecks=0
def base(U):
 global baseChecks
 T=set();m=len(U)
 for J in itertools.combinations(range(m),4):
  for S in itertools.product((-1,1),repeat=4):
   a=solve([U[i]for i in J],list(map(F,S)));v=[dot(a,u)for u in U];A=[2*i+int(x<0)for i,x in enumerate(v)if abs(x)>1];B=[2*i+int(x<0)for i,x in enumerate(v)if abs(x)==1];assert len(B)==4;baseChecks+=len(v)
   if len(A)<=3:
    for K in itertools.combinations(B,3-len(A)):T.add(mask(A+list(K)))
 return T
B4=base(U[:4]);B5=base(U);assert sorted(B4)==z['base4'] and sorted(B5)==z['base5'];assert len(B4)==32 and len(B5)==66
X=[v for u in U[:4]for v in (u,[-x for x in u])];T=z['fourBreakingTarget'];a=list(map(F,z['fourBreakingNormal']));assert len(T)==3 and set(T)=={0,1,3} and mask(T)not in B4 and a[-1]<0;assert all(dot(a,u)==0 for i,u in enumerate(U[:4])if i in (0,2,3))and dot(a,X[3])>0
assert all(dot(a,x)*(1 if i in T else -1)>=0 for i,x in enumerate(X));aa=dot(a,a);c=[x/(-a[-1])for x in a[:3]];rho=1+dot(c,c);createScores=0;disp=[]
for r in z['fourBreakingStocks']:
 e=r['e'];eps=F(1,2**e);Y=[[F(x)for x in v]for v in r['sphere']];P=[[F(x)for x in v]for v in r['physical']];assert c==list(map(F,r['center'])) and rho==F(r['radiusSquared'])
 assert len(set(map(tuple,Y)))==8
 for i,(x,y,p) in enumerate(zip(X,Y,P)):
  if dot(a,x)==0:
   sig=1 if i in T else -1;assert y==[((1-eps*eps*aa)*v+2*sig*eps*w)/(1+eps*eps*aa)for v,w in zip(x,a)]
  else:assert y==x
  assert dot(y,y)==1 and y[-1]!=1 and inv(y)==p and emb(p)==y
  assert dot(a,y)*(1 if i in T else -1)>0 and (rho-sum((v-w)**2 for v,w in zip(p,c)))*(1 if i in T else -1)>0;createScores+=2
 disp.append(max(abs(x-y)for u,v in zip(X,Y)for x,y in zip(u,v)))
 assert all(abs(x-y)<=4*eps for u,v in zip(X,Y)for x,y in zip(u,v))
assert len(disp)==4 and all(x>y>0 for x,y in zip(disp,disp[1:]))
# Actual unsigned affine cap catalogue, optionally excluding the north pole.
def caps(E,N):
 T=set();checks=0
 for J in itertools.combinations(range(len(E)),4):
  a=null([E[i]for i in J]);v=[dot(a,x)for x in E];assert all((x==0)==(i in J)for i,x in enumerate(v));checks+=len(v)
  for sg in (-1,1):
   if len(E)>N and sg*v[-1]>0:continue
   A=[i for i,x in enumerate(v[:N])if sg*x>0];B=[i for i in J if i<N]
   if len(A)<=3:
    for K in itertools.combinations(B,3-len(A)):T.add(mask(A+list(K)))
 return T,checks
X5=[v for u in U for v in (u,[-x for x in u])];samples=[]
for r in z['fiveStableStocks']:
 Y=[[F(x)for x in v]for v in r['sphere']];P=[[F(x)for x in v]for v in r['physical']];N=len(Y);assert N==10 and len(set(map(tuple,Y)))==N and all(dot(v,v)==1 and inv(v)==p and emb(p)==v for v,p in zip(Y,P));assert all(Y[2*i]!=[-x for x in Y[2*i+1]]for i in range(5))
 E=[scale(v+[F(1)])for v in Y];S=E+[[0,0,0,1,1]];assert all(det([S[i]for i in J])for J in itertools.combinations(range(N+1),5))
 T,checks=caps(E,N);assert T==B5
 C0,capPoleChecks=caps(S,N);L=[scale(v+[F(1),sum(x*x for x in v)])for v in P];T0=set();ballChecks=0
 for J in itertools.combinations(range(N),4):
  a=null([L[i]for i in J]);assert a[-1]!=0
  if a[-1]>0:a=[-x for x in a]
  h=[dot(a,x)for x in L];assert all((x==0)==(i in J)for i,x in enumerate(h));ballChecks+=len(h);A=[i for i,x in enumerate(h)if x>0]
  if len(A)<=3:
   for K in itertools.combinations(J,3-len(A)):T0.add(mask(A+list(K)))
 assert T0==C0<=B5
 d=max(abs(x-y)for u,v in zip(X5,Y)for x,y in zip(u,v));samples.append(dict(unsignedTriples=len(T),ordinaryTriples=len(T0),affineMinorsIncludingPole=math.comb(N+1,5),allCapScores=checks,poleCapScores=capPoleChecks,ordinaryContactScores=ballChecks,maximumDisplacement=str(d)))
print(json.dumps(dict(MATCH=True,linearGPChecks=5,signedAffineChecks=32,baseFourPairsCaps=len(B4),baseFivePairsCaps=len(B5),baseSlopeScores=baseChecks,actualFourPairBreakingStocks=len(disp),newRealBallTriple=z['fourBreakingTarget'],fourPairStrictActualSphereAndBallScores=createScores,strictOriginalAbsence=True,allFivePairCataloguesIdentical=True,fivePairPhysicalControls=samples)))
