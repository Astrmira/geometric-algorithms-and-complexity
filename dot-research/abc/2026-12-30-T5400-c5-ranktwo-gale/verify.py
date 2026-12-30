import itertools,functools,collections,math,json
from fractions import Fraction as F
assert __debug__
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);s=0
 for p in itertools.permutations(range(n)):
  q=(-1)**sum(p[i]>p[j] for i in range(n)for j in range(i+1,n))
  for i,j in enumerate(p):q*=A[i][j]
  s+=q
 return s
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sgn(x):return (x>0)-(x<0)
def cmp(a,b):
 q=lambda x:0 if x[1]>0 or(x[1]==0 and x[0]>0)else 1
 if q(a)!=q(b):return -1 if q(a)<q(b)else 1
 return -sgn(cross(a,b))
def solve(A,b):
 X=[[F(y)for y in a]+[F(x)]for a,x in zip(A,b)];n=len(A)
 for j in range(n):
  i=next(i for i in range(j,n)if X[i][j]);X[j],X[i]=X[i],X[j];a=X[j][j];X[j]=[x/a for x in X[j]]
  for i in range(n):
   if i!=j:
    a=X[i][j];X[i]=[x-a*y for x,y in zip(X[i],X[j])]
 return [r[-1]for r in X]
def VfromG(G):
 # independent first two Gale columns; choose a rational kernel basis in R6 and integer-scale the entire basis.
 A=[[G[j][i]for j in range(2)]for i in range(2)];Z=[]
 for j in range(2,6):
  a=solve(A,[-x for x in G[j]]);z=a+[F(i==j)for i in range(2,6)];Z.append(z)
 V=[list(r)for r in zip(*Z)];d=math.lcm(*(x.denominator for r in V for x in r));V=[[int(x*d)for x in r]for r in V]
 assert all(sum(G[i][j]*V[i][k]for i in range(6))==0 for j in range(2)for k in range(4))
 assert all(det([V[i]for i in J]) for J in itertools.combinations(range(6),4))
 return V
def rsets(q,G):
 R=[]
 for i,a in enumerate(G):
  if cross(a,q)==0 and dot(a,q)>0:R.append({i:F(dot(a,q),dot(a,a))})
 for i,j in itertools.combinations(range(len(G)),2):
  a,b=G[i],G[j];z=cross(a,b);r=F(cross(q,b),z);s=F(cross(a,q),z)
  if r>0 and s>0:R.append({i:r,j:s})
 return R
def repr2(q,G):
 R=rsets(q,G)
 for a,b in itertools.combinations(R,2):
  if set(a).isdisjoint(b):
   assert all(sum(x*G[i][j]for i,x in a.items())==q[j]==sum(x*G[i][j]for i,x in b.items())for j in range(2))
   return a,b
 return None
def hit(q,G):return repr2(q,G)is not None
def cone2(q,R):
 if any(cross(a,q)==0 and dot(a,q)>0 for a in R):return True
 for a,b in itertools.combinations(R,2):
  z=cross(a,b)
  if z and cross(q,b)*z>=0 and cross(a,q)*z>=0:return True
 return False
def circuit(V,J):
 a=[0]*6
 for j,i in enumerate(J):a[i]=(-1)**j*det([V[k]for k in J if k!=i])
 assert all(a[i]for i in J)and all(sum(a[i]*V[i][h]for i in range(6))==0 for h in range(4))
 return a
def mask(J):return sum(1<<i for i in J)
T=[mask(J)for J in itertools.combinations(range(6),3)]
def cap_witnesses(V,s0):
 # All strict signs for actual affine cap with beta<0, using homogeneous pointed cone with explicit intercept row.
 R=[v+[s]for v,s in zip(V,s0)]+[[0,0,0,0,1]];N=127
 rays=[]
 for K in itertools.combinations(range(7),4):
  a=[(-1)**j*det([[R[i][k]for k in range(5)if k!=j]for i in K])for j in range(5)]
  if not any(a):continue
  h=[dot(a,r)for r in R];I=mask(i for i,x in enumerate(h)if x>0);B=mask(i for i,x in enumerate(h)if x<0)
  for e,P,Q in ((1,I,B),(-1,B,I)):
   rays.append((P,Q,[F(e*x,max(map(abs,a)))for x in a]))
 C={}
 for t in T:
  L=[(P|Q,a)for P,Q,a in rays if P&t==P and Q&t==0]
  # P subset positive t includes no intercept row; Q subset negative includes intercept.
  c=0;h=[F(0)]*5
  for m,u in L:
   if m&~c:c|=m;h=[a+b for a,b in zip(h,u)]
  if c!=N:continue
  assert h[-1]<0
  a=[-x/h[-1]for x in h[:4]]
  assert all((dot(a,v)-s)*(1 if t>>i&1 else -1)>0 for i,(v,s)in enumerate(zip(V,s0)))
  C[t]=a
 return C
