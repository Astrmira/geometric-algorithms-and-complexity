from fractions import Fraction as F
from itertools import combinations as C
P=[(-100,0),(100,0),(0,-100),(0,100),(100,10),(11,101),(-12,103),(9,92),(-12,-94),(11,-95)]
P=[(F(x,100),F(y,100))for x,y in P]
def det(A):
 A=[list(map(F,row))for row in A];d=F(1)
 for i in range(len(A)):
  p=next((j for j in range(i,len(A))if A[j][i]),None)
  if p is None:return F(0)
  if p!=i:A[i],A[p]=A[p],A[i];d=-d
  a=A[i][i];d*=a
  for j in range(i+1,len(A)):
   f=A[j][i]/a
   for k in range(i+1,len(A)):A[j][k]-=f*A[i][k]
 return d
T={0,1,4};mins=[]
for x,y in P:
 z1=x*x+2*y*y-F(3,2);z2=-2*x*x-y*y+F(3,2);mins.append(min(abs(z1),abs(z2)))
 assert (z1<0)==(z2<0)==(len(mins)-1 in T) and z1 and z2
assert all(det([(1,*p)for p in J])for J in C(P,3))
for a,b in [(1,2),(-2,-1)]:
 assert all(det([(1,x,y,a*x*x+b*y*y)for x,y in J])for J in C(P,4))
s=(1,2);K=(F(11,3),F(4,3));h=F(1,1000);Qp=tuple(F(s[i]**2)*(1-K[i])for i in range(2));Qm=tuple(F(s[i]**2)*(1+K[i])for i in range(2));assert Qp==(F(-8,3),F(-4,3)) and Qm==(F(14,3),F(28,3))
stock=[(h*x,2*h*y,(K[0]*(h*x)**2+K[1]*(2*h*y)**2)/2)for x,y in P]
for sigma,g in [(1,F(2)),(-1,F(-7))]:
 center=(F(0),F(0),sigma*(1+h*h*g/2));pow=[sum((p[i]-center[i])**2 for i in range(3))-1 for p in stock];assert all((a<0)==(i in T)and a for i,a in enumerate(pow));print('ACTUAL_R1',sigma,'minscaled',str(min(map(abs,pow))/h**2))
assert all(det([(1,*p)for p in J])for J in C(stock,4));assert all(det([(1,*p,sum(a*a for a in p))for p in J])for J in C(stock,5))
print('SHARED_CROSSING_LOWER_UPPER_OBSTRUCTION_PASS','planar_margin',min(mins),'GP',120,420,210,252)
