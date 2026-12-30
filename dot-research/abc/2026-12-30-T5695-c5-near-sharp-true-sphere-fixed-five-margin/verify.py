import json,itertools,math,os,sys
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));root_dir=sys.argv[1];z=json.load(open(os.path.join(root_dir,'core.json')));r=json.load(open(os.path.join(p,'input.json')));P=z['points'];M=z['chartScale'];delta=F(r['delta']);assert delta==F(50127,5000000);overrides={tuple(a['triple']):a['weights'] for a in r['weightedCrossOverrides']};X=[]
for v in P:
 q=sum(x*x for x in v);X.append([F(2*M*x,q+M*M)for x in v]+[F(q-M*M,q+M*M)])
assert len(X)==16 and len(set(map(tuple,X)))==16 and all(sum(x*x for x in v)==1 for v in X);X.append([F(0),F(0),F(0),F(1)])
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
def scale(r):
 r=list(map(F,r));d=math.lcm(*(x.denominator for x in r));v=[int(x*d)for x in r];g=math.gcd(*v);return [x//g for x in v]if g else v
cube=list(itertools.product((-1,1),repeat=4));edges=[(i,j)for i,j in itertools.combinations(range(16),2)if sum(a!=b for a,b in zip(cube[i],cube[j]))==1];assert len(edges)==32
# Full exact vertices of every rational cube slab, by endpoint/edge geometry.
V=[];slabChecks=0
for x in X[:-1]:
 q=[dot(x,y)for y in cube];C=set(tuple(map(F,v))for v,a in zip(cube,q)if -2*delta<=a<=0)
 for b in (-2*delta,F(0)):
  for i,j in edges:
   if (q[i]-b)*(q[j]-b)<0:
    t=(b-q[i])/(q[j]-q[i]);assert 0<t<1;C.add(tuple((1-t)*a+t*b1 for a,b1 in zip(cube[i],cube[j])))
 assert C and all(max(map(abs,v))<=1 and -2*delta<=dot(x,v)<=0 for v in C);V.append(sorted(C));slabChecks+=len(C)
# Orthant certificates and exact remaining normal polytope vertex checks.
allTriples={tuple(I)for I in itertools.combinations(z['hardFive'],3)};seen=set();orths=set(itertools.product((-1,1),repeat=4));totalOut=0;totalTests=0;totalFeasible=0;totalVerts=0;vertexGapChecks=0;minOutGap=None;minSphereGap=None;summary=[]
for f in z['stockFiles']:
 a=json.load(open(os.path.join(root_dir,f)));T=tuple(a['triple']);assert T in allTriples and T not in seen;seen.add(T);J=[(i,j)for i in T for j in range(17)if j not in T];D=[[(X[j][k]-X[i][k])/(1 if j==16 else 2)for k in range(4)]for i,j in J];done=set()
 for c in a['excludedOrthants']:
  S=tuple(c['signs']);assert S in orths and S not in done;done.add(S);w=[(j,F(x))for j,x in c['weights']];assert min(x for _,x in w)>0 and sum(x for _,x in w)==1 and len({j for j,_ in w})==len(w);o=min(sum(wi*D[j][k]*S[k]for j,wi in w)for k in range(4));assert o==F(c['certifiedLower'])>delta;gap=o-delta;minOutGap=gap if minOutGap is None else min(minOutGap,gap);totalOut+=1
 if a['remainingSigns'] is None:assert done==orths;summary.append(dict(triple=T,allAmbientOrthantsExcluded=True));continue
 S=tuple(a['remainingSigns']);assert S in orths and S not in done and done|{S}==orths
 A=[scale([x*s for x,s in zip(v,S)]+[delta])for v in D]+[[-int(i==j)for i in range(4)]+[0]for j in range(4)];vertices=set();feas=0;nt=0
 for I in itertools.combinations(range(len(A)),3):
  R=[A[i][:-1]for i in I]+[[1]*4];b=[A[i][-1]for i in I]+[1];e=det(R);nt+=1
  if not e:continue
  v=[det([[b[i]if k==j else x for k,x in enumerate(r)]for i,r in enumerate(R)])for j in range(4)]
  if e<0:e=-e;v=[-x for x in v]
  if any(dot(r[:-1],v)>r[-1]*e for r in A):continue
  assert sum(v)==e and min(v)>=0;feas+=1;vertices.add(tuple(F(x,e)for x in v))
 assert vertices;totalTests+=nt;totalFeasible+=feas;totalVerts+=len(vertices)
 w=[(tuple(I),F(q))for I,q in overrides[T]];assert min(q for _,q in w)>0 and sum(q for _,q in w)==1 and all(i in T and j not in T and j<16 for (i,j),_ in w)
 local=None
 for o in vertices:
  v=[s*x for s,x in zip(S,o)];good=0
  for (i,j),c in w:
   h1=max(dot(v,x)for x in V[i]);h2=max(-dot(v,x)for x in V[j]);g=dot(v,[x-y for x,y in zip(X[j],X[i])])-delta*(h1+h2);good+=c*g
  assert good>0;local=good if local is None else min(local,good);vertexGapChecks+=1
 minSphereGap=local if minSphereGap is None else min(minSphereGap,local);summary.append(dict(triple=T,remainingOrthant=S,vertexSolveTests=nt,feasibleVertexSupports=feas,distinctNormalVertices=len(vertices),positiveWeightedCrossPairs=len(w),minimumStrictWeightedGap=str(local)))
assert seen==allTriples
# Separate upper witness for exactly this hard five: all positions are rational physical coordinates.
u=r['upper'];Iu=tuple(u['target']);assert Iu in allTriples;PD=u['physicalDenominator'];PI=u['physicalIntegers'];Y=[];Q=[]
for x in PI:
 q=sum(v*v for v in x);Y.append([F(2*PD*v,q+PD*PD)for v in x]+[F(q-PD*PD,q+PD*PD)]);Q.append([F(v,PD)for v in x])
assert len(Y)==16 and len(set(map(tuple,Y)))==16 and all(dot(y,y)==1 and y[-1]!=1 for y in Y)
a0=list(map(F,u['normal']));h0=F(u['threshold']);assert h0>a0[-1];sc=0
for i,y in enumerate(Y):assert (dot(a0,y)-h0)*(1 if i in Iu else -1)>0;sc+=1
mx=max(abs(x-y)for v,w in zip(X[:16],Y)for x,y in zip(v,w));upper=F(u['claimedUpper']);assert delta<mx<upper and upper/delta<F(10006,10000)
lam=h0-a0[-1];center=[v/lam for v in a0[:3]];rho=dot(center,center)-(h0+a0[-1])/lam;assert rho>0
for i,q in enumerate(Q):assert (rho-sum((x-y)**2 for x,y in zip(q,center)))*(1 if i in Iu else -1)>0;sc+=1
# Entire actual ordinary ball catalogue of upper witness from exact integer sphere contact cells.
L=[v+[1,sum(x*x for x in v)]for v in PI];Tset=set();ballChecks=0
for I in itertools.combinations(range(16),4):
 a=[(-1)**k*det([[v[j]for j in range(5)if j!=k]for v in [L[i]for i in I]])for k in range(5)];assert a[-1]
 if a[-1]>0:a=[-x for x in a]
 q=[dot(a,v)for v in L];assert all((x==0)==(i in I)for i,x in enumerate(q));ballChecks+=len(q);P0=[i for i,x in enumerate(q)if x>0]
 if len(P0)<=3:
  for K in itertools.combinations(I,3-len(P0)):Tset.add(sum(1<<i for i in P0+list(K)))
assert sum(1<<i for i in Iu)in Tset;Safe=sum(not any(sum(1<<i for i in I)&t==t for t in Tset)for I in itertools.combinations(range(16),5))
print(json.dumps(dict(MATCH=True,actualSpherePointCount=16,hardSafeFive=z['hardFive'],certifiedClosedSphereLInf=str(delta),actualPhysicalLInfSufficient=str(M*delta/4),allTenMissingTripleExclusions=True,orthantDualCertificates=totalOut,normalVertexSolveTests=totalTests,feasibleNormalVertexSupports=totalFeasible,distinctNormalVertices=totalVerts,exactWeightedGapChecks=vertexGapChecks,exactSlabVertices=slabChecks,minimumAmbientOrthantGap=str(minOutGap),minimumSphereWeightedGap=str(minSphereGap),summary=summary,actualHardFiveLossUpper=str(upper),actualSpherePerturbation=str(mx),relativeGapUpper=str(upper/delta-1),strictUpperSphereAndBallScores=sc,upperActualTriple=Iu,upperOrdinaryTriples=len(Tset),upperOrdinarySafeFives=Safe,upperBallContactScores=ballChecks)))
