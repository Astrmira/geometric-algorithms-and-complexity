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
def cir(U,J):
 a=[0]*16
 for k,i in enumerate(J):a[i]=(-1)**k*det([U[j]for j in J if j!=i])
 return a
def solve(A,b):
 X=[[F(x)for x in a]+[F(y)]for a,y in zip(A,b)];n=len(A)
 for j in range(n):
  i=next(i for i in range(j,n)if X[i][j]);X[j],X[i]=X[i],X[j];d=X[j][j];X[j]=[x/d for x in X[j]]
  for i in range(n):
   if i!=j:
    d=X[i][j];X[i]=[x-d*y for x,y in zip(X[i],X[j])]
 return [r[-1]for r in X]
z=json.load(open(os.path.join(D,'input.json')));V=z['U'];BM=[mask(K)for K in z['blocks']]
E=[int(i in z['basis'])for i in range(16)];T=z['requests'];box=[(F(z['bounds'][2*i]['b']),-F(z['bounds'][2*i+1]['b']))for i in range(16)]
baseD={J:sgn(det([V[i]for i in J]))for J in itertools.combinations(range(16),4)}
src=[]
for a in z['walls']:
 r=a['row'];J=tuple(i for i,x in enumerate(r)if x);q=cir(V,J);m=F(r[J[0]],q[J[0]])
 assert all(m*x==y for x,y in zip(q,r));src.append((J,m))
rep={};supports=[]
for J in itertools.combinations(range(16),3):
 u=null3([V[i]for i in J]);h=[dot(u,v)for v in V];d=math.gcd(*h);assert d
 g=tuple(abs(x)//d for x in h);rep[g]=(J,F(1,d));supports.append((J,F(1,d),g))
assert len(rep)==548
tot=[sum(g[i]for g in rep)for i in range(16)];tau=F(1,1+max(tot));assert [F(sum(map(abs,v)))+tau*tot[i]for i,v in enumerate(V)]==list(map(F,z['s']))
piv=[9,10,11,12,13,14,16,17,18,19]
P=list(itertools.combinations_with_replacement(range(4),2))
def run(U):
 assert all(sum(U[i][j]for i in K)==0 for K in z['blocks']for j in range(4))
 for J,s in baseD.items():assert sgn(det([U[i]for i in J]))==s
 # Fixed cofactor multipliers preserve baseline wall normalization continuously.
 R=[]
 for a,(J,m) in zip(z['walls'],src):
  r=[m*x for x in cir(U,J)];assert all(sgn(x)==sgn(y)for x,y in zip(r,a['row']));assert all(sum(x*v[k]for x,v in zip(r,U))==0 for k in range(4));R.append(r)
 # Recompute all exact generator support evaluations, retaining differentiable branch normalization factors.
 G=[];H={}
 for J,m,bg in supports:
  u=[m*x for x in null3([U[i]for i in J])];h=[dot(u,v)for v in U];g=tuple(map(abs,h));G.append(g)
  if (J,m)==rep[bg]:H[bg]=h
 assert len(H)==len(rep)
 Gh=[tuple(map(abs,h))for h in H.values()]
 # Every rank-three support remains the same projective class as its representative.
 for g,(_,_,bg)in zip(G,supports):
  v=list(map(abs,H[bg]));i=next(i for i,x in enumerate(v)if x);assert g[i]>0 and all(x*v[i]==y*g[i]for x,y in zip(g,v))
 # Actual norm and all requested positive witnesses remain strict.
 s=[F(sum(map(abs,v)))+tau*sum(g[i]for g in Gh)for i,v in enumerate(U)]
 assert all(x>0 for x in s)
 for t in T:
  a=list(map(F,z['normals'][str(t)]));assert all((dot(a,v)-s[i])*(1 if t>>i&1 else -1)>0 for i,v in enumerate(U))
 for i in range(16):
  h=[F(sum(sgn(x)*y for x,y in zip(U[i],U[j])))+tau*sum(sgn(a[i])*a[j]for a in H.values())for j in range(16)]
  assert h[i]==s[i] and all(abs(h[j])<s[j]for j in range(16)if j!=i)
 # All needed bound duals remain strict on every generator, unchanged weights.
 Mb=None;bc=0
 for a in z['bounds']:
  if not a['used']:continue
  i=a['i'];sg=a['sign'];b=F(a['b']);W=[(j,F(x))for j,x in a['wallWeights']]
  c=[F(sg*int(k==i))-b*E[k]-sum(w*R[j][k]for j,w in W)for k in range(16)]
  v=[dot(c,g)for g in G];assert all(x>0 for x in v);Mb=min(v)if Mb is None else min(Mb,min(v));bc+=len(G)
 # Rebuild perturbed quadratic coefficient rows, keep nonpivot dual weights fixed; adjust 10 pivot weights by exact 10x10 solve.
 Q=[[F(v[i],z['scale'])*F(v[j],z['scale'])*(1 if i==j else 2)for i,j in P]for v in U]
 def row(k,p):
  a=[F(0)]*16;b=[F(0)]*10;c=F(0)
  if k=='wall':a=R[p][:]
  elif k=='lower':a[p]=1;c=box[p][0]
  elif k=='upper':a[p]=-1;c=-box[p][1]
  elif k=='secant':
   l,u=box[p];a[p]=l+u;b=[-x for x in Q[p]];c=l*u
  elif k=='tangent':
   i,j=p;l,u=box[i];x=[l,(l+u)/2,u][j];a[i]=-2*x;b=Q[i][:];c=-x*x
  else:raise AssertionError
  return a,b,c
 A=[row(v['kind'],v['param'])for v in z['rootDual']['rows']];w=[F(a['weight'])for a in z['rootDual']['rows']];lam=F(z['rootDual']['lambdaWeight'])
 M=[[A[i][1][j]for i in piv]for j in range(10)];assert det(M)
 rhs=[-sum(w[i]*A[i][1][j]for i in range(len(w))if i not in piv)for j in range(10)]
 sol=solve(M,rhs)
 for i,v in zip(piv,sol):w[i]=v
 assert all(a>0 for a in w) and all(sum(a*R0[1][j]for a,R0 in zip(w,A))==0 for j in range(10))
 c=[lam*E[i]+sum(a*R0[0][i]for a,R0 in zip(w,A))for i in range(16)];rhs=lam+sum(a*R0[2]for a,R0 in zip(w,A))
 vals=[dot(c,g)for g in G];assert rhs>0 and max(vals)<0
 return dict(boundGeneratorChecks=bc,rootGeneratorChecks=len(vals),minBoundMargin=str(Mb),rootRHS=str(rhs),maxRootResidual=str(max(vals)),minimumAdjustedWeight=str(min(w)))
if __name__=='__main__':
 base=run([[F(x)for x in v]for v in V]);print(json.dumps(dict(BASE=True,**base)),flush=True)
 for K,h in ((z['blocks'][0],3),(z['blocks'][2],1)):
  for k in range(40):
   U=[[F(x)for x in v]for v in V];p=F(1,2**k);U[K[0]][h]+=p;U[K[-1]][h]-=p
   try:o=run(U);break
   except (AssertionError,StopIteration):continue
  else:raise AssertionError('no perturbation')
  print(json.dumps(dict(MATCH=True,perturbedPair=[K[0],K[-1]],axis=h,step=str(p),**o)),flush=True)
