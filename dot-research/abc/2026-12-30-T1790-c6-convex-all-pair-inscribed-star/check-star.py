#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,math,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def sub(a,b):return add(a,mul(-1,b))
def stereo(t):
 s=dot(t,t);return tuple(2*x/(1+s)for x in t)+((1-s)/(1+s),)
def perturb(U,V,d):
 s=d*d*dot(V,V);return mul(F(1,1)/(1+s),add(mul(1-s,U),mul(2*d,V)))
def det(A):
 a=[list(x)for x in A];n=len(a);d=1;s=1
 for i in range(n-1):
  k=next((k for k in range(i,n)if a[k][i]),None)
  if k is None:return 0
  if k!=i:a[k],a[i]=a[i],a[k];s=-s
  p=a[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    x=a[j][k]*p-a[j][i]*a[i][k];assert x%d==0;a[j][k]=x//d
  d=p
 return s*a[-1][-1]
def row(p):
 p=(F(1),)+tuple(p);d=math.lcm(*[x.denominator for x in p]);r=[int(x*d)for x in p];g=math.gcd(*r);return tuple(x//g for x in r)
U0=(F(0),F(0),F(0),F(1));V0=(F(1),F(0),F(0),F(0))
def make(b):
 C=[]
 for j in range(1,len(b)):
  for i in range(j):
   a,c=b[i],b[j];D=a*a+4*a*c+c*c;w=(F(2*(a+c),D),-F(1,D))
   u=F(a,c);s=-F(2+u,c*(3+2*u+u*u));h=F(1,c*c*(3+2*u+u*u))
   q=(-s,F(1));assert dot(q,w)==h>0
   z=mul(h/dot(q,q),q);U=stereo((F(0),)+z)
   n=(F(0),*w,F(1));V=(F(0),)+cross(U[1:],n[1:])
   assert dot(n,U)==dot(n,U0)==1 and dot(n,V)==dot(U,V)==0 and any(V)
   C.append(dict(i=i,j=j,U=U,V=V,n=n,w=w,q=q,h=h))
 for x in C:
  for y in C:
   if x is y:continue
   assert dot(x["q"],y["w"])<x["h"]
   assert dot(x["n"],y["U"])<1
 return C
def verify(b,C,e):
 lam=F(1,2**e);delta=lam*lam
 P=[stereo((lam*z,lam*lam*z**3,lam*lam*z**4))for z in b]
 for x in C:P.extend([perturb(x["U"],x["V"],delta),perturb(x["U"],x["V"],-delta)])
 assert len(set(P))==len(P) and all(dot(p,p)==1 for p in P)
 R=[row(p)for p in P];checks=0;faces=[]
 for q,x in enumerate(C):
  I=[x["i"],x["j"],len(b)+2*q,len(b)+2*q+1]
  B=[R[i]for i in I];n=tuple((-1)**j*det([[r[k]for k in range(5)if k!=j]for r in B])for j in range(5));assert any(n)
  S=[dot(n,r)for r in R];assert all(S[i]==0 for i in I)
  if any(S[i]==0 for i in range(len(R))if i not in I):return None
  if min(S)<0 and max(S)>0:return None
  checks+=len(R)-4;faces.append(I)
 return dict(n=len(P),k=len(b),targets=len(C),lambda_exponent=e,facets=len(faces),strict_support_checks=checks)
out=[];macro=0
for k in [3,4,5,6,7,8,9,10,12]:
 b=[4**i for i in range(k)];C=make(b);macro+=len(C)*(len(C)-1)
 for e in [48,80,128,192,256,384,512]:
  v=verify(b,C,e)
  if v is not None:out.append(v);break
 else:raise AssertionError(("no strict realization",k))
print(json.dumps(dict(banks=out,total_facets=sum(r["facets"]for r in out),total_strict_support=sum(r["strict_support_checks"]for r in out),macro_strict_checks=macro),indent=2,sort_keys=True))
