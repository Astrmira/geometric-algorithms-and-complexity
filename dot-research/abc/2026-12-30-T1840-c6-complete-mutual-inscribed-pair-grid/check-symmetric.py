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

def sqrtq(x,e=240):
 assert x>0
 d=1<<e;return F(math.isqrt(x.numerator*d*d//x.denominator),d)
def section(U,v):
 assert dot(U,v)==0
 s=dot(v,v);return mul(F(1,1)/(1+s),add(mul(1-s,U),mul(2,v)))
def simple_times(b):
 out=[]
 for j in range(1,len(b)):
  for i in range(j):
   a,c=b[i],b[j];t=2/(2*a+c+sqrtq(F(a*(a+2*c))))
   h=[F(z*z)*(1-t*z/2)**2 for z in b];sl=(h[j]-h[i])/(c-a)
   assert all(v>h[i]+sl*(z-a)for k,(z,v)in enumerate(zip(b,h))if k not in (i,j))
   out.append((i,j,t))
 assert len({t for i,j,t in out})==len(out)
 return out

def setup(k,e):
 b=[4**i for i in range(k)];T=simple_times(b);eps=F(1,2**e);m=len(T)
 X=[sqrtq((F(z*z)+eps*eps*z**4/4)/2)for z in b]
 B=[(eps*z**3/2,(F(z*z)-eps*eps*z**4/4)/2)for z in b]
 M=[]
 for side in [0,1]:
  for i,j,t in T:
   s=eps/t;c=(1-s*s)/(1+s*s);d=2*s/(1+s*s)
   U=(c,d,F(0),F(0))if side==0 else(F(0),F(0),c,d)
   V=(-d,c,F(0),F(0))if side==0 else(F(0),F(0),-d,c)
   M.append((i,j,U,V))
 macro=local=0
 for r in range(m):
  for g in range(m):
   x,y=M[r],M[m+g];n=add(x[2],y[2]);assert dot(n,x[2])==dot(n,y[2])==1 and dot(n,x[3])==dot(n,y[3])==0
   for j,z in enumerate(M):
    if j not in (r,m+g):
     assert dot(n,z[2])<1;macro+=1
   for side,code in [(0,y),(1,x)]:
    i,j=code[:2];w=(n[3],n[2])if side==0 else(n[1],n[0]);h=[z*z-w[0]*p[0]-w[1]*p[1]for z,p in zip(X,B)]
    sl=(h[j]-h[i])/(X[j]-X[i])
    for l,z in enumerate(X):
     if l not in (i,j):
      if h[l]<=h[i]+sl*(z-X[i]):return None
      local+=1
 return b,X,B,M,macro,local
def physical(S,e):
 b,X,B,M,macro,local=S;k=len(b);m=len(M)//2;lam=F(1,2**e);P=[]
 for o,(i,j,U,V) in enumerate(M):
  for x,(a,c) in zip(X,B):
   BB=(F(0),F(0),c,a)if o<m else(c,a,F(0),F(0))
   P.append(section(U,add(mul(lam*x,V),mul(lam*lam,BB))))
 assert len(set(P))==len(P)and all(dot(p,p)==1 for p in P)
 R=[row(p)for p in P];count=checks=0
 for r in range(m):
  for g in range(m):
   x,y=M[r],M[m+g];I=[r*k+y[0],r*k+y[1],(m+g)*k+x[0],(m+g)*k+x[1]]
   A=[R[i]for i in I];n=tuple((-1)**j*det([[r[l]for l in range(5)if l!=j]for r in A])for j in range(5))
   if not any(n):return None
   Z=[dot(n,r)for r in R];assert all(Z[i]==0 for i in I)
   if any(Z[i]==0 for i in range(len(Z))if i not in I)or min(Z)<0<max(Z):return None
   count+=1;checks+=len(P)-4
 return dict(k=k,vertices=len(P),facets=count,strict_checks=checks,macro_checks=macro,local_checks=local,lambda_exponent=e)
out=[]
for k in [3,4,5,6,7,8]:
 for e in [20,32,48,64,96]:
  S=setup(k,e)
  if S is not None:break
 else:raise AssertionError(("setup",k))
 for le in [80,128,192,256,384,512]:
  R=physical(S,le)
  if R is not None:break
 else:raise AssertionError(("physical",k))
 R["epsilon_exponent"]=e;print("CHECK",R,flush=True);out.append(R)
print(json.dumps(out,indent=2,sort_keys=True))
