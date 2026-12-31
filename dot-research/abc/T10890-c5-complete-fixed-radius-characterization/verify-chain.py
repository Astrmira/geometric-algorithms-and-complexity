
from fractions import Fraction as F
from itertools import combinations as C
from math import comb
import json
from pathlib import Path
DATA=json.loads(Path('input.json').read_text())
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


def check_polys(xx,yy,z0,z1,mode):
 # mode0 interpolates delta, mode1 interpolates tau=delta/(1+delta).
 A=[];B=[];span=z1-z0
 for x,y in zip(xx,yy):
  X=mul(x,x);Y=mul(y,y);A.append(add(X,Y))
  B.append(neg(add(mul((1+z0,span),X),Y))if mode==0 else neg(add(X,mul((1-z0,-span),Y))))
 T={};depth=0
 for Q in Q3:
  a,b,c=Q;p=sub(mul(sub(xx[b],xx[a]),sub(yy[c],yy[a])),mul(sub(xx[c],xx[a]),sub(yy[b],yy[a])))
  v=pos(bern(p));assert v is not None,('convex',Q)
  depth=max(depth,v);T[Q]=p
 for bi,Q,s in requirements:
  H=(A,B)[bi];p=(F(0),)
  for k,j in enumerate(Q):
   q=mul(T[Q[:k]+Q[k+1:]],H[j]);p=add(p,q if k%2 else neg(q))
  if s<0:p=neg(p)
  v=pos(bern(p));assert v is not None,('force',bi,Q,s)
  depth=max(depth,v)
 return depth
def param(d,mode):return d if mode==0 else d/(1+d)
def evalpoly(p,t):
 z=F(0)
 for x in p[::-1]:z=z*t+x
 return z
def lagrange(nodes,i,J,mode):
 z0=param(nodes[i][0],mode);z1=param(nodes[i+1][0],mode);span=z1-z0
 assert i in J and i+1 in J
 tt=[(param(nodes[j][0],mode)-z0)/span for j in J];basis=[]
 for a,za in enumerate(tt):
  p=(F(1),)
  for b,zb in enumerate(tt):
   if b!=a:p=mul(p,(-zb/(za-zb),1/(za-zb)))
  basis.append(p)
 xy=[[],[]]
 for l in range(10):
  for axis in range(2):
   p=(F(0),)
   for j,w in zip(J,basis):p=add(p,tuple(c*nodes[j][1][l][axis]for c in w))
   assert evalpoly(p,F(0))==nodes[i][1][l][axis] and evalpoly(p,F(1))==nodes[i+1][1][l][axis]
   xy[axis].append(p)
 return check_polys(*xy,z0,z1,mode)
def bezier(nodes,i,ctrl):
 z0=param(nodes[i][0],1);z1=param(nodes[i+1][0],1)
 C=[nodes[i][1]]+[[tuple(map(F,p))for p in L]for L in ctrl]+[nodes[i+1][1]];degree=len(C)-1
 basis=[tuple(F(comb(degree,j)*comb(degree-j,k-j)*(-1)**(k-j))if k>=j else F(0)for k in range(degree+1))for j in range(degree+1)]
 xy=[[],[]]
 for l in range(10):
  for axis in range(2):
   p=(F(0),)
   for c,w in zip(C,basis):p=add(p,tuple(v*c[l][axis]for v in w))
   assert evalpoly(p,F(0))==nodes[i][1][l][axis] and evalpoly(p,F(1))==nodes[i+1][1][l][axis]
   xy[axis].append(p)
 return check_polys(*xy,z0,z1,1)
def read(n):return json.loads(Path(n).read_text())
def nodes(raw):return [(F(d),[tuple(map(F,p))for p in P])for d,P in raw]
E=nodes(read('early-nodes.json'));ES=read('early-segments.json')
assert len(E)==38 and len(ES)==37
# Starting endpoint exactly matches the already proved near-circle polynomial.
tt=[F(x,DATA['t_den'])for x in DATA['t_num']];aa=[F(x,DATA['h_den'])for x in DATA['h_num']]
U=[((1-t*t)/(1+t*t),2*t/(1+t*t))for t in tt];d0=F(1,2000)
assert E[0]==(d0,[((1+d0*a/2)*x,(1+d0*a/2)*y)for(x,y),a in zip(U,aa)])
assert all(b[0]>a[0]for a,b in zip(E,E[1:]))
DEP=[]
for i,S in enumerate(ES):
 if S['kind']=='lagrange':depth=lagrange(E,i,S['indices'],S['mode'])
 else:
  assert S['i']==i and S['degree']==len(S['controls'])+1
  depth=bezier(E,i,S['controls'])
 DEP.append(depth)
 print('EARLY',i+1,depth,flush=True)
# Adaptive nodes stored in tau directly; convert to delta for the same verifier.
AN=read('adaptive-nodes-after-start.json')
AD=[E[-1]]
for z,P,depth in AN:
 z=F(z);assert 0<z<1
 AD.append((z/(1-z),[tuple(map(F,p))for p in P]))
assert len(AD)==9 and AD[-1][0]==1 and all(b[0]>a[0]for a,b in zip(AD,AD[1:]))
for i in range(8):
 depth=lagrange(AD,i,(i,i+1),1);DEP.append(depth);print('ADAPTIVE',i+1,depth,flush=True)
L=nodes(read('late-nodes.json'));LB=read('late-bridges.json');assert len(L)==16 and L[1][0]==AD[-1][0]
assert all(b[0]>a[0]for a,b in zip(L,L[1:]))
for S in sorted(LB,key=lambda x:x['i']):
 i=S['i'];assert S['degree']==len(S['controls'])+1
 depth=bezier(L,i,S['controls']);DEP.append(depth);print('LATE_BRIDGE',i,depth,flush=True)
assert sorted(S['i']for S in LB)==[1,2]
for i in range(3,len(L)-1):
 depth=lagrange(L,i,(i,i+1),1);DEP.append(depth);print('HIGH',i,depth,flush=True)
assert len(DEP)==59
tail=F(read('tail-join.json')['tail_r_open']);assert L[-1][0]+1>tail
union=set(DATA['A'])|set(DATA['B']);assert len(union)==34 and all(any(t&mask(J)==t for t in union)for J in C(range(10),5))
print('PATH_ALL_VERIFIED',len(DEP),max(DEP),str(E[0][0]+1),str(L[-1][0]+1),str(tail),flush=True)
