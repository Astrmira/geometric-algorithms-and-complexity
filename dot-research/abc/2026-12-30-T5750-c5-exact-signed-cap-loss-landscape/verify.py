import json,itertools,math,os,base64,gzip,hashlib
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));meta=json.load(open(os.path.join(p,'data.json')));raw=gzip.decompress(base64.b64decode(''.join(open(os.path.join(p,f)).read()for f in meta['parts'])));assert hashlib.sha256(raw).hexdigest()==meta['uncompressedSHA256'] and len(raw)==meta['uncompressedBytes'];z=json.loads(raw);P=z['points'];M=z['chartScale'];X=[];D0=[]
for v in P:
 q=sum(x*x for x in v);r=[2*M*x for x in v]+[q-M*M,q+M*M];d=math.gcd(*r);r=[x//d for x in r];assert r[-1]>0;D0.append(r);X.append([F(x,r[-1])for x in r[:-1]])
X.append([F(0),F(0),F(0),F(1)]);D0.append([0,0,0,1,1]);n=len(P);assert n==16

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
def mask(I):return sum(1<<i for i in I)
assert all(det([D0[i]for i in J])for J in itertools.combinations(range(17),5));T=set();aChecks=0
for J in itertools.combinations(range(17),4):
 a=null([D0[i]for i in J]);v=[dot(a,x)for x in D0];assert all((x==0)==(i in J)for i,x in enumerate(v));aChecks+=len(v)
 for sg in (-1,1):
  if sg*v[-1]>0:continue
  A=[i for i in range(16)if sg*v[i]>0];B=[i for i in J if i<16]
  if len(A)<=3:
   for K in itertools.combinations(B,3-len(A)):T.add(mask(A+list(K)))
L=[v+[1,dot(v,v)]for v in P];T0=set();bChecks=0
for J in itertools.combinations(range(16),4):
 a=null([L[i]for i in J]);assert a[-1]
 if a[-1]>0:a=[-x for x in a]
 v=[dot(a,x)for x in L];assert all((x==0)==(i in J)for i,x in enumerate(v));bChecks+=len(v);A=[i for i,x in enumerate(v)if x>0]
 if len(A)<=3:
  for K in itertools.combinations(J,3-len(A)):T0.add(mask(A+list(K)))
assert T0==T and len(T)==208
margins={};pc=0;dc=0
for a in z['present']:
 I=a['triple'];t=mask(I);assert t in T and t not in margins;J=[(i,j)for i in I for j in range(17)if j not in I];D=[[(X[j][k]-X[i][k])/(1 if j==16 else 2)for k in range(4)]for i,j in J];w=[(i,F(x))for i,x in a['weights']];assert 0<len(w)<=4 and min(x for _,x in w)>0 and sum(x for _,x in w)==1 and len({i for i,_ in w})==len(w);q=[sum(x*D[i][k]for i,x in w)for k in range(4)];A=list(map(F,a['normal']));r=F(a['margin']);assert max(map(abs,q))==r>0 and sum(map(abs,A))==1 and min(dot(A,x)for x in D)==r;assert dot(A,q)==r;pc+=len(w);dc+=len(D);margins[t]=r
assert set(margins)==T
# Exact covered-five safety landscape; maximum loss radius among present traces is a guarantee for still being covered.
covered=[];holes=[];exclusive={};exclusiveFiveCount=0
for F0 in itertools.combinations(range(n),5):
 t=mask(F0);vals=[(r,i)for i,r in margins.items()if i&t==i]
 if not vals:holes.append(F0);continue
 r,k=max(vals);covered.append((r,F0,k))
 if len(vals)==1:exclusive[k]=exclusive.get(k,0)+1;exclusiveFiveCount+=1
assert len(covered)==4361 and len(holes)==7
lo,F0,t=min(covered);amb=F(z['ambientHoleLower']);sp=F(z['certifiedSphereLower']);hist=[]
for d in [F(1,10**7),F(1,10**6),F(1,10**5),F(1,10**4),F(1,10**3),amb,sp,F(1,100),F(1,50)]:hist.append(dict(radius=str(d),coveredFivesGuaranteedRemainCovered=sum(r>d for r,_,_ in covered),presentCapsGuaranteedRemain=sum(r>d for r in margins.values())))
def labs(t):return [i for i in range(n)if t>>i&1]
minr,tmin=min((r,t)for t,r in margins.items());maxr,tmax=max((r,t)for t,r in margins.items())
# Literal disappearance upper witness for the most fragile cap using its exact convex combination.
rec=next(a for a in z['present']if mask(a['triple'])==tmin);I=rec['triple'];J=[(i,j)for i in I for j in range(17)if j not in I];vv=[(J[i],F(x)/(1 if J[i][1]==16 else 2))for i,x in rec['weights']];s=sum(x for _,x in vv);lam=[F(0)]*17;mu=[F(0)]*17
for (i,j),x in vv:lam[i]+=x/s;mu[j]+=x/s
assert sum(lam)==sum(mu)==1;W=1+sum(mu[:16]);q=[sum((m-l)*v[k]for m,l,v in zip(mu,lam,X))/W for k in range(4)];assert max(map(abs,q))==minr
Y=[[x+(1 if i in I else -1)*v for x,v in zip(r,q)]for i,r in enumerate(X[:16])]+[X[-1]];assert all(sum(lam[i]*Y[i][k]for i in range(17))==sum(mu[i]*Y[i][k]for i in range(17))for k in range(4));assert max(abs(x-y)for u,v in zip(X,Y)for x,y in zip(u,v))==minr;assert len(set(map(tuple,Y)))==17
print(json.dumps(dict(MATCH=True,trueOrdinaryTriples=len(T),safeFives=len(holes),sphereMinors=6188,capScores=aChecks,ballScores=bChecks,exactClosestDifferenceCertificates=len(margins),positivePrimalWeights=pc,exactDualDifferenceScores=dc,minimumTrueCapLossRadius=str(minr),minimumLossTriple=labs(tmin),maximumTrueCapLossRadius=str(maxr),maximumLossTriple=labs(tmax),coveredFives=len(covered),minimumGuaranteedCoveredFiveRadius=str(lo),weakestCoveredFive=F0,weakestCoverTriple=labs(t),exclusiveCoverTriples=len(exclusive),exclusiveCoveredFives=exclusiveFiveCount,histogram=hist,literalAmbientLossAtBoundary=True,literalDisappearanceTriple=I)))
