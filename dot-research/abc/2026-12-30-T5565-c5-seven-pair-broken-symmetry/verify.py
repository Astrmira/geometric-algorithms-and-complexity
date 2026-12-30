import itertools,json,math,os
from fractions import Fraction as F
assert __debug__
p=os.path.dirname(os.path.abspath(__file__));z=json.load(open(os.path.join(p,'input.json')));C=json.load(open(os.path.join(p,'physical-controls.json')))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);r=0
 for J in itertools.permutations(range(n)):
  a=(-1)**sum(i>j for i,j in itertools.combinations(J,2))
  for i,j in enumerate(J):a*=A[i][j]
  r+=a
 return r
def solve(A,b):
 d=det(A);return [det([[b[j]if h==i else a for h,a in enumerate(r)]for j,r in enumerate(A)])/d for i in range(len(A))]
def null(A):return [(-1)**j*det([[x[k]for k in range(len(x))if k!=j]for x in A])for j in range(len(A[0]))]
def emb(t):
 q=sum(x*x for x in t);return [2*x/(1+q)for x in t]+[(q-1)/(q+1)]
def inv(x):return [a/(1-x[-1])for a in x[:3]]
def boost(x):
 s=1+F(3,5)*x[0];return [(x[0]+F(3,5))/s]+[F(4,5)*a/s for a in x[1:]]
