"""Exact finite controls: affine rails impossible, curved four-space lift works."""
from fractions import Fraction as F
from itertools import product
from math import comb
D=100; M=4096
params=list(product((-1,0,1),repeat=2))
def r(i,t,s):return t+i*s
pts=[(i+1,D*(5+2*(i+1))+D*r(i,t,s)+h) for i in (-1,0,1) for t,s in params for h in (-1,0,1)]
pts=sorted(set(pts))
# Rows [1,t,s,t²,ts,s²], columns 9 parameter pairs.
rows=[[1,t,s,t*t,t*s,s*s] for t,s in params]
target=[tuple(int(i==j) for j in range(6)) for i in range(6)]
def f(i,j):return [int((t,s)==(i,j)) for t,s in params]
def combine(*terms):
 return [sum(F(a)*x for (a,_),x in zip(terms,xs)) for xs in zip(*(b for a,b in terms))]
dual=[f(0,0)]
for u,v in [(1,0),(0,1)]:
 dual.append(combine((F(1,2),f(u,v)),(-F(1,2),f(-u,-v))))
dual.append(combine((F(1,2),f(1,0)),(-1,f(0,0)),(F(1,2),f(-1,0))))
dual.append(combine(*[(F(t*s,4),f(t,s)) for t,s in params]))
dual.append(combine((F(1,2),f(0,1)),(-1,f(0,0)),(F(1,2),f(0,-1))))
assert [tuple(sum(a*b for a,b in zip(row,col)) for col in zip(*rows)) for row in dual]==target
e=F(1,D)
err=[0,e,e,2*e+e*e,(4*e+e*e)/2,6*e+2*e*e]
norm=max(sum(abs(x) for x in d) for d in dual)*sum(err)
assert norm<1
print('affine obstruction: inverse error bound',norm)
tally=0
for t,s in params:
 b=D*(s+2);c=D*(5+t-s)
 assert 0<=b<M//12 and 0<=c<M//2
 hits=[]
 for x,y in pts:
  assert 0<=y<M
  th=F(1,10**6)
  p=(y,th*x,th*x*x,th*x*y)
  o=(c,-b*c/th,-b*b/(2*th),b/th)
  rad=sum(z*z for z in o[1:])+F(1,4)
  power=sum((i-j)**2 for i,j in zip(p,o))-rad
  assert power==(y-b*x-c)**2-F(1,4)+th**2*(x*x+x**4+x*x*y*y)
  assert abs(power)>F(1,5) and (power<0)==(y==b*x+c)
  if power<0:hits.append((x,y))
  tally+=1
 assert len(hits)==3
 print('line',b,c,'hits',hits)
print('exact four-space signs',tally,'on',len(pts),'points')
# Mixed multiplicity local jet ranks. Differentiate (y-c-x*b)^m in (b,c).
for ms in product(range(2,8),repeat=3):
 for l in range(3):
  matrix=[[F((-1)**l*comb(m,l)*comb(l,j)*x**j) for j in range(l+1)] for x,m in zip((-1,0,1),ms)]
  for j in range(l+1):
   assert matrix[j][j]
   for i in range(j+1,3):
    a=matrix[i][j]/matrix[j][j]
    matrix[i]=[x-a*y for x,y in zip(matrix[i],matrix[j])]
print('216 mixed-multiplicity jet controls pass')
