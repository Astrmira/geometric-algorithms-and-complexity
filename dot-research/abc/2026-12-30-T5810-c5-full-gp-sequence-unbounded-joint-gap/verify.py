import itertools,json,math,os,sys,hashlib
from fractions import Fraction as F
assert __debug__
z=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'input.json')));raw=open(os.path.join(sys.argv[1],'input.json'),'rb').read();assert hashlib.sha256(raw).hexdigest()=='006fd78e58ba18c469a419fb4da303b3b0e1bea3b6320c4909e038b710ed92f7';base=json.loads(raw);assert z['points']==base['points'] and z['scale']==base['scale'] and z['baseSafe']==base['safe'] and z['baseStrict']==base['strict'] and z['weakCoverTargets']==[c['triple']for c in base['weakCover']];P=z['points'];M=z['scale'];D=z['direction'];delta=F(1,19200);n=16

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
def sc(r):
 d=math.lcm(*(x.denominator for x in r));a=[int(x*d)for x in r];g=math.gcd(*a);return [x//g for x in a]
def emb(p):
 q=dot(p,p);return [2*x/(1+q)for x in p]+[(q-1)/(q+1)]
def mask(I):return sum(1<<i for i in I)
Q0=[[F(x,M)for x in p]for p in P];X=[emb(q)for q in Q0];assert len(X)==16 and len(set(map(tuple,X)))==16 and all(dot(x,x)==1 for x in X);Fives=[mask(I)for I in itertools.combinations(range(16),5)];baseSafe=set(z['baseSafe']);strict=set(z['baseStrict']);assert len(baseSafe)==1036 and len(strict)==90 and baseSafe=={f for f in Fives if not any(t&f==t for t in strict)}
baseHope=set(z['weakCoverTargets']);assert all(any(t&f==t for t in baseHope)for f in baseSafe)
for e in (24,48):
 t=F(1,2**e);Q=[[a+t*b for a,b in zip(q,d)]for q,d in zip(Q0,D)];Y=[emb(q)for q in Q];assert all(dot(y,y)==1 and y[-1]!=1 for y in Y)and len(set(map(tuple,Y)))==16
 r=max(abs(x-y)for v,w in zip(X,Y)for x,y in zip(v,w));assert 0<r<delta/2;ratio=(delta-r)/r;E=[sc(y+[F(1)])for y in Y]+[[0,0,0,1,1]];assert all(det([E[i]for i in J])for J in itertools.combinations(range(17),5));T=set();cs=0;bs=0
 for J in itertools.combinations(range(17),4):
  a=null([E[i]for i in J]);v=[dot(a,y)for y in E];assert all((x==0)==(i in J)for i,x in enumerate(v));cs+=len(v)
  for s in(-1,1):
   if s*v[-1]>0:continue
   A=[i for i in range(16)if s*v[i]>0];B=[i for i in J if i<16]
   if len(A)<=3:
    for K in itertools.combinations(B,3-len(A)):T.add(mask(A+list(K)))
 L=[sc(q+[F(1),dot(q,q)])for q in Q];T0=set()
 for J in itertools.combinations(range(16),4):
  a=null([L[i]for i in J]);assert a[-1]
  if a[-1]>0:a=[-x for x in a]
  v=[dot(a,y)for y in L];assert all((x==0)==(i in J)for i,x in enumerate(v));bs+=len(v);A=[i for i,x in enumerate(v)if x>0]
  if len(A)<=3:
   for K in itertools.combinations(J,3-len(A)):T0.add(mask(A+list(K)))
 assert T0==T;H={f for f in Fives if not any(t&f==t for t in T)};assert H
 # Determine whether base already provides a strict cap, or base weak target repair can resolve arbitrarily near the base.
 a=H&baseSafe;b=H-baseSafe;assert all(any(t&f==t for t in baseHope)for f in a)and all(any(t&f==t for t in strict)for f in b)
 print(json.dumps(dict(MATCH=True,parameterExponent=e,actualPhysicalSites=16,fullAffineGPMinors=6188,sphereCapScores=cs,ordinaryBallContactScores=bs,ordinaryTriples=len(T),safeFives=len(H),safeFivesAlsoOriginallySafe=len(a),newSafeFivesCoveredByBaseStrict=len(b),sphereDistanceToZeroStock=str(r),jointNoCounterexampleRadiusLower=str(delta-r),upperIndependentRepairInfimum=str(r),rigorousJointToIndividualRatioLower=str(ratio),allSafeFivesIndividuallyRepairable=True)))
