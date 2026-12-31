
from fractions import Fraction as F
from itertools import combinations as C
from math import comb
import json
DATA=json.loads(r'''{"t_num":[61578,394388,825031,1571119,3873319,-16239657,-2535573,-1212076,-636489,-258177],"t_den":1000000,"h_num":[0,0,0,-1449764,-2119790,-4236730,-5238786,-4239803,-3071124,-503402],"h_den":1000000,"A":[7,11,14,28,44,56,67,74,76,98,104,112,224,259,322,352,385,386,448,515,769,896],"B":[7,14,21,22,25,28,56,112,176,224,448,515,517,529,536,560,672,704,769,784,800,896],"source_pair":[9521,129367]}''')
def mask(J):return sum(1<<i for i in J)
Q4=list(C(range(10),4));Q3=list(C(range(10),3))
requirements=[]
for bi,Fam in enumerate((DATA['A'],DATA['B'])):
 for J in Q4:
  m=mask(J);p=mask((J[0],J[2]));q=m^p
  s=1 if any(t&m==p for t in Fam)else -1 if any(t&m==q for t in Fam)else 0
  if s:requirements.append((bi,J,s))
assert len(requirements)==278
def trim(p):
 p=list(p)
 while len(p)>1 and not p[-1]:p.pop()
 return tuple(p)
def add(a,b):return trim([(a[i]if i<len(a)else 0)+(b[i]if i<len(b)else 0)for i in range(max(len(a),len(b)))])
def neg(a):return tuple(-x for x in a)
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 p=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):p[i+j]+=x*y
 return trim(p)
def bern(p):
 d=len(p)-1
 return [sum(p[k]*F(comb(i,k),comb(d,k))for k in range(i+1))for i in range(d+1)]
def pos(b,depth=0):
 if min(b)>0:return depth
 if b[0]<=0 or b[-1]<=0 or depth>=10:return None
 L=[b[0]];R=[b[-1]];z=b
 while len(z)>1:
  z=[(x+y)/2 for x,y in zip(z,z[1:])];L.append(z[0]);R.append(z[-1])
 a=pos(L,depth+1)
 if a is None:return None
 c=pos(R[::-1],depth+1)
 return None if c is None else max(a,c)
def seg(d0,P0,d1,P1):
 xx=[(x0,x1-x0)for (x0,y0),(x1,y1)in zip(P0,P1)];yy=[(y0,y1-y0)for (x0,y0),(x1,y1)in zip(P0,P1)]
 R=(1+d0,d1-d0);A=[];B=[]
 for x,y in zip(xx,yy):
  xx2=mul(x,x);yy2=mul(y,y);A.append(add(xx2,yy2));B.append(neg(add(mul(R,xx2),yy2)))
 T={};depth=0
 for J in Q3:
  i,j,k=J;p=sub(mul(sub(xx[j],xx[i]),sub(yy[k],yy[i])),mul(sub(xx[k],xx[i]),sub(yy[j],yy[i])))
  v=pos(bern(p))
  if v is None:return False,('convex',J)
  depth=max(depth,v);T[J]=p
 for bi,J,s in requirements:
  h=(A,B)[bi];p=(F(0),)
  for k,i in enumerate(J):
   q=mul(T[J[:k]+J[k+1:]],h[i])
   if not k%2:q=neg(q)
   p=add(p,q)
  if s<0:p=neg(p)
  v=pos(bern(p))
  if v is None:return False,('force',bi,J,s)
  depth=max(depth,v)
 return True,depth

from pathlib import Path
MD=json.loads(Path('nodes.json').read_text())
nodes=[(F(d),[tuple(map(F,p))for p in P])for d,P in MD]
assert len(nodes)==16 and nodes[0][0]==F(1,2000)
assert all(d1>d0 for(d0,P0),(d1,P1)in zip(nodes,nodes[1:]))
# Verify the starting node equals the earlier exact circular family at its proved endpoint.
tt=[F(x,DATA['t_den'])for x in DATA['t_num']];aa=[F(x,DATA['h_den'])for x in DATA['h_num']]
U=[((1-t*t)/(1+t*t),2*t/(1+t*t))for t in tt]
d0=nodes[0][0];assert nodes[0][1]==[((1+d0*a/2)*x,(1+d0*a/2)*y)for(x,y),a in zip(U,aa)]
depth=[]
for(d0,P0),(d1,P1)in zip(nodes,nodes[1:]):
 ok,dep=seg(d0,P0,d1,P1);assert ok,(d0,d1,dep);depth.append(dep)
print('PATH_VERIFIED',len(depth),str(nodes[-1][0]),depth)
