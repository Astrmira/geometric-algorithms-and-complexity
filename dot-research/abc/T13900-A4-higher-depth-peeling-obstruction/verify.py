import json
from itertools import combinations
from fractions import Fraction
from pathlib import Path
P=[[-48,2304],[-47,2209],[-32,1024],[-30,900],[10,100],[22,484],[28,784],[42,1764],[45,2025]]
def cross(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def line(a,b):
 x,y=b[0]-a[0],b[1]-a[1]
 return (-y,x,x*a[1]-y*a[0])
def meet(A,B):
 a,b,c=A;u,v,w=B
 D=a*v-b*u
 assert D
 X=c*v-b*w;Y=a*w-c*u
 if D<0:X,Y,D=-X,-Y,-D
 return X,Y,D
def val(L,Q):
 a,b,c=L;X,Y,D=Q
 return a*X+b*Y-c*D
def cells(P):
 n=len(P)
 assert all(cross(P[i],P[j],P[k])>0 for i,j,k in combinations(range(n),3))
 caps=[(line(P[(j-1)%n],P[(j+L)%n]),L,j) for L in range(1,n-2) for j in range(n)]
 hull=[line(P[i],P[(i+1)%n]) for i in range(n)]
 lines=[q for q,_,_ in caps]+hull
 K=len(caps);masks={};verts=0;sectors=0
 for i,j,k,l in combinations(range(n),4):
  Q=meet(line(P[i],P[k]),line(P[j],P[l]));V=[val(L,Q) for L in lines];verts+=1
  if min(V[:n])<0 or min(V[K:])<0:continue
  zeros=[r for r,u in enumerate(V) if u==0]
  for t in zeros:
   # ray direction perpendicular to the line's normal, with a secondary normal to enter adjacent sectors.
   a,b,_=lines[t];dx,dy=b,-a
   for s in (-1,1):
    for side in (-1,1):
     MM=1+max(abs(lines[r][0]*a+lines[r][1]*b) for r in zeros)
     vx,vy=s*MM*dx+side*a,s*MM*dy+side*b
     drift=[aa*vx+bb*vy for aa,bb,_ in lines]
     signs=[d if v==0 else v for d,v in zip(drift,V)]
     if any(x==0 for x in signs) or min(signs[:n])<0 or min(signs[K:])<0:continue
     factor=1+max(abs(d) for d in drift)
     X,Y,D=Q;U=X*factor+vx,Y*factor+vy,D*factor
     S=[val(L,U) for L in lines]
     assert all(x!=0 for x in S) and all(x>0 for x in S[K:])
     assert [x<0 for x in S]==[x<0 for x in signs]
     mask=sum(1<<r for r,x in enumerate(S[:K]) if x<0)
     masks[mask]=U;sectors+=1
 return caps,hull,sorted(masks),verts,sectors


from math import gcd
n=len(P);M=n-4
points=set()
for i,j,k,l in combinations(range(n),4):
 q=meet(line(P[i],P[k]),line(P[j],P[l]))
 g=gcd(gcd(abs(q[0]),abs(q[1])),q[2])
 a=tuple(x//g for x in q);assert a not in points;points.add(a)
caps,hull,cols,verts,sectors=cells(P)
D=[(2*n+4,1),(2*n+6,1),(2*n+3,-1),(2*n+5,-1),(2*n+7,-1)]
F0=[(n+i,1) for i in (0,2,4,7)]
def evalf(w,k):return sum(c*((k>>i)&1) for i,c in w)
k3=[k for k in cols if not any(k>>(n+i)&1 for i in range(n))]
assert all(evalf(D,k)>=0 for k in k3)
assert all(evalf(D+F0,k)>=0 for k in cols)
for i in range(n):
 mask=0
 for j,(_,L,s) in enumerate(caps):
  if L==1:inside=False
  elif L>=n-3:inside=True
  else:inside=any((i+a-s)%n<L for a in (0,1))
  if inside:mask|=1<<j
 assert mask in cols
# the residual certificate has exact rational homogeneous coordinates.
Z=json.loads(Path(__file__).with_name("certificate.json").read_text())
assert Z["P"]==P
t=Fraction(Z["t"])
assert t==Fraction(1,4)
W=[(Q,Fraction(x)) for Q,x in Z["cert"]]
assert all(w>0 for Q,w in W) and sum(w for Q,w in W)+n*t==M
for Q,w in W:
 assert Q[2]>0 and all(val(L,Q)>0 for L in hull)
 assert all(val(L,Q)!=0 for L,_,_ in caps)
for L0,L,j in caps:
 count=0 if L==1 else (n if L>=n-3 else L+1)
 assert sum(w for Q,w in W if val(L0,Q)<0)+count*t==L-1
print(json.dumps({"generic_crossings":len(points),"cells_K2":len(cols),"cells_K3":len(k3),"sector_visits":sectors,"corner_cells":n,"residual_support":len(W),"residual_signs":len(W)*(len(caps)+len(hull)),"cap_equalities":len(caps),"sharp_t":str(t),"pointwise_K2_min":min(evalf(D+F0,k) for k in cols),"pointwise_K3_min":min(evalf(D,k) for k in k3)},sort_keys=True))