def mask(I):return sum(1<<i for i in I)
def scale(a):
 a=list(map(F,a));d=math.lcm(*(x.denominator for x in a));v=[int(x*d)for x in a];g=math.gcd(*v);assert g>0;return [x//g for x in v]
U=[[F(x)for x in a]for a in z['axes']];assert U==[emb([F(x)for x in a])for a in z['physicalParameters']];assert all(dot(u,u)==1 for u in U);X=[v for u in U for v in (u,[-x for x in u])];m=7;N=14
assert all(det([U[i]for i in J])for J in itertools.combinations(range(m),4))
Delta=min(abs(det([[F(1)]+[sg*x for x in U[i]]for i,sg in zip(J,S)]))for J in itertools.combinations(range(m),5)for S in itertools.product((-1,1),repeat=5));assert Delta>0
Lmax=0
for J in itertools.combinations(range(m),4):
 M=[U[i]for i in J];I0=list(map(list,zip(*(solve(M,[F(int(i==j))for i in range(4)])for j in range(4)))));Lmax=max(Lmax,*(sum(abs(x)for x in r)for r in I0))
Rmax=max(abs(x)for u in U for x in u);r0=1/Lmax;tau=min(F(1),Delta/(120*Rmax**4));universalDelta=r0*tau/16;assert universalDelta>0
# Exact original cap catalogue from the bounded normalized slope polyhedra.
T=set();baseChecks=0
for J in itertools.combinations(range(m),4):
 for S in itertools.product((-1,1),repeat=4):
  a=solve([U[i]for i in J],list(map(F,S)));vals=[dot(a,u)for u in U];assert all(vals[i]==s for i,s in zip(J,S));baseChecks+=len(vals)
  A=[2*i+int(x<0)for i,x in enumerate(vals)if abs(x)>1];B=[2*i+int(x<0)for i,x in enumerate(vals)if abs(x)==1];assert len(B)==4
  if len(A)<=3:
   for K in itertools.combinations(B,3-len(A)):T.add(mask(A+list(K)))
assert sorted(T)==z['traceMasks'] and len(T)==134;S5=z['safeFive'];assert len(S5)==5 and len(set(S5))==5
allSafe=[K for K in itertools.combinations(range(N),5)if not any(mask(K)&t==t for t in T)];assert len(allSafe)==38 and tuple(S5) in allSafe
# Independent strong convex-overlap certificate with explicit perturbation margin.
D0=F(z['perturbLInf']);assert D0>0;seen=set();weightChecks=0
for c in z['certificates']:
 A=c['triple'];assert set(A)<=set(S5)and len(A)==3 and mask(A) not in seen;seen.add(mask(A));B=[i for i in range(N)if i not in A];w=list(map(F,c['weights']));assert min(w)>0 and sum(w[i]for i in A)==sum(w[i]for i in B)==1
 assert all(sum(w[i]*X[i][j]for i in A)==sum(w[i]*X[i][j]for i in B)for j in range(4));weightChecks+=6
 J=c['outsideAxes'];assert len(J)==4 and all(2*i in B and 2*i+1 in B for i in J);M=[U[i]for i in J];Ainv=list(map(list,zip(*(solve(M,[F(int(i==j))for i in range(4)])for j in range(4)))));assert all(dot(a,b)==int(i==j)for i,a in enumerate(M)for j,b in enumerate(zip(*Ainv)))
 rho=1/(2*max(sum(abs(x)for x in a)for a in Ainv));assert rho==F(c['inradiusBound']) and F(c['perturbLInf'])==min(w[i]for i in B)*rho/4>=D0
assert len(seen)==10 and seen=={mask(J)for J in itertools.combinations(S5,3)}and min(F(c['perturbLInf'])for c in z['certificates'])==D0
# Reconstruct actual sphere cap catalogue and actual ordinary ball catalogue independently on both nonpaired 16-stocks.
for ctrl in C:
 Y=[[F(x)for x in a]for a in ctrl['sphere']];P=[[F(x)for x in a]for a in ctrl['physical']];assert len(Y)==len(P)==16 and len(set(map(tuple,Y)))==16
 assert all(dot(y,y)==1 and y[-1]!=1 and inv(y)==a and emb(a)==y for y,a in zip(Y,P));R0=[boost(v)for v in X]if ctrl['boost']else X;delta=D0/5 if ctrl['boost']else D0
 assert all(max(abs(x-y)for x,y in zip(a,b))<delta for a,b in zip(R0,Y[:14]))
 if ctrl['boost']:
  # all seven original chord segments pass through c; check exact positive barycentric weights.
  a0=[F(3,5),F(0),F(0),F(0)]
  for i in range(7):
   a,b=R0[2*i:2*i+2];j=next(j for j in range(4)if a[j]!=b[j]);t=(a0[j]-b[j])/(a[j]-b[j]);assert 0<t<1 and all(t*x+(1-t)*y==q for x,y,q in zip(a,b,a0))
  # Broken concurrence with the particular original center: no pair has the center on its line.
  for i in range(7):
   a,b=Y[2*i:2*i+2];A=[x-y for x,y in zip(a,a0)];B=[x-y for x,y in zip(b,a0)];assert any(A[j]*B[k]!=A[k]*B[j]for j in range(4)for k in range(j+1,4))
 else:assert all(Y[2*i]!=[-x for x in Y[2*i+1]]for i in range(7))
 E=[scale(v+[F(1)])for v in Y]+[[0,0,0,1,1]];p5=math.comb(17,5);assert all(det([E[i]for i in J])for J in itertools.combinations(range(17),5))
 S=set();capScores=0
 for J in itertools.combinations(range(17),4):
  a=null([E[i]for i in J]);v=[dot(a,x)for x in E];assert all((v[i]==0)==(i in J)for i in range(17));capScores+=len(v)
  for sg in (-1,1):
   if sg*v[-1]>0:continue
   A=[i for i,x in enumerate(v[:-1])if sg*x>0];B=[i for i in J if i<16]
   if len(A)<=3:
    for K in itertools.combinations(B,3-len(A)):S.add(mask(A+list(K)))
 L=[scale(v+[F(1),sum(x*x for x in v)])for v in P];B0=set();ballScores=0
 for J in itertools.combinations(range(16),4):
  a=null([L[i]for i in J]);assert a[-1]!=0
  if a[-1]>0:a=[-x for x in a]
  v=[dot(a,x)for x in L];assert all((v[i]==0)==(i in J)for i in range(16));ballScores+=len(v);A=[i for i,x in enumerate(v)if x>0]
  if len(A)<=3:
   for K in itertools.combinations(J,3-len(A)):B0.add(mask(A+list(K)))
 assert S==B0 and not any(mask(S5)&t==t for t in B0)
 # Record actual number of safe fives, not only the inherited one.
 F0=sum(not any(mask(J)&t==t for t in B0)for J in itertools.combinations(range(16),5))
 print(json.dumps(dict(MATCH=True,boost=ctrl['boost'],actualPhysicalPoints=16,fullSphereAffineMinors=p5,capScores=capScores,ordinaryFourContactScores=ballScores,ordinaryTriples=len(B0),ordinarySafeFives=F0,inheritedSafeFive=S5,baseAxisMinors=35,signedAffineMinors=672,baseCaps=134,baseSafeFives=38,baseSlopeScoreChecks=baseChecks,overlapCoefficientChecks=weightChecks,certifiedLInf=str(delta),genericFormulaLInf=str(universalDelta/5 if ctrl['boost']else universalDelta),minimumSignedAffineDet=str(Delta),maxAxisInverseInfinityNorm=str(Lmax))))
