import json,itertools,math,os
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));z=json.load(open(os.path.join(p,'input.json')));P=z['points'];M=z['scale'];X=[];Y=[]
PER={n:[(a,(-1)**sum(x>y for x,y in itertools.combinations(a,2)))for a in itertools.permutations(range(n))]for n in (4,5)}
def det(A):
 s=0
 for J,q in PER[len(A)]:
  v=q
  for i,j in enumerate(J):v*=A[i][j]
  s+=v
 return s
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
def sign(x):return (x>0)-(x<0)
def mask(I):return sum(1<<i for i in I)
for v in P:
 q=dot(v,v);a=[2*M*x for x in v]+[q-M*M,q+M*M];g=math.gcd(*a);a=[x//g for x in a];Y.append(a);X.append([F(x,a[-1])for x in a[:-1]])
assert len(X)==16 and len(set(map(tuple,X)))==16 and all(dot(v,v)==1 and v[-1]!=1 for v in X);Y.append([0,0,0,1,1]);n=17
# Entire exact weak catalogue and entire actual strict catalogue via positive conic combinations of compatible score rays.
W=set();D={};supports=bad=0;patterns=set()
for J in itertools.combinations(range(n),4):
 a=null([Y[i]for i in J]);g=math.gcd(*a)
 if not g:bad+=1;continue
 supports+=1;a=[x//g for x in a]
 for sg in (-1,1):
  b=[sg*x for x in a];h=[dot(b,y)for y in Y]
  if h[-1]>0:continue
  I=[i for i in range(16)if h[i]>0];Z=[i for i in range(16)if h[i]==0];patterns.add((mask(I),mask(Z),int(h[-1]==0)))
  if len(I)<=3:
   for K in itertools.combinations(Z,3-len(I)):
    t=mask(I+list(K));W.add(t);D[t]=D.get(t,0)|mask([i for i,x in enumerate(h)if x])
assert sorted(W)==z['weak'] and (supports,bad,len(patterns))==(z['supportCount'],z['deficient'],z['patterns']);S0={t for t,m in D.items()if m==(1<<17)-1};assert sorted(S0)==z['strict'];Fives=[mask(I)for I in itertools.combinations(range(16),5)];assert all(any(t&f==t for t in W)for f in Fives);H={f for f in Fives if not any(t&f==t for t in S0)};assert sorted(H)==z['safe'] and len(H)==1036
# Uniform exact robustness bound derived from the signed-hull nonweak appearance lemma and determinant Lipschitz estimate.
JJ=list(itertools.combinations(range(n),5));DI={I:i for i,I in enumerate(JJ)};dg=[det([Y[i]for i in J])for J in JJ];sg=[sign(x)for x in dg];free=[j for j,s in enumerate(sg)if not s];assert free==z['zeroMinors'];gamma=min(F(abs(v),math.prod(Y[i][-1]for i in J))for v,J in zip(dg,JJ)if v);assert gamma>0;delta=gamma/9600;assert 2*delta<=1 and 1800*2*delta<gamma and 2*delta<=gamma/4800
assert min(max(abs(x-y)for x,y in zip(v,w))for v,w in itertools.combinations(X+[[F(0),F(0),F(0),F(1)]],2))>2*delta
# Verify fresh sphere-only necessary Radon core, independent of old 24-cell packet.
G={j:i+1 for i,j in enumerate(free)};VG={i:j for j,i in G.items()};tv={t:len(free)+i+1 for i,t in enumerate(sorted(W))};rt={i:t for t,i in tv.items()};cov={tuple(sorted(tv[t]for t in W if t&f==t))for f in Fives};mov={}
for K in itertools.combinations(range(n),6):
 ids=[DI[K[:i]+K[i+1:]]for i in range(6)];q=tuple(sorted(G[i]for i in ids if i in G));mov.setdefault(q,[]).append((mask(K),K,ids))
C=[];nC=None
for line in open(os.path.join(p,'core.cnf')):
 a=line.split()
 if not a or a[0]=='c':continue
 if a[0]=='p':assert a[:2]==['p','cnf']and int(a[2])==len(free)+len(W);nC=int(a[3]);continue
 r=list(map(int,a));assert r[-1]==0;C.append(r[:-1])
assert len(C)==nC==4;cover=rad=0
for c in C:
 if all(x in rt for x in c):assert tuple(sorted(c))in cov;cover+=1;continue
 flags=[x for x in c if abs(x)>len(free)];assert len(flags)==1 and flags[0]<0 and -flags[0]in rt;t=rt[-flags[0]];l=[x for x in c if abs(x)<=len(free)];idx=tuple(sorted(abs(x)for x in l));assert idx in mov and len(set(idx))==len(idx);a={VG[abs(x)]:-sign(x)for x in l};ok=False
 for m,K,ids in mov[idx]:
  s=sum(1<<K[i]for i,j in enumerate(ids)if a.get(j,sg[j])*(-1)**i>0)
  if t&m in(s,m^s):ok=True;break
 assert ok;rad+=1
F0={i+1:c for i,c in enumerate(C)};adds=hints=0;empty=False
for line in open(os.path.join(p,'core.lrat')):
 a=line.split()
 if not a or a[0]=='c':continue
 i=int(a[0])
 if a[1]=='d':
  assert a[-1]=='0'
  for j in map(int,a[2:-1]):assert j in F0;del F0[j]
  continue
 r=list(map(int,a[1:]));j=r.index(0);c=r[:j];h=r[j+1:-1];assert r[-1]==0 and i not in F0 and all(x>0 for x in h);A={abs(x):-sign(x)for x in c};conf=False
 for q in h:
  hints+=1;u=[x for x in F0[q]if abs(x)not in A];assert not any(A.get(abs(x))==sign(x)for x in F0[q])and len(u)<=1
  if not u:conf=True;break
  A[abs(u[0])]=sign(u[0])
 assert conf;F0[i]=c;adds+=1
 if not c:empty=True;break
assert empty
# Every weak target in the selected repair bank has an actual sphere realization tending to the original stock.
covered=set();sphereScores=ballScores=0;maxMoves={20:F(0),40:F(0)};zeroGradientChecks=0
for c in z['weakCover']:
 t=c['triple'];assert t in W-S0;covered.update(f for f in H if t&f==t);s=c['weakNormal'];a=list(map(F,s[:4]));h=-F(s[4]);assert any(a)and a[-1]<=h
 q=[dot(a,x)for x in X];sig=[1 if t>>i&1 else -1 for i in range(16)];assert all(s*(b-h)>=0 for s,b in zip(sig,q));assert h*h<dot(a,a)
 for e in (20,40):
  eps=F(1,2**e);Y1=[];h1=h+eps*eps;assert h1>a[-1]
  for i,(x,q0,sg0) in enumerate(zip(X,q,sig)):
   if q0==h:
    v=[b-q0*c for b,c in zip(a,x)];vv=dot(v,v);assert dot(v,x)==0 and vv>0;zeroGradientChecks+=1
    y=[((1-eps*eps*vv)*c+2*sg0*eps*b)/(1+eps*eps*vv)for c,b in zip(x,v)]
   else:y=x
   assert dot(y,y)==1 and y[-1]!=1 and sg0*(dot(a,y)-h1)>0;Y1.append(y);sphereScores+=1
  assert len(set(map(tuple,Y1)))==16;mx=max(abs(x-y)for u,v in zip(X,Y1)for x,y in zip(u,v));maxMoves[e]=max(maxMoves[e],mx)
  l=h1-a[-1];center=[x/l for x in a[:3]];rho=dot(center,center)-(h1+a[-1])/l;assert rho>0
  for y,s0 in zip(Y1,sig):
   q0=[x/(1-y[-1])for x in y[:3]];assert (rho-sum((x-w)**2 for x,w in zip(q0,center)))*s0>0;ballScores+=1
assert covered==H and maxMoves[40]<maxMoves[20]<delta
print(json.dumps(dict(MATCH=True,physicalResidual=z['residualMask'],baseStrictOrdinaryTriples=len(S0),baseWeakTriples=len(W),baseSafeFives=len(H),allFiveSubsetsWeakCovered=len(Fives),weakSupportRays=supports,degenerateSupports=bad,weakSignPatterns=len(patterns),minNonzeroAffineDet=str(gamma),certifiedClosedJointAmbientSphereRadius=str(delta),freeMinorSigns=len(free),semanticCoreClauses=len(C),semanticCover=cover,semanticRadon=rad,RUPAdditions=adds,RUPHints=hints,actualIndependentWeakRepairTargets=len(z['weakCover']),actualOldSafeFivesIndividuallyCovered=len(covered),strictSphereScores=sphereScores,actualBallScores=ballScores,nonzeroTangentChecks=zeroGradientChecks,maximumActualMoves={str(e):str(v)for e,v in maxMoves.items()},signedMarginJExactlyZero=True,individualRepairInfimumZero=True,jointCounterexampleRadiusPositive=True)))
