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

def sqrtq(x,e=224):
 assert x>0
 d=1<<e;return F(math.isqrt(x.numerator*d*d//x.denominator),d)
def section(U,v):
 assert dot(U,v)==0
 s=dot(v,v);return mul(F(1,1)/(1+s),add(mul(1-s,U),mul(2,v)))
def simple_times(b):
 out=[]
 for j in range(1,len(b)):
  for i in range(j):
   a,c=b[i],b[j];t=2/(2*a+c+sqrtq(F(a*(a+2*c)),128)); t=F((t.numerator<<160)//t.denominator,1<<160)
   h=[F(z*z)*(1-t*z/2)**2 for z in b];sl=(h[j]-h[i])/(c-a)
   assert all(v>h[i]+sl*(z-a)for k,(z,v)in enumerate(zip(b,h))if k not in (i,j))
   out.append((i,j,t))
 assert len({t for i,j,t in out})==len(out)
 return out

def solve(M,b):
 A=[list(x)+[y]for x,y in zip(M,b)];n=len(A)
 for i in range(n):
  k=next(k for k in range(i,n)if A[k][i]);A[i],A[k]=A[k],A[i];p=A[i][i]
  A[i]=[x/p for x in A[i]]
  for j in range(n):
   if j!=i:
    z=A[j][i];A[j]=[x-z*y for x,y in zip(A[j],A[i])]
 return tuple(x[-1]for x in A)
r1,r2=F(3,5),F(4,5)
def setup(k,e):
 b=[128**i for i in range(k)];T=simple_times(b);eps=F(1,2**e);G=[]
 for i,j,t in T:
  s=eps/t;c=(1-s*s)/(1+s*s);d=2*s/(1+s*s);c2=c*c-d*d;d2=2*c*d
  U=(r1*c,r1*d,r2*c2,r2*d2);V=(-r1*d,r1*c,-2*r2*d2,2*r2*c2)
  N0=((c+1)/r1,d/r1,-c/(2*r2),-d/(2*r2))
  N1=(F(0),2/r1,d/r2,-c/r2)
  N2=((c-1)/r1,d/r1,c/(2*r2),d/(2*r2))
  N=[N0,N1,N2];assert all(dot(x,V)==0 for x in N)
  X=[];B=[]
  for z in b:
   L=solve(N+[V],[eps*eps*z**4/4,-eps*z**3,F(z*z),F(0)])
   xx=dot(U,L)
   if xx<=0:return None
   q=sqrtq(xx/dot(V,V));Bz=sub(mul(xx,U),L)
   assert dot(Bz,U)==dot(Bz,V)==0
   X.append(q);B.append(Bz)
  if not all(x<y for x,y in zip(X,X[1:])):return None
  G.append(dict(i=i,j=j,s=s,U=U,V=V,N=N,X=X,B=B))
 macro=local=0
 for r,g in itertools.combinations(range(len(G)),2):
  x,y=G[r],G[g];s=y["s"];t=x["s"]
  n=mul(F(1,1)/(1+s*s),add(add(x["N"][0],mul(s,x["N"][1])),mul(s*s,x["N"][2])))
  n2=mul(F(1,1)/(1+t*t),add(add(y["N"][0],mul(t,y["N"][1])),mul(t*t,y["N"][2])))
  assert n==n2 and dot(n,x["V"])==dot(n,y["V"])==0
  h=dot(n,x["U"]);assert h==dot(n,y["U"])>0
  for j,z in enumerate(G):
   if j not in (r,g):
    assert dot(n,z["U"])<h;macro+=1
  for M,code in [(x,y),(y,x)]:
   X=M["X"];H=[q*q*dot(M["V"],M["V"])*h-dot(n,Bz)for q,Bz in zip(X,M["B"])]
   i,j=code["i"],code["j"];sl=(H[j]-H[i])/(X[j]-X[i])
   for l,z in enumerate(X):
    if l not in (i,j):
     if H[l]<=H[i]+sl*(z-X[i]):return None
     local+=1
 return b,G,macro,local
def physical(S,e):
 b,G,macro,local=S;k=len(b);m=len(G);lam=F(1,2**e);P=[]
 for M in G:
  U,V=M["U"],M["V"]
  for q,B in zip(M["X"],M["B"]):P.append(section(U,add(mul(lam*q,V),mul(lam*lam,B))))
 assert len(set(P))==len(P)and all(dot(p,p)==1 for p in P)
 R=[row(p)for p in P];count=checks=0
 for r,g in itertools.combinations(range(m),2):
  x,y=G[r],G[g];I=[r*k+y["i"],r*k+y["j"],g*k+x["i"],g*k+x["j"]]
  A=[R[i]for i in I];n=tuple((-1)**j*det([[r[l]for l in range(5)if l!=j]for r in A])for j in range(5))
  if not any(n):return None
  Z=[dot(n,r)for r in R];assert all(Z[i]==0 for i in I)
  if any(Z[i]==0 for i in range(len(Z))if i not in I)or min(Z)<0<max(Z):return None
  count+=1;checks+=len(P)-4
 return dict(k=k,vertices=len(P),macros=m,facets=count,strict_checks=checks,macro_checks=macro,local_checks=local,lambda_exponent=e)


from collections import Counter
def cof(R,I):
 A=[R[i]for i in I]
 return tuple((-1)**j*det([[r[l]for l in range(5)if l!=j]for r in A])for j in range(5))
def physical_rank(k,e,le):
 S=setup(k,e);assert S is not None
 b,G,macro,local=S;m=len(G);lam=F(1,2**le);st=Counter(k=k,vertices=k*m,macros=m)
 P=[]
 for M in G:
  U,V=M["U"],M["V"]
  for q,B in zip(M["X"],M["B"]):P.append(section(U,add(mul(lam*q,V),mul(lam*lam,B))))
 assert len(set(P))==len(P) and all(dot(p,p)==1 for p in P)
 R=[row(p)for p in P]
 codes={(M["i"],M["j"]):r for r,M in enumerate(G)}
 normals={}
 def normal(r,g):
  key=tuple(sorted((r,g)))
  if key not in normals:
   x,y=G[r],G[g];I=(r*k+y["i"],r*k+y["j"],g*k+x["i"],g*k+x["j"])
   n=cof(R,I);assert any(n)
   Z=[dot(n,p)for p in R];assert all(Z[j]==0 for j in I)
   assert all(z>0 for j,z in enumerate(Z)if j not in I) or all(z<0 for j,z in enumerate(Z)if j not in I)
   st["strict_actual_support_signs"]+=len(R)-4
   normals[key]=n[1:]
  return normals[key]
 prime=2**61-1
 def moddet(A):
  B=[[v%prime for v in row] for row in A];z=1
  for i in range(4):
   j=next((j for j in range(i,4)if B[j][i]),None)
   if j is None:return 0
   if j!=i:B[i],B[j]=B[j],B[i];z=-z
   p=B[i][i];z=z*p%prime;inv=pow(p,-1,prime)
   for j in range(i+1,4):
    h=B[j][i]*inv%prime
    for t in range(i+1,4):B[j][t]=(B[j][t]-h*B[i][t])%prime
  return z%prime
 def primitive(v):
  g=math.gcd(*v);assert g
  return tuple(x//g for x in v)
 for r,M in enumerate(G):
  for i in range(k):
   high=[codes[(i,j)]for j in range(i+1,k)if codes[(i,j)]!=r]
   low=[codes[(j,i)]for j in range(i)if codes[(j,i)]!=r]
   p={g:primitive(normal(r,g)) for g in high+low}
   checked=0
   for ids in itertools.combinations(high+low,4):
    L=sum(g in low for g in ids)
    if not L:continue
    N=[p[g] for g in ids]
    z=moddet(N)
    if not z:
     assert det(N)!=0,("rank defect",r,i,ids)
     st["exact_fallback"]+=1
    else:st["nonzero_mod_2p61_minus1"]+=1
    st["four_normal_determinants"]+=1
    st["lower_"+str(L)]+=1
    checked+=1
   if 2<=i<k-4:
    assert checked>0 and len(high)>=3 and low
    st["central_parents"]+=1
 st["distinct_actual_normals"]=len(normals)
 assert st["central_parents"]==m*(k-6)
 return dict(st)
if __name__=="__main__":
 out=[]
 for k in (7,8,9):
  d=physical_rank(k,72,256)
  print("CHECK",json.dumps(d,sort_keys=True),flush=True);out.append(d)
 print(json.dumps(out,indent=2,sort_keys=True))
