
from fractions import Fraction as F
from itertools import combinations as C
import random,json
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
def sig(a):return (a>0)-(a<0)
T3=list(C(range(10),3));FIVES=list(C(range(10),5));R4=list(C(range(11),4));I={J:i for i,J in enumerate(R4)};R5=list(C(range(11),5));ALL=(1<<120)-1;cir=[]
for J in R5:
 ids=[I[J[:i]+J[i+1:]]for i in range(5)];forbid=[0]*32
 for i,t in enumerate(T3):
  a=sum(1<<k for k,x in enumerate(J)if x==10 or x not in t);forbid[a]|=1<<i;forbid[31^a]|=1<<i
 cir.append((ids,forbid))

stocks=[{"P":[[-100,0],[100,0],[0,107],[-12,99],[4,93],[-5,108],[13,100],[-7,-99],[-4,-100],[3,-100]],"split":[5,3]},{"P":[[-100,0],[100,0],[11,100],[-9,90],[8,96],[-15,94],[-14,95],[16,95],[5,-94],[-7,-100]],"split":[6,2]}]
def coeffs(J,P,sigma):
 R=[tuple(sigma[i]*x for x in (F(1),*P[i]))for i in J]
 z=[(-1)**k*det(R[:k]+R[k+1:])for k in range(4)]
 return R,z
out=[]
for D in stocks:
 P=[(F(x,100),F(y,100))for x,y in D['P']];m=D['split'][0]
 assert all(det([(1,*p)for p in J])for J in C(P,3))
 # exact finite leading trace family via signed-minor circuits
 fam=[]
 for a,b,g in [(1,2,F(-3,2)),(-2,-1,F(3,2))]:
  assert all((a*x*x+b*y*y+g<0)==(i<2)for i,(x,y)in enumerate(P));ss=[]
  for J in R4:
   if 10 in J:z=det([(1,*P[i])for i in J if i!=10])
   else:z=det([(1,*P[i],a*P[i][0]**2+b*P[i][1]**2)for i in J])
   assert z;ss.append(sig(z))
  bad=0
  for ids,forbid in cir:
   pat=sum(1<<j for j,k in enumerate(ids)if ss[k]*(-1 if j%2 else 1)>0);bad|=forbid[pat]
  fam.append([t for i,t in enumerate(T3)if (ALL^bad)>>i&1])
 U=set(fam[0])|set(fam[1]);safe=[S for S in FIVES if not any(set(t)<=set(S)for t in U)];L=set(range(2,2+m));R=set(range(2+m,10));T=next(t for t in C(sorted(L),3)if t not in U);S=tuple(sorted(T+tuple(sorted(R)[:2])));assert S in safe
 # quantitative stability all physical fixed radius 1 triples
 f=[(F(11,3)*x*x+F(16,3)*y*y)/2 for x,y in P]
 B=1+max(abs(x)+2*abs(y)+abs(z)for (x,y),z in zip(P,f))
 M=1+max(x*x+4*y*y+z*z+4*abs(z)for (x,y),z in zip(P,f))
 C0=F(1);na=0
 for t in T3:
  s=[-1 if i in t else 1 for i in range(10)]
  for J in C(range(10),4):
   Q,z=coeffs(J,P,s)
   if all(a>0 for a in z)or all(a<0 for a in z):
    lam=min(map(abs,z))/sum(map(abs,z));W=Q[:3];d=abs(det(W));cof=max(abs(det([[W[k][l]for l in range(3)if l!=j]for k in range(3)if k!=i]))for i in range(3)for j in range(3))
    C0=max(C0,3*cof/(d*lam));na+=1;break
 # any actual non-affine-separable cap has bounded tangential affine coefficient, hence near +/- normal 
 Dmax=max(sum(abs(det([(1,*P[i])for i in J if i!=v]))for v in J)for J in C(range(10),4))
 dmin=min(abs(det([(1,*P[i],P[i][0]**2+4*P[i][1]**2-2*s*f[i])for i in J]))for J in C(range(10),4)for s in (-1,1));assert dmin
 Fmax=max(map(abs,f));N=B+C0*M
 h=F(1)
 while not (h<=1/B and h*N<F(1,2) and Dmax*(h*h*Fmax**2+2*h*N*Fmax)<dmin/2):h/=10
 stock=[(h*x,2*h*y,h*h*z)for(x,y),z in zip(P,f)]
 assert all(det([(1,*p)for p in J])for J in C(stock,4)) and all(det([(1,*p,sum(v*v for v in p))for p in J])for J in C(stock,5))
 mins=[]
 for sigma,g in [(1,F(2)),(-1,F(-7))]:
  center=(F(0),F(0),sigma*(1+h*h*g/2));pow=[sum((p[i]-center[i])**2 for i in range(3))-1 for p in stock];assert all((a<0)==(i<2)and a for i,a in enumerate(pow));mins.append(str(min(map(abs,pow))/h**2))
 print('SPLIT',D['split'],'cap_count',list(map(len,fam)),'safe_count',len(safe),'constructed',S,'actual_radius1_h',h,'nonaffine',na,'det_margin',dmin,'pair_margin',mins,flush=True)
 out.append(dict(P=D['P'],split=D['split'],families=fam,safe5=safe,constructed_safe5=S,h=str(h),nonaffine=na,B=str(B),M=str(M),C=str(C0),Dmax=str(Dmax),dmin=str(dmin),pair_margin=mins))
print('CERT',json.dumps(out,separators=(',',':')))
