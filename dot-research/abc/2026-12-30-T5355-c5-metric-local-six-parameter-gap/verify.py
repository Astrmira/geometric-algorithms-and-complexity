import json,itertools,math,os
from fractions import Fraction as F
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);s=0
 for p in itertools.permutations(range(n)):
  v=(-1)**sum(p[i]>p[j]for i in range(n)for j in range(i+1,n))
  for i,j in enumerate(p):v*=A[i][j]
  s+=v
 return s
def mask(J):return sum(1<<i for i in J)
def null3(A):return [(-1)**j*det([[x[k]for k in range(4)if k!=j]for x in A])for j in range(4)]
def matmul(A,B):return [[dot(a,b)for b in zip(*B)]for a in A]
def transpose(A):return [list(x)for x in zip(*A)]
def solve(A,b):
 X=[[F(x)for x in a]+[F(y)]for a,y in zip(A,b)];n=len(A)
 for k in range(n):
  j=next(j for j in range(k,n)if X[j][k]);X[k],X[j]=X[j],X[k];a=X[k][k];X[k]=[x/a for x in X[k]]
  for j in range(n):
   if j!=k:
    a=X[j][k];X[j]=[x-a*y for x,y in zip(X[j],X[k])]
 return [r[-1]for r in X]
def cone(V):
 G=set();rows=0
 for J in itertools.combinations(range(len(V)),3):
  u=null3([V[i]for i in J]);assert any(u)
  d=math.gcd(*u);u=[x//d for x in u]
  g=[abs(dot(u,v))for v in V];d=math.gcd(*g);assert d
  G.add(tuple(x//d for x in g));rows+=1
 return sorted(G),rows
def metric_spd(U,l,A):
 # for independent spanning basis coordinates, solve exact linear map A sending row V to target row R.
 M=transpose([solve(U,[r[j]for r in A])for j in range(len(U))]);Q=matmul(M,transpose(M))
 assert all(det([r[:k]for r in Q[:k]])>0 for k in range(1,len(Q)+1))
 return Q
if __name__=='__main__':
 z=json.load(open(os.path.join(D,'input.json')));V=z['U'];B=z['blocks'];K=z['scale'];E=z['basis'];J=z['special'];sub=E+J
 assert all(all(sum(V[i][h]for i in L)==0 for h in range(4))for L in B)
 assert all(bool(det([V[i]for i in L]))==(mask(L)not in [mask(J0)for J0 in B])for L in itertools.combinations(range(16),4))
 assert all(det([V[i]for i in L])for L in itertools.combinations(sub,4))
 assert [V[i]for i in E]==[[K*int(i==j)for j in range(4)]for i in range(4)]
 assert V[J[0]]==[K,K,1,2]and V[J[1]]==[K,-K,3,5]
 G,ng=cone(V);assert len(G)==548
 # Exact full-stock riZ representation: l1 is from four coordinate functionals, plus strict positive weight on every generator.
 total=[sum(g[i]for g in G)for i in range(16)]
 tiny=F(1,1+max(total));s=[F(sum(map(abs,v)))+tiny*total[i]for i,v in enumerate(V)]
 # Explicit represent l1 in G (basis normals may or may not be generator rays; generic case decompose via chamber).
 # Here each coordinate axis is a null direction of the three independent rows of one block:
 for j in range(4):
  h=[abs(v[j])for v in V];d=math.gcd(*h);h=tuple(x//d for x in h)
  # If not an extreme ray, show it is represented by direct finite polyhedral cone proof, not numerical LP.
  # Independently verify exact decomposition into at most four chamber rays by enumerating sign-compatible primitive null rays.
  uv=[int(k==j)for k in range(4)];R=[]
  for T in itertools.combinations(range(16),3):
   u=null3([V[i]for i in T]);d0=math.gcd(*u);u=[x//d0 for x in u]
   for q in (u,[-x for x in u]):
    if all(dot(q,v)*dot(uv,v)>=0 and (dot(uv,v)!=0 or dot(q,v)==0) for v in V):
     if q not in R:R.append(q)
  ok=False
  for t in range(1,5):
   for Q0 in itertools.combinations(R,t):
    for ix in itertools.combinations(range(4),t):
     A=[[q[i]for q in Q0]for i in ix]
     if not det(A):continue
     w=solve(A,[uv[i]for i in ix])
     if all(x>=0 for x in w)and all(sum(a*q[i]for a,q in zip(w,Q0))==uv[i]for i in range(4)):
      assert all(sum(a*abs(dot(q,v))for a,q in zip(w,Q0))==abs(dot(uv,v))for v in V)
      ok=True;break
    if ok:break
   if ok:break
  assert ok
 # Independent six-label restriction also in riZ: all full rank3 rays restricted to sub are zonoid, and each local null ray appears in full list.
 GL,nloc=cone([V[i]for i in sub]);assert len(GL)==20
 local_from_full=set()
 for g in G:
  h=tuple(g[i]for i in sub);dd=math.gcd(*h);assert dd
  local_from_full.add(tuple(x//dd for x in h))
 assert set(GL)<=local_from_full
 assert all(x>0 for x in s)and all(s[i]<=K+1 for i in E)
 u=[F(x,K)for x in V[J[0]]];v=[F(x,K)for x in V[J[1]]];R=[[u[i]*u[j]+v[i]*v[j]for j in range(4)]for i in range(4)]
 L=[sum(abs(x)for x in row)for row in R]
 P=[[F(i==j)*L[i]-R[i][j]for j in range(4)]for i in range(4)]
 # SOS decomposition in coefficient space of PSD matrix dual.
 H=[[F(0)]*4 for _ in range(4)]
 for i,j in itertools.combinations(range(4),2):
  a=abs(R[i][j]);h=[F(k==i)-(1 if R[i][j]>=0 else -1)*F(k==j)for k in range(4)]
  for l in range(4):
   for k in range(4):H[l][k]+=a*h[l]*h[k]
 assert H==P
 rhs=sum(L[k]*(s[i]/K)**2 for k,i in enumerate(E));lhs=sum((s[i]/K)**2 for i in J)
 assert rhs<5 and lhs>=8 and lhs>rhs
 print(json.dumps(dict(MATCH=True,fullDirections=16,genericSix=sub,fullRank4Checks=1820,localRank4Checks=15,fullGenerators=len(G),localGenerators=len(GL),globalAndLocalInteriorZ=True,dualUpper=str(rhs),targetLower=str(lhs),violatedSquaredMargin=str(lhs-rhs))),flush=True)
 # Positive full-rank single-circuit controls in dimensions 2,3,4 (chosen rational closed vectors states).
 cases=[[[3,0],[0,4],[-3,-4]],[[3,0,0],[0,4,0],[0,0,12],[-3,-4,-12]],[[1,0,0,0],[0,2,0,0],[0,0,2,0],[0,0,0,4],[-1,-2,-2,-4]]]
 # Last example resultant 5, 4D rank full. Use l=square-root lengths exactly integer.
 for V0 in cases:
  n=len(V0);d=n-1;ls=[math.isqrt(dot(x,x))for x in V0];assert all(a*a==dot(x,x)for a,x in zip(ls,V0))
  assert all(a>0 and a<sum(ls)-a for a in ls) and det(V0[:-1])
  # Change original direction basis by an invertible integer triangular map, then restore using rational exact SPD.
  A=[[int(i==j)+int(j==i+1)for j in range(d)]for i in range(d)]
  U0=matmul(V0,A);Q=metric_spd(U0[:-1],ls,V0[:-1])
  assert all(dot(x,[dot(q,x)for q in Q])==l*l for x,l in zip(U0,ls))
  print(json.dumps(dict(MATCH=True,singleCircuitDimension=d,sideLengths=ls,trueMetric=True)),flush=True)
