#!/usr/bin/env python3
# Integer determinant using independent fraction elimination.
from fractions import Fraction as Q
def det(A):
 A=[list(map(Q,row)) for row in A]; d=Q(1); n=len(A)
 for i in range(n):
  k=next((k for k in range(i,n) if A[k][i]),None)
  if k is None:return Q(0)
  if k!=i:A[i],A[k]=A[k],A[i];d=-d
  p=A[i][i];d*=p
  for k in range(i+1,n):
   s=A[k][i]/p
   for j in range(i,n):A[k][j]-=s*A[i][j]
 return d
def col(t,u):
 p=(t,u,t*t,u*u)
 return [(1,*p,sum(x*x for x in p)),(0,1,0,2*t,0,2*t+4*t**3),(0,0,1,0,2*u,2*u+4*u**3)]
A=list(zip(*(col(-1,-1)+col(0,0))))
assert det(A)==8
print("PASS exact analytic full-span determinant",det(A))
