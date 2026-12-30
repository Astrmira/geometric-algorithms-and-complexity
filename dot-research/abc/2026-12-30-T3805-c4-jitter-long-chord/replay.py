from fractions import Fraction as Q
from itertools import combinations
import math,random
def unit(t):return (Q(1)-t*t,2*t,Q(1)+t*t)
# exact homogeneous rational points from rationalized tangent parameter and quarter turns
def circle_h(angle,den=100003):
 angle=angle%(2*math.pi);j=int(angle/(math.pi/2));local=angle-j*math.pi/2
 t=Q(round(den*math.tan(local/2)),den)
 X,Y,Z=unit(t)
 for _ in range(j):X,Y=-Y,X
 from math import lcm
 L=lcm(X.denominator,Y.denominator,Z.denominator)
 return (int(X*L),int(Y*L),int(Z*L))
def cross(u,v):
 return (u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])
def normline(L):
 a,b,c=L
 from math import gcd
 g=gcd(gcd(abs(a),abs(b)),abs(c));assert g>0
 return (a//g,b//g,c//g)
rng=random.Random(20261230)
total_vertices=0;total_tests=0
for n in (12,16,20):
 theta=[2*math.pi*i/n+rng.uniform(-math.pi/(4*n),math.pi/(4*n)) for i in range(n)]
 P=[circle_h(t) for t in theta]
 assert all(x*x+y*y==z*z for x,y,z in P)
 D=math.ceil(n*math.log(2*n)**3);b=Q(1,D)
 edges=list(combinations(range(n),2));line=[]
 for i,j in edges:
  a0,b0,c0=normline(cross(P[i],P[j]));h=abs(a0)+abs(b0)
  line.append((D*a0,D*b0,D*c0,h,i,j))
 boundary=[(a,b,c+s*h) for a,b,c,h,i,j in line for s in (-1,1)]
 boundary += [(1,0,-3),(1,0,3),(0,1,-3),(0,1,3)]
 # Every strip cell closure in the box has a vertex of this arrangement.
 # Residual count (hit edges minus max one-label degree) is monotone under supersets.
 maxres=0;maxcover=0;where=None;verts=0
 for U,V in combinations(boundary,2):
  X,Y,Z=cross(U,V)
  if Z==0:continue
  if Z<0:X,Y,Z=-X,-Y,-Z
  if abs(X)>3*Z or abs(Y)>3*Z:continue
  verts+=1
  deg=[0]*n;m=0
  for a,b0,c,h,i,j in line:
   if abs(a*X+b0*Y+c*Z)<=h*Z:
    deg[i]+=1;deg[j]+=1;m+=1
  res=m-max(deg)
  if res>maxres:maxres=res;where=(X,Y,Z)
  maxcover=max(maxcover,m);total_tests+=len(line)
 total_vertices+=verts
 # actual congruent ellipses a=2,b=1/D lie in their rational inflated strips and contain both endpoints strictly.
 # No requirement that these are EXACT pair traces.
 for i,j in edges:
  p=tuple(Q(z,P[i][2]) for z in P[i][:2]);q=tuple(Q(z,P[j][2]) for z in P[j][:2])
  dist2=sum((x-y)**2 for x,y in zip(p,q));assert dist2>0 and dist2/16<1
 # Any point's hit edge set can have <=maxres nonincident labels after choosing its max-degree vertex.
 # Compute the resulting rigorous lower on number of weak points.
 minm=next(m for m in range(n+1) if m*maxres>=(n-m)*(n-m-1)//2)
 print("n",n,"kappa",2*D,"rational strip vertices",verts,"max cover",maxcover,"max nonincident",maxres,"weak lower",minm)
 assert maxres>0 and maxres<n
print("total exact arrangement vertices",total_vertices,"integer strip tests",total_tests)
print("PASS finite actual rational jitter stocks, full strip-arrangement residual certificates")
