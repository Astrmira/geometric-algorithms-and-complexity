from fractions import Fraction as F
import itertools
def rank(A):
 A=[list(map(F,r)) for r in A];k=0
 for j in range(len(A[0])):
  i=next((i for i in range(k,len(A)) if A[i][j]),None)
  if i is None:continue
  A[i],A[k]=A[k],A[i];c=A[k][j];A[k]=[x/c for x in A[k]]
  for i in range(k+1,len(A)):
   if A[i][j]:
    c=A[i][j];A[i]=[x-c*y for x,y in zip(A[i],A[k])]
  k+=1
  if k==len(A):break
 return k
for n in (6,7):
 a=[2**i for i in range(n)];lam=[]
 for i,x in enumerate(a):
  z=1
  for j,y in enumerate(a):
   if j!=i:z*=x-y
  lam.append(F(1,z))
 E=list(itertools.combinations(range(n),2));T=[a[i]+a[j] for i,j in E]
 assert len(set(T))==len(T)
 rows=[];stress=[]
 for (i,j),t in zip(E,T):
  r=[0]*(4*n)
  for k in range(4):r[4*i+k]=t**k;r[4*j+k]=-t**k
  rows.append(r);stress.append(lam[i]*lam[j]*(a[j]-a[i]))
 assert all(sum(c*r[i] for c,r in zip(stress,rows))==0 for i in range(4*n))
 print(n,len(E),rank(rows),T,flush=True)
