RAYS=[[[[-10,-1],0,5,1],[[-9,-1],1,0,2],[[-8,-1],2,1,3],[[-7,-1],3,2,4],[[-6,-1],4,3,5],[[5,1],5,6,6],[[-4,-1],6,4,7]],[[[0,-1],0,5,11],[[-1,1],5,6,12],[[6,-1],1,0,17],[[7,-1],2,1,18],[[8,-1],3,2,19],[[9,-1],4,3,20],[[10,-1],6,4,21]],[[[-3,-1],0,5,8],[[-2,-1],1,0,9],[[-1,-1],2,1,10],[[2,-1],3,2,13],[[3,-1],4,3,14],[[-4,1],5,6,15],[[5,-1],6,4,16]]]

from fractions import Fraction as F
import math,itertools,json
from functools import reduce
# Rational angular event coordinates in units pi, from feasible LP but checked directly.
TH=[F(x,67)for x in [2,4,6,8,10,12,17,19,21,23,25,30,32,41,43,55,57,59,61,63,65]]
assert all(a<b for a,b in zip([F(0)]+TH,TH+[F(1)]))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(v):
 D=math.lcm(*[x.denominator for x in v]);w=[int(x*D)for x in v];g=math.gcd(*w);return tuple(x//g for x in w)
def circ(t):
 x=math.tan(math.pi*float(t)/2);u=F(round(x*10**9),10**9)
 return ((1-u*u)/(1+u*u),2*u/(1+u*u))
polys=[];fans=[];angles=[];allarcs=[]
for R in RAYS:
 B=[]
 for (x,y),a,b,e in R:
  ang=(TH[e-1]+(F(1,2)if y>0 else -F(1,2)))%2
  B.append((ang,{a,b}))
 B.sort();beta=[x[0]for x in B];g=[(beta[(i+1)%7]-beta[i])%2 for i in range(7)]
 delta=[sum((-1)**j*g[(i+j)%7]for j in range(7))for i in range(7)]
 assert sum(delta)==2 and all(x>0 for x in delta)
 assert all(delta[i]+delta[(i+1)%7]==2*g[i] for i in range(7))
 th=[beta[0]-delta[0]/2]
 for i in range(6):th.append(th[-1]+delta[i])
 raw=[circ(t)for t in th];assert len(set(raw))==7 and all(dot(v,v)==1 for v in raw)
 label={}
 for i in range(7):
  s=B[(i-1)%7][1]&B[i][1];assert len(s)==1;label[i]=s.pop()
 poly={label[i]:raw[i]for i in range(7)};polys.append(poly);angles.append({label[i]:str(th[i])for i in range(7)});allarcs.append([str(x)for x in delta])
 edges=[]
 for i in range(7):
  a,b=raw[i],raw[(i+1)%7];v=norm((b[1]-a[1],a[0]-b[0]));edges.append(v)
  assert all(dot(v,a)>dot(v,p)for k,p in enumerate(raw)if k not in [i,(i+1)%7])
 fan={label[i]:[edges[(i-1)%7],edges[i]]for i in range(7)}
 assert all(det(*u)>0 for u in fan.values())
 fans.append(fan)
L=(F(-17,145),F(-144,145),F(5,12)*F(273,305),F(5,12)*F(-136,305))
records=[];chosen=[]
for i,j in itertools.product(range(7),repeat=2):
 z=(-i-j)%7;u=fans[0][i]+fans[1][j]+[tuple(-x for x in r)for r in fans[2][z]]
 w=[0]*6;used=0;positive=[]
 for I in itertools.combinations(range(6),3):
  a,b,c=[u[k]for k in I];co=[det(b,c),det(c,a),det(a,b)]
  if all(x>0 for x in co)or all(x<0 for x in co):
   ww=[0]*6
   for k,x in zip(I,co):w[k]+=abs(x);ww[k]=abs(x)
   vv=[tuple(sum(k*p[d]for k,p in zip(ww[2*s:2*s+2],fans[s][l]))for d in range(2))for s,l in enumerate((i,j,z))]
   val=dot(L,vv[0]+vv[1])
   if val>0:positive.append((val,ww))
   used+=1
 assert all(w) and positive,(i,j,z,'missing positive')
 v0=[tuple(sum(k*p[d]for k,p in zip(w[2*s:2*s+2],fans[s][l]))for d in range(2))for s,l in enumerate((i,j,z))]
 lm=dot(L,v0[0]+v0[1]);val,ww=max(positive,key=lambda p:p[0]);factor=max(0,math.floor(-lm/val)+1);w=[x+factor*y for x,y in zip(w,ww)]
 assert all(sum(k*p[d]for k,p in zip(w,u))==0 for d in range(2))
 v=[tuple(sum(k*p[d]for k,p in zip(w[2*s:2*s+2],fans[s][l]))for d in range(2))for s,l in enumerate((i,j,z))]
 assert tuple(x+y for x,y in zip(v[0],v[1]))==v[2] and dot(L,v[0]+v[1])>0
 chosen.append((i,j,z,v,w))
 for poly,n,l in zip(polys,v,(i,j,z)):
  assert all(dot(n,poly[l])>dot(n,p)for k,p in poly.items()if k!=l)
 records.append([i,j,z,[str(x)for x in w],used,[[str(x)for x in y]for y in v]])

# Physical R3 circles: ensure the signed last coordinate of every witness is negative.
# All geometry after choosing the rational frame is checked with Fractions.
import numpy as np
from scipy.spatial.transform import Rotation
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def solve(M,b):
 M=[list(row)+[v]for row,v in zip(M,b)];n=len(M)
 for i in range(n):
  k=next(k for k in range(i,n)if M[k][i]);M[i],M[k]=M[k],M[i];z=M[i][i];M[i]=[x/z for x in M[i]]
  for j in range(n):
   if j!=i:
    v=M[j][i];M[j]=[x-v*y for x,y in zip(M[j],M[i])]
 return tuple(row[-1]for row in M)
def rframe(f1,f2):
 f1=np.array(f1,dtype=float);f2=np.array(f2,dtype=float);f1/=np.linalg.norm(f1);f2-=f1*np.dot(f1,f2);f2/=np.linalg.norm(f2);f3=np.cross(f1,f2)
 R=np.column_stack([f1,f2,f3]);quat=Rotation.from_matrix(R).as_quat()
 scale=10**16
 x,y,z,w=map(int,np.round(quat*scale));D=x*x+y*y+z*z+w*w
 return [(F(w*w+x*x-y*y-z*z,D),F(2*(x*y+z*w),D),F(2*(x*z-y*w),D)),(F(2*(x*y-z*w),D),F(w*w-x*x+y*y-z*z,D),F(2*(y*z+x*w),D))]
def lift(p):return p+(dot(p,p),)
for denom in [100,1000,10000,100000,1000000]:
 t=F(1,denom);cos=(1-t*t)/(1+t*t);sin=2*t/(1+t*t)
 e=(F(1),F(0),F(0));f=(F(0),F(1),F(0));E=(F(0),cos,sin)
 a,b=F(-17,145),F(-144,145);c,d=F(273,305),F(-136,305)
 A=[mul(5,add(mul(a,e),mul(-b,f))),mul(5,add(mul(b,e),mul(a,f)))]
 B=[mul(12,add(mul(-c,e),mul(d,E))),mul(12,add(mul(-d,e),mul(-c,E)))]
 CA=(F(0),)*3;CB=e
 AA=[u+(2*dot(CA,u),)for u in A];BB=[u+(2*dot(CB,u),)for u in B]
 T=AA+BB
 S=[add(A[0],B[0]),add(A[1],B[1])]
 s4=[AA[i][3]+BB[i][3]for i in range(2)]
 G=[[dot(x,y)for y in S]for x in S];cc=solve(G,[x/2 for x in s4]);CC=add(mul(cc[0],S[0]),mul(cc[1],S[1]));assert all(2*dot(CC,S[i])==s4[i]for i in range(2))
 radius=F(round(math.sqrt(float(G[0][0]))*10**15),10**15)
 C=[mul(radius,u)for u in rframe(S[0],S[1])]
 assert dot(C[0],C[1])==0 and dot(C[0],C[0])==dot(C[1],C[1])
 phys=[]
 for p,V,o in zip(polys,[A,B,C],[CA,CB,CC]):
  phys.append({k:add(o,add(mul(x,V[0]),mul(y,V[1])))for k,(x,y)in p.items()})
 W=[];minratio=None;good=0;ordinary=0
 for i,j,z,v,w in chosen:
  n=solve(T,v[0]+v[1]);assert n[3]<0 and dot(L,v[0]+v[1])==-10*n[3]
  center=tuple(-x/(2*n[3])for x in n[:3])
  ok=True;best=[];other=[]
  for p,label in zip(phys,(i,j,z)):
   val=dot(n,lift(p[label]));lower=[dot(n,lift(o))for k,o in p.items()if k!=label]
   if not all(val>v for v in lower):ok=False
   best.append(val);other.extend(lower)
  if ok:good+=1
  if min(best)>max(other):ordinary+=1
  W.append([i,j,z,[str(x)for x in center]])
 print("CASE",denom,"winner",good,"ordinary-threshold-this-witness",ordinary,flush=True)
 if good==49:
  for p,V,o in zip(phys,[A,B,C],[CA,CB,CC]):assert all(dot(add(q,mul(-1,o)),add(q,mul(-1,o)))==dot(V[0],V[0])for q in p.values())
  print("FOUND",json.dumps({"denom":denom,"physical":[{k:[str(x)for x in v]for k,v in p.items()}for p in phys],"circle_centers":[[str(x)for x in o]for o in [CA,CB,CC]],"circle_radii_squared":[str(dot(V[0],V[0]))for V in [A,B,C]],"witness_centers":W,"winner_count":good,"ordinary-threshold-this-witness":ordinary},separators=(',',':')),flush=True)
  break
