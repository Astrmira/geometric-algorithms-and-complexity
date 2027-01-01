import json,math
from fractions import Fraction as F
from itertools import combinations
# Exact cyclic linear ranks: equality of q-arc lengths means Δ_{i+q}=Δ_i.
checks=0
for r in range(1,30):
 for m in range(2*r+3,2*r+20):
  # Connect cyclic indices whose weights equate from consecutive arc equations.
  jumps=[r+1] if m==2*r+3 else [r+1,r+2]
  reached={0}
  while True:
   Q=reached|{(i+j)%m for i in reached for j in jumps}|{(i-j)%m for i in reached for j in jumps}
   if Q==reached:break
   reached=Q
  assert len(reached)==m
  checks+=1
def det(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
O=(F(0),F(0))
def check(P,r,need_center):
 n=len(P);assert n in [2*r+1,2*r+2]
 assert all(x*x+y*y==1 for x,y in P)
 assert all(det(*T)>0 for T in combinations(P,3))
 if need_center:assert all(det(P[i],P[(i+r)%n],O)>0 for i in range(n))
 else:assert any(det(P[i],P[(i+r)%n],O)<=0 for i in range(n))
 if need_center:
  # Unit disk radius1/100 has all forbidden caps disjoint in these examples.
  eps=F(1,100)
  for i in range(n):
   for l in range(1,r+1):
    a,b=P[i],P[(i+l)%n];h=det(a,b,O)
    assert h>0 and h*h>eps*eps*((a[0]-b[0])**2+(a[1]-b[1])**2)
  if n==2*r+2:assert all(x==-P[(i+r+1)%n][0] and y==-P[(i+r+1)%n][1] for i,(x,y) in enumerate(P))
 return n
P6=[(F(1),F(0)),(F(3,5),F(4,5)),(F(-5,13),F(12,13))]
P6+= [(-x,-y) for x,y in P6]
P5=[(F(1),F(0)),(F(5,13),F(12,13)),(F(-3,5),F(4,5)),(F(-4,5),F(-3,5)),(F(5,13),F(-12,13))]
Q5=[((1-t*t)/(1+t*t),2*t/(1+t*t)) for t in [F(0),F(1,10),F(1,5),F(1,3),F(1,2)]]
print(json.dumps({'cyclic_period_checks':checks,'explicit_center_positive': [check(P6,2,True),check(P5,2,True)],'explicit_center_negative':check(Q5,2,False)},sort_keys=True))
