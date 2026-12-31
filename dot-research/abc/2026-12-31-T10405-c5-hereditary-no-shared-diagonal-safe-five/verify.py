
from fractions import Fraction as F
from itertools import combinations as C
import json
P=[(F(i),F(i*i))for i in range(1,11)]
def det(M):
 M=[list(map(F,row))for row in M];n=len(M);d=F(1)
 for i in range(n):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];d=-d
  a=M[i][i];d*=a
  for j in range(i+1,n):
   f=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=f*M[i][k]
 return d
def sig(x):return (x>0)-(x<0)
def traces(P,kk,a,b):
 n=len(P);T=list(C(range(n),kk));R4=list(C(range(n+1),4));I={J:i for i,J in enumerate(R4)};R5=list(C(range(n+1),5));ALL=(1<<len(T))-1
 ss=[]
 for J in R4:
  if n in J:z=det([(1,*P[i])for i in J if i!=n])
  else:z=det([(1,*P[i],a*P[i][0]**2+b*P[i][1]**2)for i in J])
  assert z;ss.append(sig(z))
 bad=0
 for J in R5:
  ids=[I[J[:i]+J[i+1:]]for i in range(5)];pat=sum(1<<j for j,k in enumerate(ids)if ss[k]*(-1 if j%2 else 1)>0)
  for i,t in enumerate(T):
   z=sum(1<<k for k,j in enumerate(J)if j==n or j not in t)
   if pat==z or pat==(31^z):bad|=1<<i
 return [t for i,t in enumerate(T)if (ALL^bad)>>i&1]
# exact check of hereditary common pair condition; all subsamples remain convex in parameter order
cnt=0;pair_counts=[]
for d in range(3):
 for D in C(range(10),d):
  V=[P[i]for i in range(10)if i not in D];n=len(V)
  A=set(traces(V,2,4,3));B=set(traces(V,2,-2,-1));common=A&B;hull={tuple(sorted((i,(i+1)%n)))for i in range(n)};assert common==hull;cnt+=1;pair_counts.append(len(common))
print('HEREDITARY_PAIR_CHECK',cnt,sum(pair_counts),'all_common_only_boundary')
A=set(traces(P,3,4,3));B=set(traces(P,3,-2,-1));U=A|B;safe=[s for s in C(range(10),5)if not any(set(t)<=set(s)for t in U)];assert safe
print('EXACT_CAPS',len(A),len(B),len(U),'safe5',len(safe),'first',safe[0])
# quantitative exact finite R=1 safety as previous shared-chord controls
f=[(3*x*x+2*y*y)/2 for x,y in P]
B0=1+max(abs(x)+abs(y)+abs(z)for(x,y),z in zip(P,f));M=1+max(x*x+y*y+z*z+4*abs(z)for(x,y),z in zip(P,f))
C0=F(1);na=0
for t in C(range(10),3):
 s=[-1 if i in t else 1 for i in range(10)]
 for J in C(range(10),4):
  Q=[tuple(s[i]*x for x in (F(1),*P[i]))for i in J];z=[(-1)**k*det(Q[:k]+Q[k+1:])for k in range(4)]
  if all(a>0 for a in z)or all(a<0 for a in z):
   lam=min(map(abs,z))/sum(map(abs,z));W=Q[:3];d=abs(det(W));cof=max(abs(det([[W[k][l]for l in range(3)if l!=j]for k in range(3)if k!=i]))for i in range(3)for j in range(3));C0=max(C0,3*cof/(d*lam));na+=1;break
Dmax=max(sum(abs(det([(1,*P[i])for i in J if i!=v]))for v in J)for J in C(range(10),4))
dmin=min(abs(det([(1,*P[i],P[i][0]**2+P[i][1]**2-2*s*f[i])for i in J]))for J in C(range(10),4)for s in (-1,1));assert dmin
Fmax=max(map(abs,f));N=B0+C0*M;h=F(1)
while not(h<=1/B0 and h*N<F(1,2) and Dmax*(h*h*Fmax**2+2*h*N*Fmax)<dmin/2):h/=10
stock=[(h*x,h*y,h*h*z)for(x,y),z in zip(P,f)]
assert all(det([(1,*p)for p in J])for J in C(stock,4))and all(det([(1,*p,sum(x*x for x in p))for p in J])for J in C(stock,5))
# one common boundary pair actual physical both branches
ell=F(100000);gamma=-F(5,2)*ell;aa=-ell/2;mins=[]
for sigma in [-1,1]:
 c=(h*aa,F(0),sigma*(1+h*h*(gamma-aa*aa)/2))
 z=[sum((p[i]-c[i])**2 for i in range(3))-1 for p in stock];assert all((a<0)==(i<2)and a for i,a in enumerate(z));mins.append(str(min(map(abs,z))/h**2))
print('ACTUAL_FIXED_R1_SAFE',h,'non_affine',na,'dmin',dmin,'pair_margin',mins,'allGP',120,420,210,252)
print('CERT',json.dumps(dict(P=[list(map(str,p))for p in P],safe5=safe,h=str(h),constants=[str(x)for x in (B0,M,C0,Dmax,dmin)],actual_pair_margin=mins),separators=(',',':')))
