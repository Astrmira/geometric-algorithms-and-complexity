from itertools import product
from math import gcd
cnt=0;inside=0;outside=0;scores=0
for M,r in [(5,4),(7,4),(11,2),(13,2)]:
 n=r*M; D=4*M; a=2*n; V=list(product(range(1,n+1),repeat=2))
 lines=list(product(range(1,n//2+1),range(1,M+1),range(1,M//2+1)))
 queries=set(); shapes=set()
 for x,y in V:
  shapes.add((x,y))  # distinct noncircular axes slopes -y/n, positions intercept x
 assert len(shapes)==len(V)
 for x0,y0,h in lines:
  assert gcd(h,M)==1
  U4=4*n*h; V4=4*(M*x0-h*y0)
  assert 0<U4<=D*n//2
  assert (U4,V4) not in queries
  queries.add((U4,V4))
  m=0
  for x,y in V:
   residual=M*(x0-x)-h*(y0-y)
   truth=residual==0
   dx=U4-M*n;dy=V4-M*(4*x-y)
   dot=n*dx-y*dy;cross=n*dy+y*dx
   norm=n*n+y*y
   assert cross==4*n*residual
   rhs=D*D*a*a*norm
   for stretch in (1,3):
    B=4*M*stretch
    lhs=dot*dot+cross*cross*B*B*a*a
    assert (lhs<rhs)==truth
    assert lhs!=rhs
    scores+=1
   if truth:
    assert dot*dot*16<rhs
    inside+=1;m+=1
   else:
    assert cross*cross*(4*M)**2>4*D*D*norm
    outside+=1
   cnt+=1
  assert m==r
 assert len(queries)==len(lines)
 # at translation distance 20 n, queries and ellipse enclosing disks in different copies cannot meet
 # centers |cx|<=n, |cy|<=n; query |u|,|v|<=n, x-distance after translate >=18n>2n.
 assert 20*n-2*n>a
 print("M,r,n",M,r,n,"ellipses",len(V),"queries",len(lines),"incidences",len(lines)*r,"aspect",8*n*M)
print("point-line pairs",cnt,"inside",inside,"outside",outside,"strict ellipse scores",scores)
print("PASS actual dual congruence, injective query map, exact strict transposed traces, aspect stretch, separated copies")