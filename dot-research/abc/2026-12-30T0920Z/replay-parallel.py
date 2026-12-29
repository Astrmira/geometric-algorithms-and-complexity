from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from functools import cmp_to_key
import json
C=Counter()
def difference_feasibility(w,h):
 E=[];O=14;D=16
 def edge(u,v,b):E.append((u,v,b*D-1))
 edge(0,O,0);edge(O,13,6)
 for i in range(13):edge(i+1,i,0)
 edge(O,h-1,3);edge(h,O,-3)
 for c in (0,1):
  q=[i for i,x in enumerate(w) if x==c]
  for i,j in zip(q,q[1:]):edge(i,j,1)
  edge(q[-1],q[0],-5)
 d=[0]*15
 for k in range(15):
  changed=False
  for i,j,b in E:
   if d[j]>d[i]+b:d[j]=d[i]+b;changed=True
  if not changed:
   assert all(d[j]-d[i]<=b for i,j,b in E)
   t=[F(x-d[O],D) for x in d[:-1]]
   assert 0<t[0]<t[-1]<6 and all(a<b for a,b in zip(t,t[1:])) and t[h-1]<3<t[h]
   for c in (0,1):
    tt=[x for x,z in zip(t,w) if z==c]
    assert all(0<b-a<1 for a,b in zip(tt,tt[1:])) and 0<tt[0]+6-tt[-1]<1
   return t
 return None
def crossings(w,h):
 return sum(w[i]==0 and w[j]==1 for i in range(h) for j in range(i+1,h))+sum(w[i]==1 and w[j]==0 for i in range(h,14) for j in range(i+1,14))
hist=Counter()
for a in combinations(range(14),7):
 w=[1]*14
 for i in a:w[i]=0
 for h in (6,7,8):
  shape=w[:h].count(0),w[:h].count(1)
  if min(shape)<3 or max(shape)>4:continue
  q=difference_feasibility(w,h);C['literal_angular_states']+=1
  if q is None:continue
  C['literal_feasible_ray_states']+=1;hist[crossings(w,h)]+=1
assert C['literal_angular_states']==5250 and C['literal_feasible_ray_states']==538 and max(hist)==16
# Analytic angular sharp witness: check actual site gaps and midpoint ray positions.
u=[F(x,19) for x in [-8,10,16,34,52,70,88]]
v=[F(x,19) for x in [5,23,41,47,65,83,101]]
rays=[]
for a,uu in enumerate((u,v)):
 for i,x in enumerate(uu):
  y=uu[(i+1)%7]+(6 if i==6 else 0)
  assert 0<y-x<1
  rays.append(((x+y)/2%6,a));C['exact_site_gap_witness_controls']+=1
rays.sort();w=[a for t,a in rays];h=sum(t<3 for t,a in rays)
assert crossings(w,h)==16 and h==8
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def turn(a,b):return a[0]*b[1]-a[1]*b[0]
def half(u):return int(u[1]<0 or (u[1]==0 and u[0]<0))
def cmp(a,b):
 h1,h2=half(a),half(b)
 if h1!=h2:return h1-h2
 d=turn(a,b);return -1 if d>0 else 1 if d<0 else 0
def choose(a,b):
 if a is not None and b is not None:return (a+b)/2 if a<b else None
 if a is not None:return a+1
 if b is not None:return b-1
 return F(0)
def strict1(ineq):
 lo=hi=None
 for a,b in ineq:
  if not a:
   if b>=0:return None
  elif a>0:lo=max(lo,b/a) if lo is not None else b/a
  else:hi=min(hi,b/a) if hi is not None else b/a
 return choose(lo,hi)
def strict2(ineq):
 L=[];U=[];X=[]
 for a,b,c in ineq:
  if b>0:L.append((-a/b,c/b))
  elif b<0:U.append((-a/b,c/b))
  else:X.append((a,c))
 for l,lc in L:
  for u,uc in U:X.append((u-l,lc-uc))
 x=strict1(X)
 if x is None:return None
 lo=max([a*x+b for a,b in L],default=None);hi=min([a*x+b for a,b in U],default=None)
 y=choose(lo,hi);assert y is not None
 assert all(a*x+b*y>c for a,b,c in ineq)
 return x,y
def pts(nums):
 z=[F(t,10**6) for t in nums]
 V=[((1-t*t)/(1+t*t),2*t/(1+t*t)) for t in z]
 o=sorted(V,key=cmp_to_key(cmp));i=o.index(V[0]);assert o[i:]+o[:i]==V
 for i,u in enumerate(V):
  v=V[(i+1)%7];assert dot(u,u)==1 and turn(u,v)>0 and dot(u,v)>F(1,2)
  C['literal_rational_circle_gap_controls']+=1
 return V
def physical(numsA,numsB,target):
 V=[pts(numsA),pts(numsB)]
 rays=[((u[0]+v[0],u[1]+v[1]),a) for a,U in enumerate(V) for u,v in zip(U,U[1:]+U[:1])]
 rays.sort(key=cmp_to_key(lambda A,B:cmp(A[0],B[0])))
 assert all(u[1]!=0 for u,a in rays) and all(cmp(a[0],b[0])!=0 for a,b in zip(rays,rays[1:]))
 h=sum(u[1]>0 for u,a in rays);w=[a for u,a in rays]
 I=crossings(w,h);assert 13+I==target
 P=[[(u[0]+a,u[1],F(2*a)) for u in U] for a,U in enumerate(V)]
 assert len(set(P[0]+P[1]))==14
 W=[]
 for i in range(7):
  for j in range(7):
   ineq=[]
   for g,a in ((0,i),(1,j)):
    for v in range(7):
     if a==v:continue
     dx,dy=sub(V[g][a],V[g][v]);ineq.append((dx,dy,g*dx))
   xy=strict2(ineq);C['literal_pair_feasibility_controls']+=1
   if xy is None:continue
   da=dot(sub(xy,P[0][i][:2]),sub(xy,P[0][i][:2]));db=dot(sub(xy,P[1][j][:2]),sub(xy,P[1][j][:2]))
   z=(4+db-da)/4;center=xy+(z,)
   def power(p):return dot(sub(p,center),sub(p,center))
   D=power(P[0][i]);assert D==power(P[1][j])
   other=min(power(p) for g in (0,1) for k,p in enumerate(P[g]) if (g,k) not in ((0,i),(1,j)))
   assert D<other;squared_radius=(D+other)/2
   for g in (0,1):
    for k,p in enumerate(P[g]):
     assert (power(p)<squared_radius)==((g,k) in ((0,i),(1,j)))
     assert power(p)!=squared_radius;C['literal_ball_power_signs']+=1
   W.append((i,j));C['strict_actual_ball_pairs']+=1
 assert len(W)==target
 print('physical',target,'crossings',I,'pair list',W,flush=True)
 return W
A=[-224105,282773,471911,1360549,7211477,-2670881,-870901]
B=[138668,734997,2119042,3536405,-4462189,-1148236,-374408]
W1=physical(A,B,29)
A2=[-169907,288095,893655,2414214,-17806650,-1809364,-709538]
B2=[-112673,349915,1000000,2857836,-8875245,-1591491,-628342]
W2=physical(A2,B2,26)
print(json.dumps({'stats':C,'hist':hist,'wellspread_pairs':W1,'nearregular_pairs':W2},separators=(',',':')),flush=True)
