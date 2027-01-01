from fractions import Fraction as F
from itertools import combinations
import json,sys
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def cross(a,b,c):return det(sub(b,a),sub(c,a))
def gp(P):return len(set(P))==len(P)and all(cross(a,b,c)!=0 for a,b,c in combinations(P,3))
def hull(P):
 PP=sorted(P);ans=[]
 for S in [PP,PP[::-1]]:
  H=[]
  for p in S:
   while len(H)>=2 and cross(H[-2],H[-1],p)<=0:H.pop()
   H.append(p)
  ans.extend(H[:-1])
 return ans
def normalize(P):
 a,b,c=max(combinations(P,3),key=lambda z:abs(cross(*z)));u=sub(b,a);v=sub(c,a);D=det(u,v)
 return [(det(sub(x,a),v)/D,det(u,sub(x,a))/D)for x in P]
def val(c,p):return c[0]+c[1]*p[0]+c[2]*p[1]
def clean(P):
 R=[]
 for x in P:
  if not R or R[-1]!=x:R.append(x)
 if len(R)>1 and R[0]==R[-1]:R.pop()
 return R
def clip(P,c):
 if len(P)==1:return P if val(c,P[0])>=0 else []
 R=[]
 for a,b in zip(P,P[1:]+P[:1]):
  v,w=val(c,a),val(c,b)
  if v>=0:R.append(a)
  if v*w<0:
   t=v/(v-w);R.append(tuple(x+t*(y-x)for x,y in zip(a,b)))
 return clean(R)
def minnorm(P):
 if not P:return None
 if len(P)>=3 and all(cross(a,b,(F(0),F(0)))>=0 for a,b in zip(P,P[1:]+P[:1])):return F(0)
 Z=[dot(x,x)for x in P]
 for a,b in zip(P,P[1:]+P[:1]):
  u=sub(b,a);z=dot(u,u)
  if z:
   t=max(F(0),min(F(1),-dot(a,u)/z));p=tuple(x+t*y for x,y in zip(a,u));Z.append(dot(p,p))
 return min(Z)
def allguards(P):
 A=[]
 for i,j in combinations(range(len(P)),2):
  p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
  for k,x in enumerate(P):
   if k in(i,j):continue
   X=sub(x,m);y=det(u,X);assert y
   c=((dot(X,X)-dot(u,u))/2,(X[0]**2-X[1]**2-u[0]**2+u[1]**2)/2,X[0]*X[1]-u[0]*u[1])
   (L if y>0 else U).append((y,c))
  for a,v in L:
   for b,w in U:
    s=-b/(a-b);t=a/(a-b);A.append(tuple(s*x+t*y for x,y in zip(v,w)))
 return A
def feasible_poly(A,r):
 P=[(F(-1),F(-1)),(F(1),F(-1)),(F(1),F(1)),(F(-1),F(1))]
 for c,x,y in A:
  P=clip(P,(c+r*(abs(x)+abs(y)),x,y))
  if not P:return []
 return P
def check(data):
 P=[tuple(map(F,p))for p in data['points']];n=len(P);assert gp(P)and n>=7
 # no convex subset of size n-1
 assert all(len(hull(P[:i]+P[i+1:]))<n-1 for i in range(n))
 P=normalize(P);delta=min(abs(cross(a,b,c))for a,b,c in combinations(P,3));assert delta>0 and max(abs(y)for p in P for y in p)<=1
 A=allguards(P);r=F(1,4)
 while True:
  B=feasible_poly(A,r);D=minnorm(B)
  if D is None or D>1:break
  r/=2
  assert r>F(1,2**40)
 # Every expanded halfplane necessary for a near bank. Check all polygon vertices satisfy all rows.
 assert all(val((c+r*(abs(x)+abs(y)),x,y),p)>=0 for c,x,y in A for p in B)
 return {'name':data['name'],'n':n,'delta':str(delta),'guard_rows':len(A),'disk_radius':str(r),'relative_loewner_epsilon':str(r/4),'polygon_vertices':len(B),'min_norm_squared':None if D is None else str(D)}

import random
rng=random.Random(20270101)
B=[]
for n in [7,8,9,12,15]:
 for it in range(3):
  while True:
   P=[(F(-100),F(-80)),(F(100),F(-80)),(F(0),F(100))]
   P.extend((F(rng.randrange(-20,21)),F(rng.randrange(-20,21)))for _ in range(n-3))
   if gp(P):break
  B.append({'name':'affine-gap-'+str(n)+'-'+str(it),'points':[[str(x)for x in p]for p in P]})
for d in B:
 r=check(d);print('CHECK',json.dumps(r,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)

C=[(F(1),F(0)),(F(3,5),F(4,5)),(F(-3,5),F(4,5)),(F(-1),F(0)),(F(-3,5),F(-4,5)),(F(3,5),F(-4,5))]
for k in [10,100,1000,10000,1000000]:
 e=F(1,k);P=C+[(F(4,5)*(1-e),F(2,5)*(1-e)+e*e/F(13)),(-F(4,5)*(1-e),-F(2,5)*(1-e)+e*e/F(17))]
 if not gp(P) or any(len(hull(P[:i]+P[i+1:]))==len(P)-1 for i in range(len(P))):print('SKIP',k,flush=True);continue
 d={'name':'near-collinear-hull-'+str(k),'points':[[str(x)for x in p]for p in P]}
 r=check(d);print('CHECK',json.dumps(r,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)
