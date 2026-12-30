import json,random
from fractions import Fraction as F
from verify import dot,det,matmul,transpose,solve
assert __debug__
def gram(l):
 l=list(map(F,l));m=len(l);assert m>=3 and all(x>0 and x<sum(l)-x for x in l)
 if m==3:
  q=(l[2]**2-l[0]**2-l[1]**2)/2
  G=[[l[0]**2,q],[q,l[1]**2]]
 else:
  a,b=l[:2];rest=l[2:];S=sum(rest);M=max(rest)
  low=max(abs(a-b),max(0,2*M-S));high=min(a+b,S)
  assert low<high;r=(low+high)/2
  H=gram([r]+rest)
  alpha=(r*r+a*a-b*b)/(2*r*r);z2=a*a-alpha*alpha*r*r;assert z2>0
  n=m-1;G=[[F(0)]*n for _ in range(n)]
  G[0][0]=a*a;G[1][1]=b*b;G[0][1]=G[1][0]=alpha*(1-alpha)*r*r-z2
  for j in range(2,n):
   G[0][j]=G[j][0]=alpha*H[0][j-1]
   G[1][j]=G[j][1]=(1-alpha)*H[0][j-1]
   for k in range(2,n):G[j][k]=H[j-1][k-1]
 assert all(det([r[:k]for r in G[:k]])>0 for k in range(1,m))
 assert all(G[i][i]==l[i]**2 for i in range(m-1))and sum(sum(row)for row in G)==l[-1]**2
 return G
def congr(A,G):
 # Q=A^{-1} G A^{-T} with rows of A the chosen vectors.
 inv=transpose([solve(A,[F(i==j)for i in range(len(A))])for j in range(len(A))])
 Q=matmul(matmul(inv,G),transpose(inv))
 assert all(det([r[:k]for r in Q[:k]])>0 for k in range(1,len(A)+1))
 return Q
def glue(U,W):
 # Local forms on ordered bases with shared first vector; concatenate, cross complements orthogonal after removing shared projection.
 a=U[0][0];assert a==W[0][0]and a>0
 m=len(U);n=len(W);G=[[F(0)]*(m+n-1)for _ in range(m+n-1)]
 for i in range(m):
  for j in range(m):G[i][j]=U[i][j]
 for i in range(n):
  for j in range(n):G[0 if i==0 else i+m-1][0 if j==0 else j+m-1]=W[i][j]
 for i in range(1,m):
  for j in range(1,n):G[i][j+m-1]=G[j+m-1][i]=U[i][0]*W[0][j]/a
 assert all(det([r[:k]for r in G[:k]])>0 for k in range(1,len(G)+1))
 return G
def check(U,s,Q):
 assert all(det([r[:k]for r in Q[:k]])>0 for k in range(1,len(Q)+1))
 assert all(dot(v,[dot(a,v)for a in Q])==x*x for v,x in zip(U,s))
if __name__=='__main__':
 r=random.Random(879311);cases=0;checks=0;maxbits=0
 for d in range(2,9):
  for j in range(12 if d<=5 else 3):
   while True:
    L=[F(r.randrange(1,50),r.randrange(1,7))for _ in range(d+1)]
    if all(x<sum(L)-x for x in L):break
   H=gram(L)
   # arbitrary integer invertible triangular basis and rational nonunit circuit coefficients
   A=[[F(int(i==j)+(r.randrange(-4,5)if j>i else 0))for j in range(d)]for i in range(d)]
   lam=[F(r.randrange(1,8),r.randrange(1,5))for i in range(d+1)]
   V=[[x/lam[i]for x in a]for i,a in enumerate(A)]+[[-sum(a[j]for a in A)/lam[-1]for j in range(d)]]
   G=congr(A,H);S=[a/b for a,b in zip(L,lam)];check(V,S,G)
   cases+=1;checks+=d+1;maxbits=max(maxbits,max(max(x.numerator.bit_length(),x.denominator.bit_length())for a in G for x in a))
 print(json.dumps(dict(MATCH=True,randomSingleCircuitCases=cases,exactQuadraticChecks=checks,maxCoefficientBits=maxbits)),flush=True)
 # disjoint two 3-circuits spanning two complementary planes
 E=[[F(i==j)for j in range(4)]for i in range(4)]
 U=[E[0],E[1],[-x-y for x,y in zip(E[0],E[1])],E[2],E[3],[-x-y for x,y in zip(E[2],E[3])]]
 a=gram([3,4,6]);b=gram([5,7,8]);Q=[[F(0)]*4 for _ in range(4)]
 for i in range(2):
  for j in range(2):Q[i][j]=a[i][j];Q[i+2][j+2]=b[i][j]
 check(U,[3,4,6,5,7,8],Q)
 print(json.dumps(dict(MATCH=True,disjointCircuitSix=True,exactLengths=6)),flush=True)
 # singly glued circuits rank 2+3-1=4
 A=gram([3,4,6]);B=gram([3,5,6,7]);Q=glue(A,B)
 U=[E[0],E[1],[-x-y for x,y in zip(E[0],E[1])],E[2],E[3],[-x-y-z for x,y,z in zip(E[0],E[2],E[3])]]
 check(U,[3,4,6,5,6,7],Q)
 print(json.dumps(dict(MATCH=True,singleRayGlueSix=True,exactLengths=6)),flush=True)
 # a generic six inventory with a whole positive pair and one 5-circuit
 U=[E[0],[-2*x for x in E[0]],E[1],E[2],E[3],[-sum(E[j][i]for j in range(4))for i in range(4)]]
 Q=gram([3,4,5,6,7]);check(U,[3,6,4,5,6,7],Q)
 print(json.dumps(dict(MATCH=True,positivePairGenericSix=True,exactLengths=6)),flush=True)
