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
 b=[4**i for i in range(k)];C=make(b);T=simple_times(b);eps=F(1,2**e)
 source=[]
 for i,j,t in T:
  s=eps/t;U=stereo((s,F(0),F(0)));V=((1-s*s)/(1+s*s),F(0),F(0),-2*s/(1+s*s))
  source.append(dict(i=i,j=j,s=s,U=U,V=V))
 target=[]
 for x in C:
  U,V=x["U"],x["V"];h=U[-1]
  E=sub(sub(U0,mul(h,U)),mul(dot(U0,V)/dot(V,V),V))
  assert dot(E,U)==dot(E,V)==0 and any(E)
  X=[];B=[]
  for z in b:
   xx=F(1-h,2)*z*z+F(1+h,8)*eps*eps*z**4
   q=sqrtq(xx/dot(V,V));Bz=add(mul(eps*z**3/2,V0),mul((z*z-eps*eps*z**4/4)/2,E))
   assert q>0 and dot(Bz,U)==dot(Bz,V)==0
   X.append(q);B.append(Bz)
  assert all(x<y for x,y in zip(X,X[1:]))
  target.append(dict(x,E=E,X=X,B=B))
 Ms=[x["U"]for x in source+target];macrochecks=0;localchecks=0
 for r,S in enumerate(source):
  a,h=S["U"][0],S["U"][-1]
  for g,G in enumerate(target):
   U,V=G["U"],G["V"];D=U[1]*V[2]-U[2]*V[1];assert D
   q=1-h*U[3];p=-h*V[3]
   n=(a,(q*V[2]-p*U[2])/D,(p*U[1]-q*V[1])/D,h)
   assert dot(n,S["U"])==dot(n,U)==1 and dot(n,S["V"])==dot(n,V)==0
   for m,M in enumerate(Ms):
    if m not in (r,len(source)+g):
     if dot(n,M)>=1:return None
     macrochecks+=1
   i,j=G["i"],G["j"];H=[z*z-n[1]*z**3-n[2]*z**4 for z in b]
   sl=(H[j]-H[i])/(b[j]-b[i])
   for l,z in enumerate(b):
    if l not in (i,j):
     if H[l]<=H[i]+sl*(z-b[i]):return None
     localchecks+=1
   i,j=S["i"],S["j"];X=G["X"];H=[q*q*dot(V,V)-dot(n,Bz)for q,Bz in zip(X,G["B"])]
   sl=(H[j]-H[i])/(X[j]-X[i])
   for l,z in enumerate(X):
    if l not in (i,j):
     if H[l]<=H[i]+sl*(z-X[i]):return None
     localchecks+=1
 return b,source,target,macrochecks,localchecks
def physical(setup,e):
 b,source,target,macrochecks,localchecks=setup;k=len(b);m=len(source);lam=F(1,2**e);P=[]
 for S in source:
  U,V=S["U"],S["V"]
  for z in b:P.append(section(U,add(mul(lam*z,V),(F(0),lam*lam*z**3,lam*lam*z**4,F(0)))))
 for G in target:
  U,V=G["U"],G["V"]
  for q,Bz in zip(G["X"],G["B"]):P.append(section(U,add(mul(lam*q,V),mul(lam*lam,Bz))))
 assert len(set(P))==len(P)and all(dot(p,p)==1 for p in P)
 R=[row(p)for p in P];count=0;checks=0
 for r,S in enumerate(source):
  for g,G in enumerate(target):
   I=[r*k+G["i"],r*k+G["j"],(m+g)*k+S["i"],(m+g)*k+S["j"]]
   B=[R[i]for i in I];n=tuple((-1)**j*det([[row[l]for l in range(5)if l!=j]for row in B])for j in range(5))
   if not any(n):return None
   Z=[dot(n,r)for r in R];assert all(Z[i]==0 for i in I)
   if any(Z[i]==0 for i in range(len(Z))if i not in I)or min(Z)<0<max(Z):return None
   count+=1;checks+=len(Z)-4
 return dict(vertices=len(P),source_macros=m,target_macros=m,facets=count,strict_checks=checks,macro_checks=macrochecks,local_checks=localchecks,lambda_exponent=e)
out=[]
for k in [3,4,5,6]:
 for e in [24,36,48,64,96]:
  S=setup(k,e)
  if S is not None:break
 else:raise AssertionError(("setup",k))
 for le in [100,160,240,320,480,640]:
  R=physical(S,le)
  if R is not None:break
 else:raise AssertionError(("physical",k))
 R["epsilon_exponent"]=e;R["k"]=k;print("CHECK",R,flush=True);out.append(R)
print(json.dumps(out,indent=2,sort_keys=True))
