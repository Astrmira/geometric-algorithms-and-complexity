from fractions import Fraction as Q
from random import Random
from math import floor
from itertools import product
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return [a+b for a,b in zip(x,y)]
def sub(x,y):return [a-b for a,b in zip(x,y)]
def mul(c,x):return [c*a for a in x]
def norm2(x):return dot(x,x)
def norm1(x):return sum(map(abs,x))
def H(v,x):return sub(x,mul(2*dot(v,x)/dot(v,v),v))
def R(x,V,W):return H(W,H(V,x))
def RT(x,V,W):return H(V,H(W,x))
def sph(t):
 s=norm2(t);return [(1-s)/(1+s)]+[2*x/(1+s) for x in t]
def rho(x,A,p):return max(abs(a/b) for a,b in zip(x,A)) if p==0 else sum(abs(a/b)**p for a,b in zip(x,A))
def iroot(n,p):
 lo=0;hi=1<<((n.bit_length()+p-1)//p+1)
 while lo+1<hi:
  m=(lo+hi)//2
  if m**p<=n:lo=m
  else:hi=m
 return lo
S=10**45
def rootI(x,p):
 z=(x.numerator*S**p)//x.denominator;m=iroot(z,p)
 return Q(m,S),Q(m+1,S)
def widths(A,p):
 d=len(A);a=A[0];s=min(Q(1),a);scale=Q(1) if a<=1 or p==0 else rootI(a,p)[1]
 return [Q(min(s,b/scale))/(100*d*d) for b in A]
def erode(x,A,p,r):
 if p:
  eps=sum((v/a)**p for v,a in zip(r,A));y=mul(1-eps,x)
  z=[(max(Q(0),abs(t)-w) if t>=0 else -max(Q(0),abs(t)-w)) for t,w in zip(y,r)]
 else:z=[min(abs(t),a-w) if t>=0 else -min(abs(t),a-w) for t,a,w in zip(x,A,r)]
 assert rho([abs(t)+w for t,w in zip(z,r)],A,p)<=1
 return z
# Recursive fixed coordinate-plane grid stabbing, on rational affine ellipsoid frame.
# The recursion's delta and mesh depend only on dimension, deterministic K, and axes.
rec_count=0;gram_checks=0
def rec(c,cols,l,free,s,K=1):
 global rec_count,gram_checks
 m=len(cols);w=cols[0];h=l[0]/(8*m)
 if m==1:
  j=free[0];x=floor(c[j]/h+Q(1,2))*h
  z=c[:];z[j]=x
  assert abs(x-c[j])<l[0]*abs(w[j]);rec_count+=1
  return z
 j=max(free,key=lambda i:abs(w[i]));assert w[j] and m*w[j]**2>=norm2(w)>=1
 c0=c[:];lo=c[j]-abs(w[j])*l[0]/4;hi=c[j]+abs(w[j])*l[0]/4
 plane=(floor(lo/h)+1)*h;assert lo<plane<hi
 t=(plane-c[j])/w[j];assert abs(t)<l[0]/4
 c1=add(c,mul(t,w));assert c1[j]==plane
 col2=[sub(v,mul(v[j]/w[j],w)) for v in cols[1:]]
 assert all(x[j]==0 for x in col2)
 # Check the expanding Gram property by rational LDL of (Gram - I), allowing zero pivots.
 def psd(A):
  A=[row[:] for row in A];n=len(A)
  for i in range(n):
   p=A[i][i];assert p>=0
   if p==0:
    assert all(A[i][j]==0 for j in range(i+1,n));continue
   for j in range(i+1,n):
    for k in range(i+1,n):A[j][k]-=A[j][i]*A[i][k]/p
  return True
 G=[[dot(u,v)-(1 if i==j else 0) for j,v in enumerate(col2)] for i,u in enumerate(col2)]
 assert psd(G);gram_checks+=1
 delta=Q(1,8*m*K);K1=K*(1+m*K)
 # operator norm upper via Frobenius norm; theoretical bound K1 may be huge
 assert psd([[(K1*K1 if i==j else 0)-dot(u,v) for j,v in enumerate(col2)] for i,u in enumerate(col2)])
 z=rec(c1,col2,[delta*v for v in l[1:]],[i for i in free if i!=j],s,K1)
 assert z[j]==plane;rec_count+=1
 return z
rng=Random(61);banks=0;crops=0;hits=0
for d in (2,3,4,5,6):
 for p in (1,2,4,0):
  for A0 in ([Q(1,3),Q(1,17),Q(1,101),Q(1,1000),Q(1,10000),Q(1,100000)],
             [Q(1),Q(1,2),Q(1,3),Q(1,100),Q(1,1000),Q(1,10000)],
             [Q(100),Q(10),Q(1),Q(1,10),Q(1,100),Q(1,1000)],
             [Q(1000000),Q(1000),Q(2),Q(1,10),Q(1,100),Q(1,1000)]):
   A=A0[:d];a=A[0];s=min(a,Q(1));rr=widths(A,p)
   cases=[[Q(0)]*d]
   for i in range(d):
    z=[Q(0)]*d;z[i]=A[i];cases.append(z)
   for _ in range(3):
    x=[Q(rng.randint(-10,10),10)*A[i] for i in range(d)]
    while rho(x,A,p)>1:x=mul(Q(1,2),x)
    cases.append(x)
   for x in cases:
    z0=erode(x,A,p,rr);assert norm2(sub(x,z0))<(s/Q(20))**2;crops+=1
    V=[Q(rng.randint(-7,7)) for _ in range(d)];W=[Q(rng.randint(-7,7)) for _ in range(d)]
    if not norm2(V):V[0]=1
    if not norm2(W):W[0]=1
    U=[R([Q(i==j) for i in range(d)],V,W) for j in range(d)]
    assert all(dot(u,v)==Q(i==j) for i,u in enumerate(U) for j,v in enumerate(U))
    point=sph([Q(rng.randint(-8,8),7) for _ in range(d-1)])
    C=sub(point,R(x,V,W));z_world=add(C,R(z0,V,W))
    w=rec(z_world,U,[v/2 for v in rr],list(range(d)),s)
    u=RT(sub(w,z_world),V,W)
    assert sum((u[i]/(rr[i]/2))**2 for i in range(d))<1
    u0=RT(sub(w,C),V,W);assert rho(u0,A,p)<1
    hits+=1
   banks+=1
 print("unequal-axes recursive piercing checks dimension",d)
print("exact rational unequal-axis banks",banks,"anisotropic-cube erosions",crops,"actual recursive mesh point hits",hits,"recursive levels",rec_count,"expanding Gram PSD controls",gram_checks)
# Independent triangular thin-coordinate lower checks, using exact rational orthogonal f_i frames.
# Normalize only in interval tests; squared inequalities checked in exact rational form.
for d in (3,4,6,8):
 for _ in range(40):
  k=rng.randint(1,d-1);I=list(range(d-k,d));y=[Q(0)]*d
  for j in I:y[j]=Q(rng.randint(-10,10),100*d)
  u=[Q(1)]+y[1:];F={}
  for i in reversed(I):
   f=[Q(0)]*d;f[0]=-y[i];f[i]=1
   q=f[:]
   for j,w in F.items():q=sub(q,mul(dot(q,w)/norm2(w),w))
   assert dot(q,u)==0 and all(dot(q,w)==0 for w in F.values())
   F[i]=q
   # f_i belongs to span of its thinner-ordered vectors and itself
   g=[Q(0)]*d
   for j,w in F.items():g=add(g,mul(dot(f,w)/norm2(w),w))
   assert g==f
  # test rational vectors whose thin coefficients obey the feasible cone with generous margin
  W={i:Q(1,10**(i-(d-k)+2)*d) for i in I}
  x=u[:]
  for i,w in F.items():x=add(x,mul(W[i]/10,w))
  # add arbitrary huge transverse components outside the thin subspace
  for i in range(1,d-k):x[i]=Q(rng.randint(-1000,1000))
  X=dot(x,u);assert X>0
  # normalized thin ratios <=3w_i, all checked in rational squared form
  for i,w in F.items():assert dot(x,w)**2*norm2(u)<=9*W[i]*W[i]*X*X*norm2(w)
  assert 4*x[0]*x[0]*norm2(u)>=X*X and x[0]>0
  for i in I:assert abs(x[i]/x[0]-y[i])<=12*d*W[i]
print("exact triangular thin projection controls",160)
# Actual strict sphere-contact loads in a finite thin-chart grid, with exact cross exclusion.
def frame(y,I):
 d=len(y);u=[Q(1)]+y[1:];F={}
 for i in reversed(I):
  v=[Q(0)]*d;v[0]=-y[i];v[i]=1
  for w in F.values():v=sub(v,mul(dot(v,w)/norm2(w),w))
  F[i]=v
 for i in range(1,d):
  if i not in F:F[i]=[Q(i==j) for j in range(d)]
 return u,F
def scoresI(x,U,F,A,eps):
 root=rootI(norm2(U),2);v=dot(x,U);assert v>0
 lo=(v/root[1]-(1+A[0]-eps))/A[0];hi=(v/root[0]-(1+A[0]-eps))/A[0]
 S0=(Q(0) if lo<=0<=hi else min(lo*lo,hi*hi),max(lo*lo,hi*hi))
 rest=sum(dot(x,f)**2/(norm2(f)*A[i]*A[i]) for i,f in F.items())
 return S0[0]+rest,S0[1]+rest
gridbanks=0;own=0;cross=0
for A in ([Q(100),Q(1,100000),Q(1,1000000)],[Q(100),Q(20),Q(1,100000),Q(1,200000)],[Q(10000),Q(500),Q(50),Q(2),Q(1,10000),Q(1,20000)]):
 d=len(A);Aroot=rootI(A[0],2)[1];W0=[a/Aroot for a in A];I=[i for i in range(1,d) if W0[i]<=Q(1,100*d)]
 j,k=I[-2:];Ys=[]
 for h,l in product((0,1),repeat=2):
  y=[Q(0)]*d;y[j]=36*d*W0[j]*h;y[k]=36*d*W0[k]*l;Ys.append(y)
 Fs=[frame(y,I) for y in Ys]
 P=[]
 for U,F in Fs:
  L,H=rootI(norm2(U),2);t=[v/(1+(L+H)/2) for v in U[1:]]
  P.append(sph(t))
 for i,x in enumerate(P):
  assert norm2(x)==1
  for j,(U,F) in enumerate(Fs):
   L,H=scoresI(x,U,F,A,Q(1,4))
   if i==j:assert H<1;own+=1
   else:assert L>1;cross+=1
 gridbanks+=1
print("actual strict finite thin-chart sphere lower banks",gridbanks,"own interior scores",own,"cross-body strict exclusions",cross)
print("PASS sharp unequal-axis weak piercing recursive geometry and thin-chart separation")