def predicted(V,s):
 C=[circuit(V,J)for J in itertools.combinations(range(6),5)]
 assert all(dot(a,s)for a in C)
 T0=[]
 for t in T:
  ok=True
  for a in C:
   p=mask(i for i,x in enumerate(a)if x>0);n=mask(i for i,x in enumerate(a)if x<0);q=dot(a,s)
   if (t&(p|n)==p and q>=0)or(t&(p|n)==n and q<=0):ok=False;break
  if ok:T0.append(t)
 return T0,C
def one(G,V,q):
 a,b=repr2(q,G);y=[F(a.get(i,0))-F(b.get(i,0))for i in range(6)]
 u=solve(V[:4],y[:4]);assert all(dot(v,u)==w for v,w in zip(V,y))
 s0=list(map(abs,y));assert all(sum(g[j]*s for g,s in zip(G,s0))==2*q[j]for j in range(2))
 T0,C=predicted(V,s0);W=cap_witnesses(V,s0);assert set(T0)==set(W)
 q0=[dot(v,v)for v in V];B=[1+x for x in q0]
 # Choose actual SPD Q=u u^T+delta^2 I. Scalar reciprocal changes <= delta sqrt(q0_i)<=delta B_i.
 delta=min(F(1),*(abs(dot(a,s0))/(2*sum(abs(x)*b for x,b in zip(a,B)))for a in C))
 for t,a in W.items():
  for i,v in enumerate(V):
   h=(dot(a,v)-s0[i])*(1 if t>>i&1 else -1);assert h>0;delta=min(delta,h/(2*B[i]))
 assert delta>0
 Q2=[s*s+delta*delta*b for s,b in zip(s0,q0)];assert all(x>0 for x in Q2)
 chk=0
 for t,a in W.items():
  for i,v in enumerate(V):
   h=dot(a,v)
   if t>>i&1:assert h>0 and h*h>Q2[i]
   else:assert h<=0 or h*h<Q2[i]
   chk+=1
 # Wall signs independently rigorous by the square-root difference bound.
 for a in C:assert abs(dot(a,s0))>delta*sum(abs(x)*b for x,b in zip(a,B))
 return dict(caps=len(W),strictSPDScores=chk,delta=str(delta))
if __name__=='__main__':
 H=collections.Counter();types=0;sectors=0;caps=0;checks=0;out=[]
 for s in itertools.product((-1,1),repeat=6):
  G=[(e,e*(i+1))for i,e in enumerate(s)];V=VfromG(G)
  R=[a for g in G for a in (g,(-g[0],-g[1]))];R.sort(key=functools.cmp_to_key(cmp))
  Y=[(a[0]+b[0],a[1]+b[1])for a,b in zip(R,R[1:]+R[:1])]
  Z=[a for a in R+Y if hit(a,G)];a=[hit(y,G)for y in Y];b=[cone2(y,Z)for y in Y];assert a==b
  for i,t in enumerate(a):
   if t:assert hit(R[i],G)and hit(R[(i+1)%12],G)
  A=[]
  for y,t in zip(Y,a):
   if t:
    q=one(G,V,y);A.append(q);sectors+=1;caps+=q['caps'];checks+=q['strictSPDScores']
  H[len(A)]+=1;types+=1
  out.append(dict(signs=''.join('+' if e>0 else '-'for e in s),sectors=len(A),strictCaps=sum(q['caps']for q in A),strictSPDScores=sum(q['strictSPDScores']for q in A)))
 assert H=={3:24,5:24,12:16}and sectors==384
 print(json.dumps(dict(MATCH=True,types=types,sectors=sectors,actualAffineCapInstances=caps,actualStrictSphereScores=checks,rank4Checks=types*15,distribution=dict(H),controls=out)))
