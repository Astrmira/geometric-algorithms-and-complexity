from fractions import Fraction as F
from itertools import product
def rank(A):
 a=[list(map(F,x)) for x in A];r=0
 for j in range(len(a[0])):
  i=next((i for i in range(r,len(a)) if a[i][j]),None)
  if i is None:continue
  a[r],a[i]=a[i],a[r];b=a[r][j];a[r]=[v/b for v in a[r]]
  for i in range(r+1,len(a)):
   b=a[i][j]
   if b:a[i]=[u-b*v for u,v in zip(a[i],a[r])]
  r+=1
  if r==len(a):break
 return r
def scores(S):
 return [[(y-c-a*x-b*z)**2-(2*x+3*z+1) for (x,z),y in product(S,[0,1,2])] for c,a,b in product([0,1,2],repeat=3)]
def products(S):return [[1,x,z,x*x,x*z,z*z] for x,z in S]
cases=[('conic',[(i,i*i) for i in range(1,8)],5,9),('nonconic',[(i,i**3) for i in range(1,8)],6,10),('line-point',[(i,0) for i in range(6)]+[(0,1)],4,8),('four',list(product([0,1],repeat=2)),4,8),('three',[(0,0),(1,0),(0,1)],3,7)]
for name,S,r,q in cases:
 assert rank(products(S))==r and rank(scores(S))==q
 print(name,r,q)
assert rank(scores(cases[2][1][:-1]))==6
assert all(rank(scores([p]))==3 for _,S,_,_ in cases for p in S)
