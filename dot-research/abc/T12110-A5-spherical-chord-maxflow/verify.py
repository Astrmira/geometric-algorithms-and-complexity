from fractions import Fraction as F
from collections import deque
from random import Random
from itertools import product
import json
checks=0
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cuts(D,m,W):
 n=len(m);xi=[w[0] for w in W];tt=[w[1] for w in W]
 beta=[[1-dot(W[i],W[j]) for j in range(n)] for i in range(n)]
 A=[m[i]*xi[i]/2 for i in range(n)];B=[2*D*m[i]*(1+tt[i])/xi[i] for i in range(n)]
 C=[[2*m[i]*m[j]*beta[i][j]/xi[i] for j in range(n)] for i in range(n)]
 for i in range(n):
  eq(sum(z*z for z in W[i]),1);gt(xi[i],0);eq(beta[i][i],0)
  for j in range(n):ge(beta[i][j],0);eq(beta[i][j],sum((x-y)**2 for x,y in zip(W[i],W[j]))/2)
 vals=[]
 for mask in range(1<<n):
  S=[i for i in range(n) if mask>>i&1];O=[i for i in range(n) if not(mask>>i&1)]
  vals.append(sum(A[i] for i in O)+sum(B[i] for i in S)+sum(C[i][j] for i in S for j in O))
 return vals,A,B,C,beta
def flow(A,B,C):
 n=len(A);st=n;en=n+1;N=n+2;cap=[[F(0)]*N for _ in range(N)]
 for i in range(n):
  cap[st][i]=A[i];cap[i][en]=B[i]
  for j in range(n):cap[i][j]=C[i][j]
 res=[row[:] for row in cap];total=F(0)
 while True:
  prev=[-1]*N;prev[st]=st;Q=deque([st])
  while Q and prev[en]<0:
   i=Q.popleft()
   for j in range(N):
    if prev[j]<0 and res[i][j]>0:prev[j]=i;Q.append(j)
  if prev[en]<0:break
  v=en;p=[]
  while v!=st:p.append((prev[v],v));v=prev[v]
  d=min(res[i][j] for i,j in p);gt(d,0);total+=d
  for i,j in p:res[i][j]-=d;res[j][i]+=d
 for i in range(n):
  for j in range(n):ge(res[i][j],0)
 return total
def circle(z):
 return [2*z/(1+z*z),(1-z*z)/(1+z*z)]
D=F(1,100);m=[F(39,100),F(3,5)];W=[circle(F(1,40)),circle(F(5,8))]
vals,A,B,C,beta=cuts(D,m,W)
eq(vals,[F(199062,712445),F(301923,55625),F(59706,200125),F(207,625)])
eq(beta[0][1],F(73728,142489));eq(flow(A,B,C),vals[0])
x=A[1]-B[1];gt(x,0);ge(C[1][0],x);ge(B[0],A[0]+x)
gt(vals[0]**2,(1-D)**2*(2*D-4*D*D))
# Direct strict rational feasible spectral transport, no boundary degeneracy.
xi=[F(1,20),F(9,10)];t=[F(99,100),F(43,100)];beta=[[F(0),F(53,100)],[F(53,100),F(0)]]
K=[[1-beta[i][j]-xi[i]*xi[j]-t[i]*t[j] for j in range(2)]for i in range(2)]
eq(K,[[F(87,5000),F(-7,10000)],[F(-7,10000),F(51,10000)]])
gt(K[0][0]*K[1][1]-K[0][1]**2,0)
u=[F(9,1000),F(13,50)];x=F(121,500);g=[u[0]+x,u[1]-x]
for i in range(2):gt(m[i]*xi[i]/2,u[i]);gt(2*D*m[i]*(1+t[i])/xi[i],g[i]);gt(g[i],0)
gt(2*m[0]*m[1]*beta[1][0]/xi[1],x);eq(sum(g),F(269,1000));gt(sum(g)**2,(1-D)**2*(2*D-4*D*D))
# Random rational unit sphere stocks including hidden coordinates.
rng=Random(418)
stats=dict(sphere_stocks=0,brute_cuts=0,threshold_stocks=0,threshold_factorizations=0)
for n in range(2,10):
 for j in range(8):
  W=[]
  for _ in range(n):
   z=[F(rng.randint(1,12),rng.randint(4,15))]+[F(rng.randint(-10,10),rng.randint(4,15)) for _ in range(2)]
   norm=dot(z,z);W.append([2*z[0]/(1+norm),(1-norm)/(1+norm)]+[2*v/(1+norm) for v in z[1:]])
  D=F(rng.randint(1,49),100);p=[rng.randint(1,20) for _ in W];m=[(1-D)*F(z,sum(p)) for z in p]
  vals,A,B,C,beta=cuts(D,m,W);eq(flow(A,B,C),min(vals));ge(F(1,2),min(vals))
  # Schur exact Gram equals the hidden-coordinate dot product.
  for i in range(n):
   for j in range(n):
    eq(1-beta[i][j]-W[i][0]*W[j][0]-W[i][1]*W[j][1],dot(W[i][2:],W[j][2:]))
  stats['sphere_stocks']+=1;stats['brute_cuts']+=len(vals)
# Exact threshold factorization on rational z, with pure and hidden circle rotations.
for a in [F(1,4),F(1,2),F(2,3),F(3,4),F(4,5),F(9,10)]:
 D=a*a/(2*(1+a*a));al=(1-a*a)/2;threshold=(1-a*a)/(2*a);H=a/(1+a*a)
 for z in [F(j,100) for j in range(1,101)]+[a]:
  f=(1-al)*z/(1+z*z)+2*D*al/z
  eq(f-H,-(z-a)**2*(a*a+2*a*z-1)/(2*z*(1+a*a)*(1+z*z)))
  if z>=threshold:ge(H,f)
  stats['threshold_factorizations']+=1
 if threshold>=1:continue
 for n in [2,3,5,8]:
  W=[]
  for i in range(n):
   z=threshold+(1-threshold)*F(i+1,n+1);xi,t= circle(z)
   rot=F(rng.randint(-3,3),5);c0=(1-rot*rot)/(1+rot*rot);s0=2*rot/(1+rot*rot)
   W.append([xi,t*c0,t*s0])
  m=[(1-D)/n]*n;vals,A,B,C,beta=cuts(D,m,W);eq(flow(A,B,C),min(vals))
  ge((1-D)*H,(1-al)*sum(A)+al*sum(B));ge((1-D)*H,min(vals))
  stats['threshold_stocks']+=1;stats['brute_cuts']+=len(vals)
print(json.dumps(dict(stats=stats,fixed_D_flow=str(F(199062,712445)),strict_model_G=str(sum(g)),checks=checks),separators=(',',':')))
