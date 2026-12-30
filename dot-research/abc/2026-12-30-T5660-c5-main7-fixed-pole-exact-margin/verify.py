import itertools,json,math,os,time
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));P=json.load(open(os.path.join(p,'points.json')));n=len(P);assert n==16;M=10**7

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
def primitive(v):
 g=math.gcd(*v);return [x//g for x in v]if g else list(v)
# Rational physical chart and exact sphere-plus-pole rows, positive homogeneous scaling.
A=[];dd=[]
for v in P:
 q=dot(v,v);r=primitive([2*M*x for x in v]+[q-M*M,q+M*M]);assert r[-1]>0 and dot(r[:-1],r[:-1])==r[-1]*r[-1];A.append(r[:-1]);dd.append(r[-1])
A.append([0,0,0,1]);dd.append(1);Y=[v+[d]for v,d in zip(A,dd)];assert all(det([Y[i]for i in J])for J in itertools.combinations(range(17),5))
# Independently ordinary ball-contact catalogue in original integer physical coordinates.
L=[v+[1,dot(v,v)]for v in P];T=set();cscore=0;bscores=0
for J in itertools.combinations(range(16),4):
 a=null([L[i]for i in J]);assert a[-1]
 if a[-1]>0:a=[-x for x in a]
 v=[dot(a,x)for x in L];assert all((v[i]==0)==(i in J)for i in range(16));bscores+=len(v);A0=[i for i,x in enumerate(v)if x>0]
 if len(A0)<=3:
  for K in itertools.combinations(J,3-len(A0)):T.add(mask(A0+list(K)))
T0=set()
for J in itertools.combinations(range(17),4):
 a=null([Y[i]for i in J]);v=[dot(a,x)for x in Y];assert all((v[i]==0)==(i in J)for i in range(17));cscore+=len(v)
 for sg in (-1,1):
  if sg*v[-1]>0:continue
  A0=[i for i,x in enumerate(v[:16])if sg*x>0];B=[i for i in J if i<16]
  if len(A0)<=3:
   for K in itertools.combinations(B,3-len(A0)):T0.add(mask(A0+list(K)))
assert T0==T and len(T)==208;holes=[K for K in itertools.combinations(range(16),5)if not any(mask(K)&t==t for t in T)];assert len(holes)==7;allTri=sorted({I for H in holes for I in itertools.combinations(H,3)});assert all(mask(I)not in T for I in allTri)
# Differences and linking rows as primitive exact integer directions; scale never changes normals.
Diff={(i,j):primitive([x*dd[j]-y*dd[i]for x,y in zip(A[i],A[j])])for i in range(16)for j in range(i)}
def diff(i,j):return Diff[i,j]if i>j else [-x for x in Diff[j,i]]
Link={(i,j):primitive([A[i][k]*dd[j]+A[j][k]*dd[i]-2*A[-1][k]*dd[i]*dd[j]for k in range(4)])for i in range(16)for j in range(16)if i!=j}
results=[];tests=0;normalScores=0;validFacets=0;untied=0;tied=0
for ti,I in enumerate(allTri):
 J=[i for i in range(16)if i not in I];seen={};valid=set();local=None;lim=None
 # fixed pole body C=conv((Q-P_T)/2, pole-P_T). Enumerate facets via the face sum and linking stratum.
 for typ in (0,1):
  for r in range(3):
   bsize=4-r-typ
   if bsize<1:continue
   for U in itertools.combinations(I,r+1):
    for V in itertools.combinations(J,bsize):
     W=[diff(i,U[0])for i in U[1:]]+[diff(j,V[0])for j in V[1:]]+([Link[U[0],V[0]]]if typ else []);assert len(W)==3;w=null(W);tests+=1
     if not any(w):continue
     w=primitive(w);w=[-x for x in w]if next(x for x in w if x)<0 else w;key=tuple(w)
     if key not in seen:seen[key]=[F(dot(w,v),d)for v,d in zip(A,dd)];normalScores+=17
     h=seen[key]
     for sg in (-1,1):
      a=tuple(sg*x for x in w)
      if a in valid:continue
      lo=ming=min(h[i]for i in I)if sg==1 else -max(h[i]for i in I);hi=max(h[j]for j in J)if sg==1 else -min(h[j]for j in J);pp=sg*h[-1]
      if not all(sg*h[i]==lo for i in U)or not all(sg*h[j]==hi for j in V):continue
      f0=(hi-lo)/2;fp=pp-lo
      if typ:
       if f0!=fp:continue
      elif f0<fp:continue
      # Three independent difference/link rows and actual support extrema certify a genuine facet.
      assert f0>0 or fp>0
      rr=max(f0,fp)/sum(abs(x)for x in a);assert rr>0;valid.add(a);validFacets+=1;untied+=int(not typ);tied+=typ
      if local is None or rr<local:local=rr;lim=dict(normal=a,selectedSupport=U,outsideSupport=V,link=bool(typ),poleTied=f0==fp)
 assert local is not None;results.append(dict(triple=I,radius=str(local),**lim))
 print(json.dumps(dict(tripleProgress=ti+1,tripleCount=len(allTri),triple=I,radius=str(local))),flush=True)
# Any safe F survives if all its original absent triples cannot appear; maximum such minimum gives a local no-counterexample radius.
rmap={tuple(r['triple']):F(r['radius'])for r in results};F0=[dict(five=H,necessaryThreshold=str(min(rmap[I]for I in itertools.combinations(H,3))))for H in holes];R=max(F(r['necessaryThreshold'])for r in F0);limF=[r['five']for r in F0 if F(r['necessaryThreshold'])==R]
# Construct exact strict ambient cap just above the individual radius at each of the limiting hole's hardest triples.
controls=[]
for r in results:
 I=r['triple'];a=r['normal'];rad=F(r['radius']);q=[F(dot(a,v),d)for v,d in zip(A,dd)];lo=min(q[i]for i in I);hi=max(q[j]for j in range(16)if j not in I);assert rad==max((hi-lo)/2,q[-1]-lo)/sum(abs(x)for x in a)
 if not any(set(I)<=set(F0)for F0 in limF)or rad!=R:continue
 e=rad*F(1001,1000);v=[((x>0)-(x<0))for x in a];Z=[]
 for i in range(16):Z.append([F(x,dd[i])+(1 if i in I else -1)*e*y for x,y in zip(A[i],v)])
 p0=max([dot(a,Z[j])for j in range(16)if j not in I]+[q[-1]]);p1=min(dot(a,Z[i])for i in I);assert p0<p1 and all(max(abs(x-F(y,dd[i]))for x,y in zip(Z[i],A[i]))==e for i in range(16));controls.append(I)
out=dict(MATCH=True,ordinaryTriples=len(T),safeFiveCount=len(holes),safeFives=F0,missingTripleCount=len(allTri),faceSupportTests=tests,normalScoreChecks=normalScores,validFacetNormals=validFacets,untiedFacetWitnesses=untied,tiedFacetWitnesses=tied,exactLocalNecessaryRadius=str(R),limitingSafeFives=limF,individualStrictAmbientControls=controls,capScores=cscore,ordinaryContactScores=bscores,minorChecks=math.comb(17,5),tripleRadii=results)
print(json.dumps(out),flush=True)
