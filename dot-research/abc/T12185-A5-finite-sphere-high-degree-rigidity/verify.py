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

def norm_caps(n,D,m,W):
 r=len(m);xi=[w[0] for w in W];t=[w[1] for w in W]
 A=[m[i]*xi[i] for i in range(r)];B=[2*n*D*m[i]*(1+t[i])/xi[i] for i in range(r)]
 C=[[2*n*m[i]*m[j]*(1-dot(W[i],W[j]))/xi[i] for j in range(r)]for i in range(r)]
 return A,B,C
def moment_cut(n,D,m,W,S):
 r=len(m);L=[i for i in range(r) if i not in S];dim=len(W[0])-1
 MS=sum(m[i] for i in S);ell=sum(m[i] for i in L);XL=sum(m[i]*W[i][0] for i in L);RL=ell-XL;RS=sum(m[i]*(1-W[i][0]) for i in S)
 alpha=sum(m[i]/W[i][0] for i in S)-MS
 V=[sum(m[i]/W[i][0]*W[i][j+1] for i in S) for j in range(dim)]
 W0=[sum(m[i]*W[i][j+1] for i in L) for j in range(dim)]
 X=[D-W0[0]]+[-z for z in W0[1:]]
 return XL+2*n*(MS*(D+RL)+alpha*(D+ell)+dot(V,X)),RS,ell,V,X,XL
stats=dict(stocks=0,cut_checks=0,single_lower=0,mediator_lower=0,rigidity_checks=0)
samples=[]
for n in [3,10,30,100,1000,10000,100000]:
 z=1-F(1,2*n);xi,t=circle(z);D=(1-t)/(2*n);M=1-D;W=[[xi,t,F(0)]];m=[M]
 A,B,C=norm_caps(n,D,m,W);eq(A,B);g=flow(A,B,C);eq(g,M*xi)
 K=n*n*(g-1+F(1,2*n));ge(F(2,n),abs(K-F(1,8)))
 cut,RS,ell,V,X,XL=moment_cut(n,D,m,W, [0]);eq(cut,g);eq(ell,0);eq(XL,0)
 ge(F(2,n),abs(n*n*RS-F(1,8)))
 ge(F(2,n),abs(n*n*dot(V,V)-F(1,4)));ge(F(2,n),abs(n*n*dot(X,X)-F(1,4)))
 ge(F(2,n),abs(2*n*n*dot(V,X)-F(1,2)))
 stats['single_lower']+=1;stats['rigidity_checks']+=4
 # Distinct subscale mediator with almost-zero ordinary low budget.
 Dlo=F(1,n**5);m0=(1-t)/(2*n)+F(1,n**4);mA=1-Dlo-m0
 gt(mA,0);zz1=Dlo**5;zz2=Dlo;norm=zz1*zz1+zz2*zz2
 wr=[2*zz1/(1+norm),(norm-1)/(1+norm),2*zz2/(1+norm)]
 W=[[xi,t,F(0)],wr];m=[mA,m0]
 A,B,C=norm_caps(n,Dlo,m,W);gt(C[0][1],A[0]);gt(B[1],sum(A));g=flow(A,B,C);eq(g,sum(A))
 K2=n*n*(g-1+F(1,2*n));ge(F(4,n),abs(K2-F(1,8)))
 cut,RS,ell,V,X,XL=moment_cut(n,Dlo,m,W,[0])
 ge(cut,g);ge(F(4,n),abs(n*n*RS-F(1,8)));ge(F(4,n),abs(n*n*dot(V,V)-F(1,4)))
 ge(F(4,n),abs(n*n*dot(X,X)-F(1,4)));ge(F(4,n),abs(2*n*n*dot(V,X)-F(1,2)))
 stats['mediator_lower']+=1;stats['rigidity_checks']+=4
 if n in [100,1000,10000,100000]:
  samples.append(dict(n=n,single_K=str(K),mediator_K=str(K2),single_high_R=str(n*n*M*(1-xi)),mediator_high_R=str(n*n*RS)))
rng=Random(615)
for n in [3,5,8,30,100,1000]:
 for r in [2,3,5,8]:
  W=[]
  for _ in range(r):
   z=[F(rng.randint(1,12),rng.randint(3,15))]+[F(rng.randint(-8,8),rng.randint(3,15)) for _ in range(2)]
   norm=dot(z,z);W.append([2*z[0]/(1+norm),(1-norm)/(1+norm)]+[2*v/(1+norm) for v in z[1:]])
  D=F(1,2*n)*F(rng.randint(1,10),10);p=[rng.randint(1,9) for _ in W];m=[(1-D)*F(v,sum(p)) for v in p]
  A,B,C=norm_caps(n,D,m,W);g=flow(A,B,C)
  for z in [F(1,4),F(1,2),F(3,4)]:
   S=[i for i,w in enumerate(W) if w[0]>=z];L=[i for i in range(r) if i not in S]
   cut,RS,ell,V,X,XL=moment_cut(n,D,m,W,S)
   eq(cut,sum(A[i] for i in L)+sum(B[i] for i in S)+sum(C[i][j] for i in S for j in L))
   ge(cut,g);MS=sum(m[i] for i in S);ge(2*MS*RS/z**2,dot(V,V));stats['cut_checks']+=1
  ge(1-g,(1-F(4,n-2))/(2*n+2))
  stats['stocks']+=1
print(json.dumps(dict(stats=stats,samples=samples,checks=checks),separators=(',',':')))
