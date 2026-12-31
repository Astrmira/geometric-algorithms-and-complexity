
from fractions import Fraction as F
from itertools import combinations as C
import json
def det(M):
 M=[list(map(F,row))for row in M];n=len(M);d=F(1)
 for i in range(n):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];d=-d
  a=M[i][i];d*=a
  for j in range(i+1,n):
   v=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=v*M[i][k]
 return d
def sig(x):return (x>0)-(x<0)
def solve(M,v):
 d=det(M);assert d
 return [det([[v[i] if j==k else M[i][j] for j in range(3)]for i in range(3)])/d for k in range(3)]
def affine(a,p):return a[0]+a[1]*p[0]+a[2]*p[1]
Praw=[[-100,0],[100,0],[-61,79],[68,62],[30,89],[62,94],[-78,66],[-72,78],[-23,105],[26,-164]]
P=[(F(x,100),F(y,100))for x,y in Praw]
Sx,Sy=F(1,2),F(1);K1,K2=F(1549,737),F(787,737)
f=[(K1*(Sx*x)**2+K2*(Sy*y)**2)/2 for x,y in P]
height=[[ (Sx*x)**2+(Sy*y)**2-2*s*z for (x,y),z in zip(P,f)]for s in (-1,1)]
assert height[0]==[F(1524,737)*(F(3,8)*x*x+y*y)for x,y in P]
assert height[1]==[-F(50,737)*(F(203,50)*x*x+y*y)for x,y in P]
J3=list(C(range(10),3));J4=list(C(range(10),4));T2=list(C(range(10),2));X=T2+J3
R4=list(C(range(11),4));R5=list(C(range(11),5));I={j:i for i,j in enumerate(R4)}
FIVES=list(C(range(10),5));FOURS=list(C(range(2,9),4))
assert all(det([(1,*P[i])for i in J])for J in J3)
families=[];pair_fams=[];W=[]
for bi,H in enumerate(height):
 signs=[]
 for J in R4:
  d=det([(1,*P[i])for i in J if i!=10]) if 10 in J else det([(1,*P[i],H[i])for i in J])
  assert d;signs.append(sig(d))
 signed=[]
 for t in X:
  s=[-1 if i in t else 1 for i in range(10)]+[1];bad=False
  for J in R5:
   z=[(-1 if k%2 else 1)*signs[I[J[:k]+J[k+1:]]]*s[J[k]] for k in range(5)]
   if all(x>0 for x in z)or all(x<0 for x in z):bad=True;break
  if not bad:signed.append(t)
 V={}
 for J in J3:
  A=[(1,*P[i])for i in J]
  v=solve(A,[-H[i]for i in J])
  powers=[H[i]+affine(v,P[i])for i in range(10)]
  assert all(not powers[i] if i in J else powers[i] for i in range(10))
  B=tuple(i for i in range(10)if i not in J and powers[i]<0)
  for k in range(4):
   for U in C(J,k):
    t=tuple(sorted(B+U))
    if len(t) not in (2,3)or t in V:continue
    dv=solve(A,[-1 if i in U else 1 for i in J]);dp=[affine(dv,p)for p in P]
    eps=min([F(1)]+[abs(powers[i])/(2*abs(dp[i]))for i in range(10)if i not in J and dp[i]])
    av=[v[i]+eps*dv[i]for i in range(3)];pp=[H[i]+affine(av,P[i])for i in range(10)]
    assert all(p and ((p<0)==(i in t))for i,p in enumerate(pp))
    V[t]=(av,min(map(abs,pp)))
 assert set(signed)==set(V)
 pair_fams.append([t for t in signed if len(t)==2]);families.append([t for t in signed if len(t)==3]);W.append(V)
 assert (0,1) in pair_fams[-1]
