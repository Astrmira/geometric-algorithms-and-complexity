import itertools,math,json,os,sys
from fractions import Fraction as F
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);s=0
 for p in itertools.permutations(range(n)):
  z=(-1)**sum(p[i]>p[j]for i in range(n)for j in range(i+1,n))
  for i,j in enumerate(p):z*=A[i][j]
  s+=z
 return s
def mask(J):return sum(1<<i for i in J)
def sgn(x):return (x>0)-(x<0)
def null3(A):return [(-1)**j*det([[v[k]for k in range(4)if k!=j]for v in A])for j in range(4)]
z=json.load(open(os.path.join(D,sys.argv[1])));U=z['U'];B=z['blocks'];K=z['scale'];n=len(U);E=[int(i in z['basis'])for i in range(n)]
assert sum(E)==4 and det([U[i]for i in z['basis']])!=0
F0=z['fullU'];FB=z['fullBlocks'];J=z['labels'];assert len(J)==n and J==sorted(set(J)) and U==[F0[i]for i in J]
assert sorted(i for b in FB for i in b)==list(range(16))
assert all(len(b)==4 and all(sum(F0[i][k]for i in b)==0 for k in range(4))for b in FB)
FBM=[mask(b)for b in FB];BM=[mask(b)for b in B]
for I in itertools.combinations(range(16),4):assert bool(det([F0[i]for i in I]))==(mask(I)not in FBM)
for I in itertools.combinations(range(n),4):assert bool(det([U[i]for i in I]))==(mask(I)not in BM)
def generators(V):
 G={}
 for I in itertools.combinations(range(len(V)),3):
  u=null3([V[i]for i in I]);assert any(u)
  h=[dot(u,v)for v in V];d=math.gcd(*h);assert d
  v=tuple(abs(a)//d for a in h);h=tuple(a//d for a in h);G[v]=h
 return G
G=generators(U);GG=sorted(G);supportCount=math.comb(n,3)
FG=generators(F0);FGG=sorted(FG);assert len(FGG)==548
# Restrict the exact strictly convex-position positive radial norm to the retained labels.
FT=[sum(g[i]for g in FGG)for i in range(16)];tau=F(1,1+max(FT));s=list(map(F,z['s']))
assert s==[sum(map(abs,F0[i]))+tau*FT[i]for i in J] and all(x>0 for x in s)
# All local arrangement generators are restrictions (up to positive scale) of full generators; the norm is riZ.
RG=set()
for g in FGG:
 h=tuple(g[i]for i in J);d=math.gcd(*h)
 if d:RG.add(tuple(x//d for x in h))
assert set(GG)<=RG
symScores=0;minSym=None
for i in range(n):
 h=[F(sum(sgn(x)*y for x,y in zip(U[i],U[j])))+tau*sum(sgn(FG[g][J[i]])*FG[g][J[j]]for g in FGG)for j in range(n)]
 assert h[i]==s[i] and all(abs(h[j])<s[j]for j in range(n)if i!=j)
 ratio=[s[j]/abs(h[j])for j in range(n)if i!=j and h[j]]
 q=1+min([F(1)]+[x-1 for x in ratio])/2;assert q>1
 for j in range(n):
  a=(q*h[j]-s[j])*(1 if i==j else -1);b=q*h[j]+s[j]
  assert a>0 and b>0;minSym=min(a,b)if minSym is None else min(a,b,minSym);symScores+=2
T=z['requests'];assert len(T)==len(set(T))and all(t.bit_count()==3 for t in T)
posChecks=0
if z['unsigned']:
 for t in T:
  m=z['excludedPositiveCircuits'][str(t)];assert not m&t
  I=[i for i in range(n)if m>>i&1];assert len(I) in (4,5)
  if len(I)==4:
   assert m in BM and all(sum(U[i][k]for i in I)==0 for k in range(4))
  else:
   cs=[(-1)**j*det([U[i]for i in I if i!=v])for j,v in enumerate(I)]
   assert min(cs)>0 or max(cs)<0
   assert all(sum(c*U[i][k]for i,c in zip(I,cs))==0 for k in range(4))
  posChecks+=1
scoreCount=0;minMargin=None
for t in T:
 a=list(map(F,z['normals'][str(t)]))
 for i,v in enumerate(U):
  h=(dot(a,v)-s[i])*(1 if t>>i&1 else -1);assert h>0
  minMargin=h if minMargin is None else min(minMargin,h);scoreCount+=1
# Verify every supplied wall is a true oriented 5-circuit required by a stated request.
walls=z['walls']
for a in walls:
 r=a['row'];t=a['request'];assert t in T and len(r)==n and sum(bool(x)for x in r)==5
 assert all(x<=0 if t>>i&1 else x>=0 for i,x in enumerate(r))
 assert all(sum(x*v[k]for x,v in zip(r,U))==0 for k in range(4))
 assert dot(r,s)>0
# Prove every bound which is actually needed by a secant or a direct bound in root dual.
bd={(a['i'],a['sign']):a for a in z['bounds']};assert len(bd)==2*n
box=[(F(bd[i,1]['b']),-F(bd[i,-1]['b']))for i in range(n)];assert all(a<b for a,b in box)
required=set()
for q in z['rootDual']['rows']:
 k=q['kind'];p=q['param']
 if k=='lower':required.add((p,1))
 elif k=='upper':required.add((p,-1))
 elif k=='secant':required|={(p,1),(p,-1)}
assert required=={(a['i'],a['sign'])for a in z['bounds']if a['used']}
boundChecks=0;boundWeights=0;minResidual=None
for i,sg in sorted(required):
 a=bd[i,sg];b=F(a['b']);assert sg in(-1,1)
 W=[(j,F(w))for j,w in a['wallWeights']];assert all(w>0 for _,w in W)
 c=[F(sg*int(k==i))-b*E[k]-sum(w*walls[j]['row'][k]for j,w in W)for k in range(n)]
 val=[dot(c,g)for g in GG];assert all(x>=0 for x in val)and min(val)==F(a['minResidual'])
 minResidual=min(val)if minResidual is None else min(minResidual,min(val));boundChecks+=len(GG);boundWeights+=len(W)
# Construct exact quadratic-evaluation coefficient rows and linear square-envelope certificate.
P=list(itertools.combinations_with_replacement(range(4),2));V=[[F(x,K)for x in v]for v in U]
Q=[[v[i]*v[j]*(1 if i==j else 2)for i,j in P]for v in V]
def getrow(kind,param):
 a=[F(0)]*n;q=[F(0)]*10;b=F(0)
 if kind=='wall':a=list(map(F,walls[param]['row']))
 elif kind=='lower':a[param]=1;b=box[param][0]
 elif kind=='upper':a[param]=-1;b=-box[param][1]
 elif kind=='secant':
  l,u=box[param];a[param]=l+u;q=[-x for x in Q[param]];b=l*u
 elif kind=='tangent':
  i,j=param;l,u=box[i];x=[l,(l+u)/2,u][j]
  a[i]=-2*x;q=Q[i][:];b=-x*x
 elif kind=='q_nonneg':q=Q[param][:]
 elif kind=='psd_pair':
  i,j,sg=param;q[P.index((i,j))]=-2*sg;q[P.index((i,i))]=1;q[P.index((j,j))]=1
 elif kind=='psd_diag':q[P.index((param,param))]=1
 else:raise AssertionError
 return a,q,b
D0=z['rootDual'];lam=F(D0['lambdaWeight']);c=[lam*x for x in E];q=[F(0)]*10;rhs=lam
for row in D0['rows']:
 a,b,e=getrow(row['kind'],row['param']);w=F(row['weight']);assert w>0
 c=[x+w*y for x,y in zip(c,a)];q=[x+w*y for x,y in zip(q,b)];rhs+=w*e
assert not any(q) and rhs==F(D0['rhs'])>0
vals=[dot(c,g)for g in GG];assert all(x<0 for x in vals)and max(vals)==F(D0['maxGeneratorResidual'])
noPSD=all(row['kind']not in ('psd_pair','psd_diag','q_nonneg')for row in D0['rows'])
print(json.dumps(dict(MATCH=True,actualDirectionStocks=1,labels=n,unsigned=z['unsigned'],positiveComplementCircuits=posChecks,rank4Checks=math.comb(16,4)+math.comb(n,4),generatorSupports=supportCount,generators=len(GG),actualCommonNormRequests=len(T),strictRequestedScores=scoreCount,strictSymmetricSingletonScores=symScores,requiredWallCircuits=len(walls),exactIntervalBounds=len(required),boundWeights=boundWeights,boundGeneratorChecks=boundChecks,rootDualRows=len(D0['rows']),cancelledQuadraticVariables=10,rootGeneratorChecks=len(GG),strictPositiveRHS=True,strictNegativeGeneratorResiduals=True,noPSDNeeded=noPSD,minimumBoundResidual=str(minResidual),minimumRequestedMargin=str(minMargin))),flush=True)
