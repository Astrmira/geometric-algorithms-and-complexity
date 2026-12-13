from fractions import Fraction as F
from itertools import combinations_with_replacement
from math import ceil
N=5
pts=[(F(1),F(u),F(q),F(l),F(u*u)+F(q*q,l)-a2)
     for l,a2 in ((1,1),(4,2))for u in range(-2,3)for q in range(-2,3)]
pairs=list(combinations_with_replacement(range(N),2))
assert len(pairs)==15
rows=[[x[i]*x[j]for i,j in pairs if (i,j)!=(3,3)]for x in pts]

def pivots(E):
 A=[list(r)for r in E];ix=list(range(len(A)));ret=[];r=0
 for j in range(len(A[0])):
  h=next((i for i in range(r,len(A)) if A[i][j]),None)
  if h is None:continue
  A[r],A[h]=A[h],A[r]; ix[r],ix[h]=ix[h],ix[r]
  d=A[r][j];A[r]=[z/d for z in A[r]];ret.append(ix[r])
  for i in range(r+1,len(A)):
   t=A[i][j]; A[i]=[x-t*y for x,y in zip(A[i],A[r])]
  r+=1
 return ret
def inverse(M):
 n=len(M);A=[r+[F(i==j) for j in range(n)]for i,r in enumerate(M)]
 for j in range(n):
  h=next(i for i in range(j,n)if A[i][j])
  A[j],A[h]=A[h],A[j]
  d=A[j][j];A[j]=[z/d for z in A[j]]
  for i in range(n):
   if i==j:continue
   t=A[i][j];A[i]=[x-t*y for x,y in zip(A[i],A[j])]
 assert all(A[i][j]==(i==j)for i in range(n)for j in range(n))
 return [r[n:]for r in A]
I=pivots(rows);assert len(I)==14
B=inverse([rows[i]for i in I])
C=max(sum(map(abs,r))for r in B)
assert len(pivots(pts))==5
columns=[(F(x*x),F(-2*x),F(-2*y),F(y*y),F(1))for x,y in ((0,0),(1,0),(-1,0),(0,1),(0,-1))]
assert len(pivots(columns))==5
assert all((p[3]-p[0])*(p[3]-4*p[0])==0 for p in pts)
assert max(sum(z*z for z in p)for p in pts)<100
print('data rows',len(pts),'query columns',len(columns),'score rank',5)
print('evaluation rank',len(I),'pivot row indices',I)
print('inverse infinity norm',C)
print('simultaneous quadric residual >= 1/(%s kappa(T)^2)'%(10*C))
print('point-to-ball-cone error >= 1/(%s kappa(T)^2)'%(210*C))