U=set().union(*map(set,families));safe=[S for S in FIVES if not any(set(t)<=set(S)for t in U)]
upper=[t for t in sorted(U)if set(t)<=set(range(2,9))]
assert all(any(set(t)<=set(S)for t in upper)for S in FOURS)
assert safe and all(9 in S and (0 in S or 1 in S)for S in safe)
# Exact all-center finite physical inclusion (pairs and triples).
B=1+max(Sx*abs(x)+Sy*abs(y)+abs(z)for (x,y),z in zip(P,f))
M=1+max((Sx*x)**2+(Sy*y)**2+z*z+4*abs(z)for (x,y),z in zip(P,f))
C0=F(1);na=[0,0]
for T in X:
 s=[-1 if i in T else 1 for i in range(10)]
 for J in J4:
  Q=[tuple(s[i]*x for x in (F(1),*P[i]))for i in J]
  z=[(-1)**k*det(Q[:k]+Q[k+1:])for k in range(4)]
  if all(a>0 for a in z)or all(a<0 for a in z):
   lam=min(map(abs,z))/sum(map(abs,z));A=Q[:3];d=abs(det(A))
   cof=max(abs(det([[A[k][l]for l in range(3)if l!=j]for k in range(3)if k!=i]))for i in range(3)for j in range(3))
   C0=max(C0,3*cof/(d*lam));na[len(T)-2]+=1;break
Dmax=max(sum(abs(det([(1,*P[i])for i in J if i!=v]))for v in J)for J in J4)
dmin=min(abs(det([(1,*P[i],H[i])for i in J]))for J in J4 for H in height);assert dmin
Fmax=max(map(abs,f));N=B+2*C0*M
# Preserve all planar strict pair/triple witnesses with actual R1 centers.
normal=[];ratios=[];maxdelta=F(0)
for s,V in zip((-1,1),W):
 w={}
 for t,(av,margin)in V.items():
  gamma,lx,ly=av;ax=-lx/(2*Sx);ay=-ly/(2*Sy);delta=(gamma-ax*ax-ay*ay)/2
  err=max((z-s*delta)**2 for z in f)
  if err:ratios.append(margin/(2*err))
  maxdelta=max(maxdelta,abs(delta));w[t]=(ax,ay,delta,margin)
 normal.append(w)
rmin=min(ratios);h=F(1)
while not (h<=1/B and h*N<F(1,2) and Dmax*(h*h*Fmax**2+2*h*N*Fmax)<dmin/2 and h*h<rmin and h*h*maxdelta<F(1,2)):h/=10
stock=[(h*Sx*x,h*Sy*y,h*h*z)for (x,y),z in zip(P,f)]
assert all(det([(1,*p)for p in J])for J in C(stock,4)) and all(det([(1,*p,sum(v*v for v in p))for p in J])for J in C(stock,5))
physical_margin=[]
for s,V in zip((-1,1),normal):
 m=[]
 for t,(ax,ay,delta,margin)in V.items():
  center=(h*ax,h*ay,s*(1+h*h*delta))
  pow=[sum((p[k]-center[k])**2 for k in range(3))-1 for p in stock]
  assert all(p and ((p<0)==(i in t))for i,p in enumerate(pow))
  m.append(min(map(abs,pow))/h**2)
 physical_margin.append(min(m))
 T=[t for t in V if len(t)==3]; assert set(T)==set(families[0 if s==-1 else 1])
out=dict(P=Praw,forms=[["3/8","1"],["-203/50","-1"]],K=[str(K1),str(K2)],tangent_scale=[str(Sx),str(Sy)],pair_counts=list(map(len,pair_fams)),cap_counts=list(map(len,families)),families=families,upper_caps=upper,upper_four_checks=len(FOURS),safe5=safe,h=str(h),nonaffine=na,B=str(B),M=str(M),C=str(C0),Dmax=str(Dmax),dmin=str(dmin),witness_rmin=str(rmin),actual_witness_margin=[str(v)for v in physical_margin],witness_count=sum(map(len,W)),witnesses=[[[list(t),[str(v)for v in av],str(m)]for t,(av,m)in sorted(V.items())]for V in W])
print(json.dumps(out,separators=(',',':')))
