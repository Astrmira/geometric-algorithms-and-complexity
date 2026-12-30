import itertools,json,math,os,sys,hashlib
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));z=json.load(open(os.path.join(p,'input.json')));baseRaw=open(os.path.join(sys.argv[1],'input.json'),'rb').read();assert hashlib.sha256(baseRaw).hexdigest()==z['baseSHA'];base=json.loads(baseRaw);P=base['points'];M=base['scale'];X=[];Y=[];N=17

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);r=0
 for J in itertools.permutations(range(n)):
  v=(-1)**sum(i>j for i,j in itertools.combinations(J,2))
  for i,j in enumerate(J):v*=A[i][j]
  r+=v
 return r
def null(A):return [(-1)**i*det([[v[j]for j in range(len(v))if j!=i]for v in A])for i in range(len(A[0]))]
def mask(I):return sum(1<<i for i in I)
def primitive(a):
 a=list(map(F,a));d=math.lcm(*(x.denominator for x in a));v=[int(x*d)for x in a];q=math.gcd(*v);return [x//q for x in v]if q else v
for v in P:
 q=dot(v,v);r=primitive([2*M*x for x in v]+[q-M*M,q+M*M]);Y.append(r);X.append([F(x,r[-1])for x in r[:-1]])
Y.append([0,0,0,1,1]);X.append([F(0),F(0),F(0),F(1)]);assert all(dot(x,x)==1 for x in X)
# Weak bank independent reconstruction; exactly one possible weak triple per each of the two five sets.
W=set();rays={}
for J in itertools.combinations(range(17),4):
 a=null([Y[i]for i in J])
 if not any(a):continue
 a=primitive(a)
 for sg in (-1,1):
  b=[sg*x for x in a];v=[dot(b,r)for r in Y]
  if v[-1]>0:continue
  I=[i for i in range(16)if v[i]>0];B=[i for i in range(16)if v[i]==0]
  if len(I)<=3:
   for K in itertools.combinations(B,3-len(I)):t=mask(I+list(K));W.add(t);rays.setdefault(t,b)
assert sorted(W)==base['weak'];FA=tuple(z['fiveA']);FB=tuple(z['fiveB']);TA=tuple(z['tripleA']);TB=tuple(z['tripleB']);assert [t for t in W if t&mask(FA)==t]==[mask(TA)] and [t for t in W if t&mask(FB)==t]==[mask(TB)];assert mask(FA)in base['safe'] and mask(FB)in base['safe']
# Shared six-label Radon coefficient signs and unique initially zero omitted minor.
K=tuple(z['circuit']);v0=K[1:];assert tuple(z['sharedMinor'])==v0;ds=[det([Y[j]for j in K if j!=i])for i in K];assert ds[0]==0 and all(x<0 for x in ds[1:])
assert {K[i]for i,d in enumerate(ds)if (-1)**i*d>0}==set(TB)and {K[i]for i,d in enumerate(ds)if (-1)**i*d<0}==set(TA)&set(K)
# Exact orientation/coplarity radii of all five nonzero omitted minors. A simplex width facet normal has a partition of all five labels.
Diff={(i,j):primitive([a-b for a,b in zip(X[i],X[j])])for i in range(16)for j in range(i)}
def diff(i,j):return Diff[i,j]if i>j else [-x for x in Diff[j,i]]
widths=[];wtests=0
for omit in K[1:]:
 J=tuple(i for i in K if i!=omit);local=None
 for r in range(1,5):
  for A in itertools.combinations(J,r):
   if J[0] not in A:continue
   B=[i for i in J if i not in A];V=[diff(i,A[0])for i in A[1:]]+[diff(j,B[0])for j in B[1:]];assert len(V)==3;a=null(V);assert any(a);wtests+=1;h=[dot(a,x)for x in X];w=max(h[i]for i in J)-min(h[i]for i in J);assert w>0;val=w/(2*sum(abs(x)for x in a))
   if local is None or val<local:local=val
 assert local>0;widths.append((J,local))
# Exact fixed-pole appearance radius for every nonweak triple within these two selected fives via difference-hull face enumeration.
Link={(i,j):primitive([x+y-2*q for x,y,q in zip(X[i],X[j],X[-1])])for i in range(16)for j in range(16)if i!=j};missing=sorted({I for F0 in (FA,FB)for I in itertools.combinations(F0,3)if mask(I)not in W});rr=[];tests=scores=facets=0
for I in missing:
 J=[j for j in range(16)if j not in I];seen={};valid=set();local=None
 for typ in (0,1):
  for r in range(3):
   for A in itertools.combinations(I,r+1):
    for B in itertools.combinations(J,4-r-typ):
     V=[diff(i,A[0])for i in A[1:]]+[diff(j,B[0])for j in B[1:]]+([Link[A[0],B[0]]]if typ else []);assert len(V)==3;v=null(V);tests+=1
     if not any(v):continue
     v=primitive(v);v=[-x for x in v]if next(x for x in v if x)<0 else v;key=tuple(v)
     if key not in seen:seen[key]=[dot(v,x)for x in X];scores+=17
     h=seen[key]
     for sg in (-1,1):
      a=tuple(sg*x for x in v)
      if a in valid:continue
      lo=min(sg*h[i]for i in I);hi=max(sg*h[j]for j in J);pole=sg*h[-1]
      if not all(sg*h[i]==lo for i in A)or not all(sg*h[j]==hi for j in B):continue
      f0=(hi-lo)/2;fp=pole-lo
      if typ and f0!=fp:continue
      if not typ and f0<fp:continue
      v0=max(f0,fp)/sum(abs(x)for x in a);assert v0>0;valid.add(a);facets+=1
      if local is None or v0<local:local=v0
 assert local is not None;rr.append((I,local))
RW=min(v for _,v in widths);RT=min(v for _,v in rr);delta=RT if RT<RW else RW/2;assert delta>F(1,19200) and delta<RW
# Direct exact true sphere repair witnesses for each of the two unique weak triples, at two tiny scales.
score=0;move=[]
for I in (TA,TB):
 b=rays[mask(I)];a=list(map(F,b[:4]));h=-F(b[-1]);assert a[-1]<=h and h*h<dot(a,a)
 for e in (20,45):
  eps=F(1,2**e);h1=h+eps*eps;l=h1-a[-1];assert l>0;c=[x/l for x in a[:3]];R=dot(c,c)-(h1+a[-1])/l;assert R>0;Y0=[]
  for i,x in enumerate(X[:16]):
   sg=1 if i in I else -1;q=dot(a,x)
   if q==h:
    v=[x0-q*y for x0,y in zip(a,x)];vv=dot(v,v);assert vv>0;y=[((1-eps*eps*vv)*x0+2*sg*eps*w)/(1+eps*eps*vv)for x0,w in zip(x,v)]
   else:y=x
   assert dot(y,y)==1 and sg*(dot(a,y)-h1)>0 and y[-1]!=1;q0=[x0/(1-y[-1])for x0 in y[:3]];assert (R-sum((x0-y0)**2 for x0,y0 in zip(q0,c)))*sg>0;score+=2;Y0.append(y)
  assert len(set(map(tuple,Y0)))==16;mv=max(abs(x-y)for u,v in zip(X,Y0)for x,y in zip(u,v));assert mv<delta;move.append(str(mv))
print(json.dumps(dict(MATCH=True,baseWeakTriples=len(W),fiveA=FA,fiveB=FB,uniqueWeakTripleA=TA,uniqueWeakTripleB=TB,sharedSixCircuit=K,sharedZeroMinor=z['sharedMinor'],stableOtherMinorSigns=[(x>0)-(x<0)for x in ds[1:]],exactSimplexWidthSupportTests=wtests,nonzeroMinorCoplanarityRadii=[(I,str(r))for I,r in widths],nonweakTriplesChecked=len(rr),faceSupportTests=tests,normalScoreChecks=scores,trueFacetNormals=facets,exactNonweakAppearanceRadii=[(I,str(r))for I,r in rr],minimumStableMinorRadius=str(RW),minimumOtherTripleRadius=str(RT),certifiedClosedPairConflictRadius=str(delta),actualIndividualSphereAndBallScores=score,actualMovements=move,noSATNeeded=True)))
