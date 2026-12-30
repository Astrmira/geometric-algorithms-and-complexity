import json,itertools,math,os
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));z=json.load(open(os.path.join(p,'joint-control.json')));Z=json.loads(open(os.path.join(p,'replay.txt')).readlines()[-1]);n=16;M=z['den'];P=z['points'];I0=[tuple(I)for I in z['targets']]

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
Y=[];Q=[]
for x in P:
 q=dot(x,x);Y.append([F(2*M*v,q+M*M)for v in x]+[F(q-M*M,q+M*M)]);Q.append([F(v,M)for v in x])
assert len(set(map(tuple,Y)))==n and all(dot(y,y)==1 and y[-1]!=1 for y in Y)
base=json.load(open(os.path.join(p,'points.json')));X=[];m0=10**7
for x in base:
 q=dot(x,x);X.append([F(2*m0*v,q+m0*m0)for v in x]+[F(q-m0*m0,q+m0*m0)])
mx=max(abs(x-y)for u,v in zip(X,Y)for x,y in zip(u,v))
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
assert T0==T and all(mask(I)in T for I in I0)
holes=[I for I in itertools.combinations(range(16),5)if not any(mask(I)&t==t for t in T)];old=[tuple(r['five'])for r in Z['safeFives']];oldRemain=[I for I in old if I in holes]
assert not oldRemain
print(json.dumps(dict(MATCH=True,simultaneouslyRepairedOldSafeFives=len(old),actualTargets=I0,allTargetsStrictTrueOrdinary=True,ordinaryTriples=len(T),newSafeFives=len(holes),oldSafeFivesRetained=len(oldRemain),sphereLInf=str(mx),fullAffineMinors=6188,capScores=capScores,ordinaryContactScores=ballScores)))
