import json,itertools,math,os
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));P=json.load(open(os.path.join(p,'points.json')));z=json.load(open(os.path.join(p,'true-control.json')));Z=json.loads(open(os.path.join(p,'replay.txt')).readlines()[-1]);n=16;M=10**7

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
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
def sc(a):
 a=list(map(F,a));g=math.lcm(*(x.denominator for x in a));v=[int(x*g)for x in a];d=math.gcd(*v);assert d;return [x//d for x in v]
def mask(J):return sum(1<<i for i in J)
X=[]
for x in P:
 q=dot(x,x);X.append([F(2*M*v,q+M*M)for v in x]+[F(q-M*M,q+M*M)])
I=z['triple'];assert I in Z['individualStrictAmbientControls'];r=next(a for a in Z['tripleRadii']if a['triple']==I);assert r['normal']==z['normal'] and F(r['radius'])==F(Z['exactLocalNecessaryRadius']);rho=F(r['radius']);a=[F(x,max(map(abs,z['normal'])))for x in z['normal']];h=F(z['threshold']);assert a[-1]<h;Y=[];scores=0
for i,(x,t) in enumerate(zip(X,z['tangentParameters'])):
 t=F(t);sg=1 if i in I else -1;q=dot(a,x);v=[b-q*c for b,c in zip(a,x)];vv=dot(v,v);assert dot(v,x)==0
 y=[((1-t*t*vv)*c+2*sg*t*b)/(1+t*t*vv)for c,b in zip(x,v)];assert dot(y,y)==1 and y[-1]!=1 and (dot(a,y)-h)*sg>0;Y.append(y);scores+=1
assert len(set(map(tuple,Y)))==n
mx=max(abs(x-y)for v,w in zip(X,Y)for x,y in zip(v,w));assert rho<mx<F(37,20)*rho
lam=h-a[-1];c=[x/lam for x in a[:3]];R=dot(c,c)-(a[-1]+h)/lam;assert R>0;Q=[[x/(1-y[-1])for x in y[:3]]for y in Y]
for i,x in enumerate(Q):assert (R-sum((v-w)**2 for v,w in zip(x,c)))*(1 if i in I else -1)>0;scores+=1
# Actual full ordinary triple catalogue after the target sphere motion, not merely the targeted request.
E=[sc(v+[F(1)])for v in Y]+[[0,0,0,1,1]];assert all(det([E[i]for i in J])for J in itertools.combinations(range(17),5));T=set();capScores=0
for J in itertools.combinations(range(17),4):
 u=null([E[i]for i in J]);v=[dot(u,x)for x in E];assert all((v[i]==0)==(i in J)for i in range(17));capScores+=len(v)
 for sg in (-1,1):
  if sg*v[-1]>0:continue
  B=[i for i in range(16)if sg*v[i]>0];C=[i for i in J if i<16]
  if len(B)<=3:
   for K in itertools.combinations(C,3-len(B)):T.add(mask(B+list(K)))
L=[sc(v+[F(1),dot(v,v)])for v in Q];T0=set();ballScores=0
for J in itertools.combinations(range(16),4):
 u=null([L[i]for i in J]);assert u[-1]
 if u[-1]>0:u=[-x for x in u]
 v=[dot(u,x)for x in L];assert all((v[i]==0)==(i in J)for i in range(16));ballScores+=len(v);B=[i for i,x in enumerate(v)if x>0]
 if len(B)<=3:
  for K in itertools.combinations(J,3-len(B)):T0.add(mask(B+list(K)))
assert T0==T and mask(I)in T
holes=[I for I in itertools.combinations(range(16),5)if not any(mask(I)&t==t for t in T)];old=[tuple(r['five'])for r in Z['safeFives']];oldRemain=[I for I in old if I in holes]
print(json.dumps(dict(MATCH=True,targetTriple=I,actualNewSphereAndBallScores=scores,actualSphereLInf=str(mx),sphereToAmbientRatio=str(mx/rho),ratioBelow37over20=True,ordinaryTriples=len(T),safeFives=len(holes),oldSafeFivesRetained=len(oldRemain),oldRetained=oldRemain,fullAffineMinors=6188,capScores=capScores,ordinaryContactScores=ballScores)))
