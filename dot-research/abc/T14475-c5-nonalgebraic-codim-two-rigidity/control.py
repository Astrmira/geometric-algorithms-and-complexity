#!/usr/bin/env python3
"""Exact physical conformal curvature ellipses and independent rank-three quadrics."""
from fractions import Fraction as F
from itertools import product
def norm(x):return sum(t*t for t in x)
def dot(x,y):return sum(t*u for t,u in zip(x,y))
def phys(u):
 a,b,c=u;D=a*a+b*b
 return [F(a*a-b*b,2*D),F(a*b,D),F(a*c,D),F(b*c,D)]
def invert(x,p):
 y=[u-v for u,v in zip(x,p)];D=norm(y);assert D>0
 return [u/D for u in y]
def q(w):return w[0]*w[5]-norm(w[1:5])
def Qp(w):
 # Inversion about +(1/2,0,0,0); normal s,r ellipse quadratic.
 u=w[5]-w[1]+w[0]/4
 v=w[1]-w[0]/2
 return v*v+v*u+w[4]*w[4]
def Qq(w):
 # Inversion about -(1/2,0,0,0); normal s,q ellipse quadratic.
 u=w[5]+w[1]+w[0]/4
 v=w[1]+w[0]/2
 return v*v-v*u+w[3]*w[3]
def rank(A):
 A=[list(map(F,row)) for row in A];r=0
 for j in range(len(A[0])):
  k=next((k for k in range(r,len(A)) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];v=A[r][j];A[r]=[x/v for x in A[r]]
  for k in range(r+1,len(A)):
   v=A[k][j];A[k]=[x-v*y for x,y in zip(A[k],A[r])]
  r+=1
  if r==len(A):break
 return r
def quadmat(fun):
 E=[[F(int(i==j)) for i in range(6)] for j in range(6)]
 return [[(fun([a+b for a,b in zip(x,y)])-fun(x)-fun(y))/2 for y in E] for x in E]
def F0(u):
 a,b,c=u;D=a*a+b*b
 return [F(D),F(a*a-b*b,2),F(a*b),F(a*c),F(b*c),F(D,4)+c*c]
def old_from_pinvert(v):
 # w'=(w5-w1+w0/4,w1-w0/2,w2,w3,w4,w0)
 return [v[5],v[1]+v[5]/2,*v[2:5],v[0]+v[1]+v[5]/4]
def main():
 count=0;p=[F(1,2),F(0),F(0),F(0)];qq=[-F(1,2),F(0),F(0),F(0)]
 for a,b,c in product(range(-3,4),repeat=3):
  if a==b==0:continue
  u=(a,b,c);w=F0(u);x=phys(u)
  assert q(w)==Qp(w)==Qq(w)==0;count+=3
  if b or c:
   xp=invert(x,p);N=(xp[0],xp[3])
   assert N==(F(-b*b,b*b+c*c),F(b*c,b*b+c*c))
   assert (N[0]+F(1,2))**2+N[1]**2==F(1,4);count+=2
  if a or c:
   xq=invert(x,qq);N=(xq[0],xq[2])
   assert N==(F(a*a,a*a+c*c),F(a*c,a*a+c*c))
   assert (N[0]-F(1,2))**2+N[1]**2==F(1,4);count+=2
 assert rank(quadmat(q))==6 and rank(quadmat(Qp))==rank(quadmat(Qq))==3
 for A,B in product(range(-4,5),repeat=2):
  if not B:continue
  rm=quadmat(lambda w:A*Qp(w)+B*q(w))
  assert rank(rm)>=4;count+=1
 # Selected exact point on the cylinder Pp and Lorentz Q but outside Pq.
 found=[]
 for n1,n2 in [(-1,0),(0,0),(F(-1,2),F(1,2)),(F(-1,2),F(-1,2))]:
  for t1,t2 in product(range(-2,3),repeat=2):
   vec=[F(n1),F(t1),F(t2),F(n2)]
   wp=[F(1),*vec,norm(vec)]
   w=old_from_pinvert(wp)
   assert q(w)==Qp(w)==0
   if Qq(w)!=0:found=[str(x) for x in w]+[str(Qq(w))]
   count+=2
 assert found
 print("PASS exact",count,"nonzero cylinder restriction witness",found)
if __name__=='__main__':main()
