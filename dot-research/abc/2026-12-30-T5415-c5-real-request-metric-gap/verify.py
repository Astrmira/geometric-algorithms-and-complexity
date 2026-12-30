import itertools,math,json,os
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
z=json.load(open(os.path.join(D,'input.json')));U=z['U'];B=z['blocks'];K=z['scale'];E=[int(i in z['basis'])for i in range(16)]
assert all(x>0 for x in E if x) and sum(E)==4
assert sorted(i for J in B for i in J)==list(range(16))
assert all(len(J)==4 and all(sum(U[i][k]for i in J)==0 for k in range(4))for J in B)
BM=[mask(J)for J in B]
for J in itertools.combinations(range(16),4):assert bool(det([U[i]for i in J]))==(mask(J)not in BM)
G={};supportCount=0
for J in itertools.combinations(range(16),3):
 u=null3([U[i]for i in J]);assert any(u)
 h=[dot(u,v)for v in U];d=math.gcd(*h);assert d
 v=tuple(abs(a)//d for a in h)
 h=tuple(a//d for a in h);assert tuple(map(abs,h))==v
 G[v]=h;supportCount+=1
GG=sorted(G);assert len(GG)==548
# Exact radial zonoid norm (positive on every ray), and strict symmetric support exposures.
total=[sum(g[i]for g in GG)for i in range(16)];tau=F(1,1+max(total))
s=list(map(F,z['s']));assert all(x>0 for x in s)
assert s==[sum(map(abs,v))+tau*total[i]for i,v in enumerate(U)]
# Independent support score matrix from the actual finite zonotope segments.
symScores=0;minSym=None
for i in range(16):
 h=[F(sum(sgn(x)*y for x,y in zip(U[i],U[j])))+tau*sum(sgn(G[g][i])*G[g][j]for g in GG)for j in range(16)]
 assert h[i]==s[i] and all(abs(h[j])<s[j]for j in range(16)if i!=j)
 ratio=[s[j]/abs(h[j])for j in range(16)if i!=j and h[j]]
 q=1+min([F(1)]+[x-1 for x in ratio])/2;assert q>1
 for j in range(16):
  a=(q*h[j]-s[j])*(1 if i==j else -1);b=q*h[j]+s[j]
  assert a>0 and b>0;minSym=min(a,b)if minSym is None else min(a,b,minSym);symScores+=2
T=z['requests'];assert len(T)==len(set(T))and all(t.bit_count()==3 for t in T)
scoreCount=0;minMargin=None
for t in T:
 a=list(map(F,z['normals'][str(t)]))
 for i,v in enumerate(U):
  h=(dot(a,v)-s[i])*(1 if t>>i&1 else -1);assert h>0
  minMargin=h if minMargin is None else min(minMargin,h);scoreCount+=1
# Verify every supplied wall is a true oriented 5-circuit required by a stated request.
walls=z['walls']
for a in walls:
 r=a['row'];t=a['request'];assert t in T and len(r)==16 and sum(bool(x)for x in r)==5
 assert all(x<=0 if t>>i&1 else x>=0 for i,x in enumerate(r))
 assert all(sum(x*v[k]for x,v in zip(r,U))==0 for k in range(4))
 assert dot(r,s)>0
# Prove every bound which is actually needed by a secant or a direct bound in root dual.
bd={(a['i'],a['sign']):a for a in z['bounds']};assert len(bd)==32
box=[(F(bd[i,1]['b']),-F(bd[i,-1]['b']))for i in range(16)];assert all(a<b for a,b in box)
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
 c=[F(sg*int(k==i))-b*E[k]-sum(w*walls[j]['row'][k]for j,w in W)for k in range(16)]
 val=[dot(c,g)for g in GG];assert all(x>=0 for x in val)and min(val)==F(a['minResidual'])
 minResidual=min(val)if minResidual is None else min(minResidual,min(val));boundChecks+=len(GG);boundWeights+=len(W)
# Construct exact quadratic-evaluation coefficient rows and linear square-envelope certificate.
P=list(itertools.combinations_with_replacement(range(4),2));V=[[F(x,K)for x in v]for v in U]
Q=[[v[i]*v[j]*(1 if i==j else 2)for i,j in P]for v in V]
def getrow(kind,param):
 a=[F(0)]*16;q=[F(0)]*10;b=F(0)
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
assert all(row['kind']not in ('psd_pair','psd_diag','q_nonneg')for row in D0['rows'])
print(json.dumps(dict(MATCH=True,actualDirectionStocks=1,rank4Checks=1820,generatorSupports=supportCount,generators=len(GG),actualCommonNormRequests=len(T),strictRequestedScores=scoreCount,strictSymmetricSingletonScores=symScores,requiredWallCircuits=len(walls),exactIntervalBounds=len(required),boundWeights=boundWeights,boundGeneratorChecks=boundChecks,rootDualRows=len(D0['rows']),cancelledQuadraticVariables=10,rootGeneratorChecks=len(GG),strictPositiveRHS=True,strictNegativeGeneratorResiduals=True,noPSDNeeded=True,minimumBoundResidual=str(minResidual),minimumRequestedMargin=str(minMargin))),flush=True)
