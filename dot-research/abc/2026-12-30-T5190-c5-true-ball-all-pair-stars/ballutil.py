import itertools,json,os
from fractions import Fraction as F
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);z=0
 for p in itertools.permutations(range(n)):
  x=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))
  for i,j in enumerate(p):x*=A[i][j]
  z+=x
 return z
def solve(A,b):
 M=[[F(x) for x in ai]+[F(y)]for ai,y in zip(A,b)];n=len(A)
 for j in range(n):
  i=next(i for i in range(j,n)if M[i][j]);M[j],M[i]=M[i],M[j]
  v=M[j][j];M[j]=[x/v for x in M[j]]
  for i in range(n):
   if i==j:continue
   v=M[i][j];M[i]=[x-v*y for x,y in zip(M[i],M[j])]
 return [r[-1]for r in M]
def mul(v,A):return [sum(v[i]*A[i][j]for i in range(4))for j in range(4)]
def sgn(x):return (x>0)-(x<0)
def sqsign(a,b,q):
 # Sign(a+b sqrt(q)) for exact positive rational q.
 if not a:return sgn(b)
 if not b:return sgn(a)
 if sgn(a)==sgn(b):return sgn(a)
 return sgn(a)*sgn(a*a-b*b*q)
def H(p):
 w=[-x for x in p];w[3]+=1;d=dot(w,w)
 if d==0:return [[F(i==j)for j in range(4)]for i in range(4)]
 return [[F(i==j)-2*w[i]*w[j]/d for j in range(4)]for i in range(4)]
def poles():
 for j in range(4):
  for s in (-1,1):yield [F(s*(i==j))for i in range(4)]
 for q in (1,2,3,4,5):
  for v in itertools.product(range(-4,5),repeat=3):
   x=[F(a,q)for a in v];d=dot(x,x)
   yield [2*a/(d+1)for a in x]+[(d-1)/(d+1)]
def pole_and_balls(z,o):
 A=o['matrix'];assert det(A)!=0
 U=z['U'];R=[mul(u,A)for u in U];q=[dot(r,r)for r in R]
 N=[solve(A,[F(x)for x in a])for a in o['normals']]
 assert all(sum(x*x for x in n)>1 for n in N)
 # Choose rational pole outside both strict caps and distinct from every site.
 p=None
 for x in poles():
  assert dot(x,x)==1
  if any(dot(n,x)>=1 for n in N):continue
  if any(dot(r,x)>0 and dot(r,x)**2==s for r,s in zip(R,q)):continue
  p=x;break
 assert p is not None
 B=H(p);assert all(dot(B[i],B[j])==int(i==j)for i in range(4)for j in range(4))
 assert mul(p,B)==[0,0,0,1]
 W=[mul(r,B)for r in R];assert all(dot(w,w)==s and not(w[3]>0 and w[3]**2==s)for w,s in zip(W,q))
 out=[];cp=0
 for k,n in zip(o['pair'],N):
  a=mul(n,B);assert a[3]==dot(n,p)<1
  C=[x/(1-a[3])for x in a[:3]];r2=(dot(a,a)-1)/(1-a[3])**2
  assert r2>0
  for i,(w,s) in enumerate(zip(W,q)):
   # Multiply actual ordinary squared-distance minus radius^2 by positive (sqrt(q)-w4)^2.
   # All values rational until final exact quadratic-field sign comparison.
   P=[w[j]+C[j]*w[3]for j in range(3)]
   f=dot(P,P)+dot(C,C)*s-r2*(s+w[3]**2)
   g=-2*dot(P,C)+2*r2*w[3]
   s0=sqsign(f,g,s)
   assert s0==(-1 if z['T'][k]>>i&1 else 1)
   # Independently compare original sphere cap score with sqrt(q).
   ns=dot(n,R[i]);assert sqsign(ns,-1,s)==-s0
   cp+=1
  out.append(dict(request=k,center=list(map(str,C)),radius2=str(r2)))
 return dict(pair=o['pair'],pole=list(map(str,p)),balls=out,strictPowerChecks=cp)
if __name__=='__main__':
 z=json.load(open(os.path.join(D,'sphere-family.json')));out=[pole_and_balls(z,o)for o in z['pairs']]
 assert len(out)==3 and sorted(tuple(o['pair'])for o in out)==list(itertools.combinations(range(3),2))
 print(json.dumps(dict(MATCH=True,ordinaryBallPairs=len(out),exactQuadraticPowerChecks=sum(o['strictPowerChecks']for o in out),controls=out)))
