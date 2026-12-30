import itertools,math,json,base64,gzip,hashlib,os
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));meta=json.load(open(os.path.join(p,'data.json')));raw=gzip.decompress(base64.b64decode(''.join(open(os.path.join(p,f)).read()for f in meta['parts'])));assert hashlib.sha256(raw).hexdigest()==meta['uncompressedSHA256']and len(raw)==meta['uncompressedBytes'];data=json.loads(raw);z=data['input'];P=z['points'];M=z['scale'];delta=F(z['delta']);assert delta==F(1,200);N=17
PER={n:[(a,(-1)**sum(x>y for x,y in itertools.combinations(a,2)))for a in itertools.permutations(range(n))]for n in range(6)}
def det(A):
 s=0
 for J,sg in PER[len(A)]:
  a=sg
  for i,j in enumerate(J):a*=A[i][j]
  s+=a
 return s
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
def mask(I):return sum(1<<i for i in I)
def sign(x):return (x>0)-(x<0)
Y=[];X=[]
for v in P:
 q=dot(v,v);a=[2*M*x for x in v]+[q-M*M,q+M*M];g=math.gcd(*a);a=[x//g for x in a];Y.append(a);X.append([F(x,a[-1])for x in a[:-1]]);assert dot(a[:-1],a[:-1])==a[-1]**2 and a[-1]>0
Y.append([0,0,0,1,1]);assert len(Y)==17 and len(set(map(tuple,X)))==16 and all(v[-1]!=1 for v in X)
# Independent exact base physical and sphere cap triple catalogues.
assert all(det([Y[i]for i in J])for J in itertools.combinations(range(N),5));T=set();TC=set();cs=bs=0
for J in itertools.combinations(range(N),4):
 a=null([Y[i]for i in J]);h=[dot(a,v)for v in Y];assert all((h[i]==0)==(i in J)for i in range(N));cs+=N
 for sg in(-1,1):
  if sg*h[-1]>0:continue
  a0=[i for i in range(16)if sg*h[i]>0];b0=[i for i in J if i<16]
  if len(a0)<=3:
   for I in itertools.combinations(b0,3-len(a0)):TC.add(mask(a0+list(I)))
L=[v+[1,dot(v,v)]for v in P]
for J in itertools.combinations(range(16),4):
 a=null([L[i]for i in J]);assert a[-1]
 if a[-1]>0:a=[-x for x in a]
 h=[dot(a,v)for v in L];assert all((h[i]==0)==(i in J)for i in range(16));bs+=16;a0=[i for i,v in enumerate(h)if v>0]
 if len(a0)<=3:
  for I in itertools.combinations(J,3-len(a0)):T.add(mask(a0+list(I)))
assert T==TC and len(T)==198;Fives=[mask(J)for J in itertools.combinations(range(16),5)];safe=[f for f in Fives if not any(t&f==t for t in T)];assert len(safe)==95
# Independently recompute every determinant interval by multilinear complementary-minor expansion.
I0=list(itertools.combinations(range(N),5));DI={J:i for i,J in enumerate(I0)};sg=[];free=[];boundTerms=0;pn,qd=delta.numerator,delta.denominator
for ix,J in enumerate(I0):
 A=[Y[i]for i in J];v=det(A);assert v;sg.append(sign(v));b=0
 for r in range(1,5):
  fac=math.factorial(r)*pn**r*qd**(4-r)
  for Ir in itertools.combinations([i for i,j in enumerate(J)if j!=16],r):
   H=fac*math.prod(A[i][-1]for i in Ir);C=[A[i]for i in range(5)if i not in Ir]
   for Jr in itertools.combinations(range(4),r):
    b+=H*abs(det([[v[j]for j in range(5)if j not in Jr]for v in C]));boundTerms+=1
 if abs(v)*qd**4<=b:free.append(ix)
assert free==z['free'];nf=len(free);G={i:j+1 for j,i in enumerate(free)};VG={j:i for i,j in G.items()};possible={mask(J)for J in itertools.combinations(range(16),3)};moving={};mcount=0
for K in itertools.combinations(range(N),6):
 m=mask(K);ids=[DI[K[:i]+K[i+1:]]for i in range(6)];v=tuple(sorted(G[i]for i in ids if i in G))
 if v:moving.setdefault(v,[]).append((m,K,ids));mcount+=1;continue
 a=sum(1<<K[i]for i,j in enumerate(ids)if sg[j]*(-1)**i>0);b=m^a;possible={t for t in possible if t&m not in(a,b)}
assert sorted(possible)==z['possible'] and mcount==z['moving'];V={t:nf+i+1 for i,t in enumerate(sorted(possible))};RV={v:t for t,v in V.items()};cov={tuple(sorted(V[t]for t in possible if t&f==t))for f in Fives}
# Semantic check of every extracted original clause, no generator trusted.
C=[];nc=None
for line in data['cnf'].splitlines():
 r=line.split()
 if not r or r[0]=='c':continue
 if r[0]=='p':assert r[:2]==['p','cnf']and int(r[2])==nf+len(V);nc=int(r[3]);continue
 a=list(map(int,r));assert a[-1]==0;C.append(a[:-1])
assert len(C)==nc;coverCt=radCt=0
for c in C:
 assert len(set(c))==len(c)
 if all(x in RV for x in c):
  assert tuple(sorted(c))in cov;coverCt+=1;continue
 flags=[x for x in c if abs(x)>nf];assert len(flags)==1 and flags[0]<0 and -flags[0]in RV;t=RV[-flags[0]];lits=[x for x in c if abs(x)<=nf];idx=tuple(sorted(abs(x)for x in lits));assert idx in moving and len(idx)==len(set(idx));h={VG[abs(x)]:-sign(x)for x in lits};ok=False
 for m,K,ids in moving[idx]:
  a=sum(1<<K[i]for i,j in enumerate(ids)if h.get(j,sg[j])*(-1)**i>0);b=m^a
  if t&m in(a,b):ok=True;break
 assert ok,('invalid semantic',c);radCt+=1
# Independent RUP-only LRAT replay on the exactly checked core.
F0={i+1:c for i,c in enumerate(C)};adds=deletes=hints=checks=0;empty=False
for line in data['lrat'].splitlines():
 a=line.split()
 if not a or a[0]=='c':continue
 idx=int(a[0])
 if a[1]=='d':
  assert a[-1]=='0'
  for j in map(int,a[2:-1]):assert j in F0;del F0[j];deletes+=1
  continue
 r=list(map(int,a[1:]));k=r.index(0);c=r[:k];H=r[k+1:-1];assert r[-1]==0 and all(i>0 for i in H)and idx not in F0
 ass={};conf=False
 for x in c:
  v=abs(x);b=-sign(x)
  if v in ass and ass[v]!=b:conf=True;break
  ass[v]=b
 for h in H:
  if conf:break
  hints+=1;q=F0[h];pending=[];sat=False
  for v in q:
   checks+=1;b=ass.get(abs(v))
   if b is None:pending.append(v)
   elif b==sign(v):sat=True;break
  assert not sat and len(pending)<=1,('not-unit',idx,h)
  if not pending:conf=True;break
  v=pending[0];ass[abs(v)]=sign(v)
 assert conf;F0[idx]=c;adds+=1
 if not c:empty=True;break
assert empty and coverCt+radCt==len(C)
# Actual individual genuine sphere movements: each old safe five separately becomes unsafe in one of these small literal stocks.
Z=data['individual'];assert sorted(Z['baseSafeMasks'])==sorted(safe)and Z['baseTrueTripleCount']==len(T);controls=Z['controls'];covered=set();mx0=F(0);sphereChecks=ballChecks=0
for c in controls:
 I=c['triple'];t=mask(I);assert t not in T;P0=c['physicalIntegers'];den=c['denominator'];a=list(map(F,c['normal']));h=F(c['threshold']);assert h>a[-1];Y0=[]
 for i,v in enumerate(P0):
  q=dot(v,v);y=[F(2*den*x,q+den*den)for x in v]+[F(q-den*den,q+den*den)];assert dot(y,y)==1 and y[-1]!=1 and (dot(a,y)-h)*(1 if i in I else -1)>0;Y0.append(y);sphereChecks+=1
 assert len(Y0)==16 and len(set(map(tuple,Y0)))==16
 mx=max(abs(x-y)for u,v in zip(X,Y0)for x,y in zip(u,v));assert mx==F(c['sphereLInf'])and 0<mx<delta;mx0=max(mx0,mx)
 l=h-a[-1];center=[x/l for x in a[:3]];rho=dot(center,center)-(h+a[-1])/l;assert rho>0
 for i,v in enumerate(P0):
  q=[F(x,den)for x in v];assert (rho-sum((x-y)**2 for x,y in zip(q,center)))*(1 if i in I else -1)>0;ballChecks+=1
 covered.update(f for f in safe if t&f==t)
assert covered==set(safe)and mx0==F(Z['maxIndependentSphereRadius'])and delta/mx0>67
print(json.dumps(dict(MATCH=True,actualSphereBaseSites=16,baseOrdinaryTriples=len(T),baseSafeFives=len(safe),baseSphereAffineMinors=6188,baseCapScoreChecks=cs,baseBallContactChecks=bs,certifiedClosedAmbientBoxRadius=str(delta),determinantIntervalChecks=len(I0),complementaryMinorBoundTerms=boundTerms,freeMinorSigns=nf,fixedCircuitEligibleTriples=len(possible),movingSixCircuits=mcount,semanticCoreClauses=len(C),semanticCoverage=coverCt,semanticRadon=radCt,RUPAdditions=adds,RUPDeletions=deletes,RUPHints=hints,RUPLiteralChecks=checks,actualIndependentSphereRepairs=len(controls),allOriginalSafeFivesIndividuallyCovered=len(covered),individualSphereStrictScores=sphereChecks,individualActualBallStrictScores=ballChecks,maxIndividualSphereRepairRadius=str(mx0),jointBoxToIndividualRatio=str(delta/mx0),ratioAbove67=True)))
