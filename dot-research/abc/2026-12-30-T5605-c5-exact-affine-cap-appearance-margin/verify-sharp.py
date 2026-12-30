import itertools,json,math,os
from fractions import Fraction as F
assert __debug__
z=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sharp-input.json')))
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
def cofactor(A):return [(-1)**j*det([[v[k]for k in range(4)if k!=j]for v in A])for j in range(4)]
def scale(a):
 d=math.lcm(*(x.denominator for x in a));A=[int(x*d)for x in a];g=math.gcd(*A);return [x//g for x in A]if g else A
def mask(I):return sum(1<<i for i in I)
U=[[F(x)for x in a]for a in z['axes']];assert len(U)==5 and all(dot(u,u)==1 for u in U);X=[v for u in U for v in (u,[-x for x in u])];N=len(X);d=4
# Verify exact base catalogue independently from every normalized slope support.
T=set();slopes=0
for J in itertools.combinations(range(5),4):
 M=[];den=[]
 for i in J:
  a=U[i];e=math.lcm(*(x.denominator for x in a));M.append([int(x*e)for x in a]);den.append(e)
 dd=det(M);assert dd
 for signs in itertools.product((-1,1),repeat=4):
  b=[s*e for s,e in zip(signs,den)];a=[F(det([[b[i]if h==j else x for h,x in enumerate(r)]for i,r in enumerate(M)]),dd)for j in range(4)];h=[dot(a,u)for u in U];A=[2*i+int(x<0)for i,x in enumerate(h)if abs(x)>1];B=[2*i+int(x<0)for i,x in enumerate(h)if abs(x)==1];assert len(B)==4;slopes+=1
  if len(A)<=3:
   for K in itertools.combinations(B,3-len(A)):T.add(mask(A+list(K)))
assert sorted(T)==z['base5']
# Exact facet candidates of convex difference conv(outside)-conv(selected).
minR=None;lim=None;scores=0;tests=0;facets=0;absent=0;rangeR=[]
Diff={(i,j):scale([x-y for x,y in zip(X[i],X[j])])for i in range(N)for j in range(i)}
def diff(i,j):return Diff[i,j]if i>j else [-x for x in Diff[j,i]]
for I in itertools.combinations(range(N),3):
 if mask(I) in T:continue
 J=[j for j in range(N)if j not in I];local=None;seen={};valid=set()
 for r in range(3):
  for A in itertools.combinations(I,r+1):
   for B in itertools.combinations(J,4-r):
    W=[diff(i,A[0])for i in A[1:]]+[diff(j,B[0])for j in B[1:]];assert len(W)==3;v=cofactor(W);tests+=1
    if not any(v):continue
    g=math.gcd(*v);v=[x//g for x in v]
    if next(x for x in v if x)<0:v=[-x for x in v]
    if tuple(v) not in seen:seen[tuple(v)]=[dot(v,x)for x in X];scores+=len(X)
    h=seen[tuple(v)]
    for sg in (-1,1):
     a=[sg*x for x in v];l=[sg*x for x in h];lo=min(l[i]for i in I);hi=max(l[j]for j in J)
     if not all(l[i]==lo for i in A)or not all(l[j]==hi for j in B):continue
     # Candidate hyperplane exposes a face; three independent chosen face differences ensure a facet.
     assert hi>lo
     if tuple(a) in valid:continue
     valid.add(tuple(a))
     r0=(hi-lo)/sum(abs(x)for x in a);facets+=1
     if local is None or r0<local:local=r0
     if minR is None or r0<minR:minR=r0;lim=(I,A,B,a,lo,hi)
 assert local is not None;absent+=1;rangeR.append(local/2)
assert absent==54 and minR>0
# Strict new cap under any rational displacement larger than exact minimum, with explicit coordinate shift.
I,A,B,a,lo,hi=lim;rho=minR/2;eps=F(1001,1000)*rho;h=(lo+hi)/2;P=[];scores0=0
for i,v in enumerate(X):
 sg=1 if i in I else -1;y=[x+sg*eps*((w>0)-(w<0))for x,w in zip(v,a)];assert (dot(a,y)-h)*sg>0;P.append(y);scores0+=1
assert len(set(map(tuple,P)))==N and max(abs(x-y)for v,w in zip(X,P)for x,y in zip(v,w))==eps
# Literal lower comparisons for every missing-mask facet jointly establish no new cap at <= rho.
# A separate true rational sphere perturbation at <3/2 times the sharp ambient lower bound.
ctrl=z['sphereTangentControl'];I0=ctrl['referenceTriple'];assert I0==list(I);a0=[F(x,max(map(abs,ctrl['normal'])))for x in ctrl['normal']];assert [F(x,max(map(abs,a)))for x in a]==a0
q=[dot(a0,v)for v in X];h0=(min(q[i]for i in I0)+max(q[i]for i in range(N)if i not in I0))/2;assert a0[-1]<h0
Y=[];sphereScores=0
for i,(x,q0,t0) in enumerate(zip(X,q,ctrl['parameters'])):
 t=F(t0);assert t>=0;sg=1 if i in I0 else -1;v=[b-q0*c for b,c in zip(a0,x)];vv=dot(v,v);assert dot(v,x)==0
 y=[((1-t*t*vv)*c+2*sg*t*b)/(1+t*t*vv)for c,b in zip(x,v)];assert dot(y,y)==1 and y[-1]!=1 and sg*(dot(a0,y)-h0)>0;Y.append(y);sphereScores+=1
assert len(set(map(tuple,Y)))==N
mx=max(abs(x-y)for u,v in zip(X,Y)for x,y in zip(u,v));assert rho<mx<F(3,2)*rho
lam=h0-a0[-1];center=[x/lam for x in a0[:3]];radius2=dot(center,center)-(a0[-1]+h0)/lam;assert radius2>0
for i,y in enumerate(Y):
 p=[x/(1-y[-1])for x in y[:3]];assert (radius2-sum((x-c)**2 for x,c in zip(p,center)))*(1 if i in I0 else -1)>0;sphereScores+=1
print(json.dumps(dict(MATCH=True,baseUnsignedTriples=len(T),baseSlopeVertices=slopes,missingTriples=absent,faceSupportTests=tests,distinctNormalScoreChecks=scores,validFacetSupports=facets,exactSharpAmbientLInfAppearanceRadius=str(rho),maxOfIndividualMissingRadii=str(max(rangeR)),limitingTriple=list(I),limitingSelectedSupport=list(A),limitingOutsideSupport=list(B),normal=a,strictAboveThresholdPerturbation=str(eps),strictActualNewCapScores=scores0,trueSpherePerturbationRadius=str(mx),sphereToAmbientRatio=str(mx/rho),ratioBelowThreeHalves=True,actualSphereAndOrdinaryBallScores=sphereScores)))
