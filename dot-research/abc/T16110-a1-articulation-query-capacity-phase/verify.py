from itertools import combinations
from fractions import Fraction as F
from math import isqrt
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def ceilfrac(x):return -((-x.numerator)//x.denominator)
def cap(d,rho):
 assert 0<rho<=F(1,2)
 return d if rho==F(1,2)else min(d,ceilfrac(1/(1-2*rho))-1)
def star(d,rho):
 m=cap(d,rho);assert m>=1
 if m==1:
  q=(F(1),)+(F(0),)*(d-1);X=[q]
 else:
  # q=(1,...,1,0...), p=0; x_i=mu*1+delta*(e_i-1/m*1).
  # Strict separation iff delta^2>m^2*mu^2/(m+1).
  mu=F(m+1,2*m);lo=F(m*m,m+1)*mu*mu
  hi=F(m*m,m-1)*(rho-(1-mu)**2)
  assert lo<hi
  den=1
  while True:
   k=isqrt(lo.numerator*den*den//lo.denominator)+1
   delta=F(k,den)
   if lo<delta*delta<hi:break
   den*=2
  q=(F(1),)*m+(F(0),)*(d-m)
  X=[tuple(mu+delta*(int(i==j)-F(1,m))for j in range(m))+(F(0),)*(d-m)for i in range(m)]
 p=(F(0),)*d;P=[p]+X;n=len(P)
 assert all(d2(q,x)<rho*d2(q,p)for x in X)
 assert all(d2(x,y)>max(d2(p,x),d2(p,y))for x,y in combinations(X,2))
 assert all(dot(x,x)==dot(X[0],X[0])for x in X)
 G={(0,i)for i in range(1,n)}
 rows=0
 for s in range(n):
  for t in range(n):
   if s==t:continue
   assert any(tuple(sorted((s,u)))in G and d2(P[u],P[t])<d2(P[s],P[t])for u in range(n)if u!=s);rows+=1
 if m<d and rho<F(1,2):assert (m+1)*(1-2*rho)>=1
 return dict(d=d,rho=str(rho),capacity=m,rows=rows,radial=str(dot(X[0],X[0])),qnorm2=str(dot(q,q)),max_query2=str(max(d2(q,x)for x in X)))
controls=[]
for d in (1,2,3,4,8,16,32,64,100):
 for rho in (F(1,100),F(1,5),F(1,4),F(13,50),F(1,3),F(7,20),F(3,8),F(2,5),F(49,100),F(1,2)):
  controls.append(star(d,rho))
# Planar exact 3-cap physical witness and transitions, rational leaf rays:
# For rho>3/4 a symmetric ±60+epsilon code and center branch. Use rational unit vectors on unit circle.
def circle(t):return (F(1)-t*t)/(1+t*t),2*t/(1+t*t)
def plane(rho,m):
 q=(F(1),F(0));p=(F(0),F(0))
 if m==1:X=[q]
 else:
  # m=2 uses angles ±a, a>30; m=3 uses ±a, a>60.
  # Find rational circle parameter t near tan threshold with squared sine <rho.
  N=10000
  if m==2:tt=F(268,1000) # tan15≈.267949, so angle>30
  else:tt=F(578,1000) # tan30≈.57735, so angle>60
  c,s=circle(tt)
  dirs=[(c,s),(c,-s)]+([(F(1),F(0))]if m==3 else [])
  assert s*s<rho and all(dot(a,b)<F(1,2)for a,b in combinations(dirs,2))
  X=[(c*x,c*y)for x,y in dirs]
 assert all(d2(q,x)<rho for x in X)
 assert all(d2(x,y)>max(dot(x,x),dot(y,y))for x,y in combinations(X,2))
 return dict(rho=str(rho),m=m,points=[[str(x)for x in z]for z in X])
planes=[plane(F(1,4),1),plane(F(13,50),2),plane(F(3,4),2),plane(F(19,25),3),plane(F(1),3)]
print(json.dumps(dict(controls=controls,plane=planes,stats=dict(cases=len(controls),max_d=max(x['d']for x in controls),rows=sum(x['rows']for x in controls),branches=sum(x['capacity']for x in controls))),indent=2,sort_keys=True))
