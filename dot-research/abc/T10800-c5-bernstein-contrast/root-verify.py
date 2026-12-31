
from fractions import Fraction as F
from itertools import combinations as C, permutations
import json
DATA=json.loads(r'''{"t_num":[61578,394388,825031,1571119,3873319,-16239657,-2535573,-1212076,-636489,-258177],"t_den":1000000,"h_num":[0,0,0,-1449764,-2119790,-4236730,-5238786,-4239803,-3071124,-503402],"h_den":1000000,"A":[7,11,14,28,44,56,67,74,76,98,104,112,224,259,322,352,385,386,448,515,769,896],"B":[7,14,21,22,25,28,56,112,176,224,448,515,517,529,536,560,672,704,769,784,800,896],"source_pair":[9521,129367]}''')
t=[F(x,DATA['t_den'])for x in DATA['t_num']]
H=[F(x,DATA['h_den'])for x in DATA['h_num']]
U=[((1-z*z)/(1+z*z),2*z/(1+z*z))for z in t]
assert all(x*x+y*y==1 for x,y in U)
n=10;J3=list(C(range(n),3));J4=list(C(range(n),4));J5=list(C(range(n),5))
T2=list(C(range(n),2));X=T2+J3;FIVES=J5
def mask(T):return sum(1<<i for i in T)
F0=[set(DATA['A']),set(DATA['B'])]
assert len(F0[0])==len(F0[1])==22
def det(M):
 M=[list(map(F,row))for row in M];n=len(M);d=F(1)
 for i in range(n):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];d=-d
  a=M[i][i];d*=a
  for j in range(i+1,n):
   v=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=v*M[i][k]
 return d
def solve(M,v):
 d=det(M);assert d
 return [det([[v[i] if j==k else M[i][j]for j in range(3)]for i in range(3)])/d for k in range(3)]
def aff(a,p):return a[0]+a[1]*p[0]+a[2]*p[1]
def trim(p):
 p=list(p)
 while len(p)>1 and not p[-1]:p.pop()
 return tuple(p)
def add(a,b):return trim([(a[i]if i<len(a)else 0)+(b[i]if i<len(b)else 0)for i in range(max(len(a),len(b)))])
def mul(a,b):
 p=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):p[i+j]+=x*y
 return trim(p)
def neg(a):return tuple(-x for x in a)
def pdet(M):
 n=len(M);out=(F(0),)
 for p in permutations(range(n)):
  r=(F(1),)
  for i in range(n):r=mul(r,M[i][p[i]])
  if sum(p[i]>p[j]for i in range(n)for j in range(i+1,n))%2:r=neg(r)
  out=add(out,r)
 return out
def peval(p,x):
 y=F(0)
 for a in p[::-1]:y=y*x+a
 return y
XP=[(x,x*h/2)for(x,y),h in zip(U,H)]
YP=[(y,y*h/2)for(x,y),h in zip(U,H)]
HA=[(h,h*h/4)for h in H]
HB=[(-h-x*x,-h*h/4-h*x*x,-h*h*x*x/4)for(x,y),h in zip(U,H)]
polys=[]
for J in J3:
 p=pdet([[(F(1),),XP[i],YP[i]]for i in J]);assert p[0]>0;polys.append(p)
for Q in (HA,HB):
 for J in J4:polys.append(pdet([[(F(1),),XP[i],YP[i],Q[i]]for i in J]))

from math import comb
def bern_coeff(p):
 d=len(p)-1
 return [sum(p[k]*F(comb(i,k),comb(d,k))for k in range(i+1))for i in range(d+1)]
def positive(b,depth=0):
 if min(b)>0:return depth
 if b[0]<=0 or b[-1]<=0:return None
 if depth==14:return None
 L=[b[0]];R=[b[-1]];z=b
 while len(z)>1:
  z=[(x+y)/2 for x,y in zip(z,z[1:])];L.append(z[0]);R.append(z[-1])
 a=positive(L,depth+1)
 if a is None:return None
 c=positive(R[::-1],depth+1)
 return None if c is None else max(a,c)
need=polys[:len(J3)]
for bi,Fam in enumerate(F0):
 for j,J in enumerate(J4):
  q=mask(J);a=mask((J[0],J[2]));b=q^a
  s=1 if any(t&q==a for t in Fam)else -1 if any(t&q==b for t in Fam)else 0
  if s:
   p=polys[len(J3)+bi*len(J4)+j];assert p[0]*s>0
   need.append(tuple(s*x for x in p))
print('REQUIRED',len(need),flush=True)
best=None
for D in [F(1,10**k)*m for k in range(7,0,-1)for m in (1,2,5)]:
 ok=True;mx=0
 for p in need:
  b=bern_coeff([x*D**i for i,x in enumerate(p)]);v=positive(b)
  if v is None:ok=False;break
  mx=max(mx,v)
 print('BOUND',str(D),ok,mx,flush=True)
 if ok:best=(D,mx)
 else:break
print('MAX',best,flush=True)

assert best==(F(1,2000),0) and len(need)==398
assert all(any((f&u)==u for u in F0[0]|F0[1]) for f in map(mask,FIVES))
for fam in F0:
 for J in J4:
  q=mask(J); aa=mask((J[0],J[2]));bb=q^aa
  assert not(any(t&q==aa for t in fam) and any(t&q==bb for t in fam))
print('ROOT MATCH 398 strict polynomials, 252 five sets, 420 conflict checks')
