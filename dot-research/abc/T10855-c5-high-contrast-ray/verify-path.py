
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


from pathlib import Path
RAW=json.loads(Path('nodes.json').read_text())
nodes=[(F(d),[tuple(map(F,p))for p in P])for d,P in RAW]
assert len(nodes)==13 and all(d1>d0 for(d0,P0),(d1,P1)in zip(nodes,nodes[1:]))
def interp(i,J,mode):
 def param(d):return d if mode==0 else d/(1+d)
 d0=param(nodes[i][0]);d1=param(nodes[i+1][0]);span=d1-d0
 z=[(param(nodes[j][0])-d0)/span for j in J];basis=[]
 for a,za in enumerate(z):
  p=(F(1),)
  for b,zb in enumerate(z):
   if b!=a:p=mul(p,(-zb/(za-zb),1/(za-zb)))
  basis.append(p)
 xx=[];yy=[]
 for l in range(10):
  for axis,out in ((0,xx),(1,yy)):
   p=(F(0),)
   for j,w in zip(J,basis):p=add(p,tuple(c*nodes[j][1][l][axis]for c in w))
   out.append(p)
 A=[];B=[]
 for x,y in zip(xx,yy):
  X=mul(x,x);Y=mul(y,y);A.append(add(X,Y))
  if mode==0:B.append(neg(add(mul((1+d0,span),X),Y)))
  else:B.append(neg(add(X,mul((1-d0,-span),Y))))
 T={};depth=0
 for Q in Q3:
  a,b,c=Q;p=sub(mul(sub(xx[b],xx[a]),sub(yy[c],yy[a])),mul(sub(xx[c],xx[a]),sub(yy[b],yy[a])))
  v=pos(bern(p))
  if v is None:return False,('convex',Q)
  depth=max(depth,v);T[Q]=p
 for bi,Q,s in requirements:
  h=(A,B)[bi];p=(F(0),)
  for k,j in enumerate(Q):
   q=mul(T[Q[:k]+Q[k+1:]],h[j]);p=add(p,q if k%2 else neg(q))
  if s<0:p=neg(p)
  v=pos(bern(p))
  if v is None:return False,('force',bi,Q,s)
  depth=max(depth,v)
 return True,depth


for i in range(len(nodes)-1):
 ok,depth=interp(i,(i,i+1),1);assert ok and depth==0
print('PATH_VERIFIED',len(nodes)-1,str(nodes[0][0]+1),str(nodes[-1][0]+1))
