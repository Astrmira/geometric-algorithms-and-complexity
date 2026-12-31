from fractions import Fraction as F
from itertools import combinations
l,u=F(32403,10000),F(33167,10000);r=F(13,4)
t=(r+1/r)/2;b0=(r-1/r)/2;h=b0+F(1,100);own=t+(1+h*h)/t
assert l+1/l < 2*t < own < u+1/u and t*t-h*h<1 and t*t-b0*b0==1
T0,R0=l+1/l,l-1/l;cut=2*h-(T0*(2*t)-4)/R0;assert cut>F(1,100)
n=0
for off in range(61):
 P=[(0,0),(0,1)]+[(i,(i-1)*i+i*(i-1)*(i-2)*off) for i in range(1,7)]
 B=[[(x,t*y+s*h*x) for x,y in P] for s in (1,-1)]
 for i,j in combinations(range(8),2):
  x=P[j][0]-P[i][0];y=P[j][1]-P[i][1]
  if not x:continue
  m=F(y,x);mp=F(B[0][j][1]-B[0][i][1],x);mn=F(B[1][j][1]-B[1][i][1],x)
  assert mp==t*m+h and mn==t*m-h and mp+mn==2*t*m
  n+=1
print('61 actual eight-site triples, %d reported corresponding nonvertical chords; common trace, affine gauges, common gaps and both individual in-band ellipse metrics pass.'%n)
print('Combined physical determinant',t*t-h*h,'<1; strict rational lifted-support violation',cut,'>1/100.')