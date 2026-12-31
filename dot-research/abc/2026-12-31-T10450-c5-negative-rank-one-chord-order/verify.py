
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
   f=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=f*M[i][k]
 return d
def sig(a):return (a>0)-(a<0)
Praw=[[-100,0],[100,0],[-82,173],[-23,201],[30,147],[71,189],[11,257],[-59,-281],[68,-223],[-14,-17]]
P=[(F(x,100),F(y,100))for x,y in Praw]
J3=list(C(range(10),3));J4=list(C(range(10),4));R4=list(C(range(11),4));R5=list(C(range(11),5));I={j:i for i,j in enumerate(R4)}
T2=list(C(range(10),2));T3=J3;X=T2+T3
FIVES=list(C(range(10),5))
assert all(det([(1,*P[i])for i in J])for J in J3)
height=[[(2*x*x+y*y)for x,y in P],[-x*x for x,y in P]]
families=[];pair_fams=[]
for H in height:
 signs=[]
 for J in R4:
  d=det([(1,*P[i])for i in J if i!=10]) if 10 in J else det([(1,*P[i],H[i])for i in J])
  assert d;signs.append(sig(d))
 signed=[]
 for t in X:
  s=[-1 if i in t else 1 for i in range(10)]+[1]
  bad=False
  for J in R5:
   z=[(-1 if k%2 else 1)*signs[I[J[:k]+J[k+1:]]]*s[J[k]] for k in range(5)]
   if all(x>0 for x in z)or all(x<0 for x in z):bad=True;break
  if not bad:signed.append(t)
 # Independent affine arrangement-vertex replay: each feasible cell closure contains
 # a vertex, since affine normals span R3 and therefore the cell is pointed.
 vertex=set()
 for J in J3:
  dd=det([(1,*P[i])for i in J])
  B=tuple(i for i in range(10)if i not in J and det([(1,*P[j],H[j])for j in J+(i,)])*dd<0)
  for k in range(4):
   for V in C(J,k):
    t=tuple(sorted(B+V))
    if len(t) in (2,3):vertex.add(t)
 assert set(signed)==vertex
 pair_fams.append([t for t in signed if len(t)==2]);families.append([t for t in signed if len(t)==3])
U=set().union(*map(set,families));safe=[S for S in FIVES if not any(set(t)<=set(S)for t in U)]
none=[T for T in C(range(2,7),3)if T not in U];assert none
S=tuple(sorted(none[0]+(7,8)));assert S in safe
t=[None if not y else (2*x*x+y*y-2)/y for x,y in P]
assert min(t[2:7])>max(t[7:9]) and t[9]>min(t[2:7])
assert (0,1) not in pair_fams[0] and (0,1) in pair_fams[1]
# Finite physical exhaustion, valid for true radius1 pairs and triples.
f=[(3*x*x+y*y)/2 for x,y in P]
B=1+max(abs(x)+abs(y)+abs(z)for (x,y),z in zip(P,f))
M=1+max(x*x+y*y+z*z+4*abs(z)for (x,y),z in zip(P,f))
C0=F(1);na=[0,0]
for T in X:
 s=[-1 if i in T else 1 for i in range(10)]
 for J in J4:
  Q=[tuple(s[i]*x for x in (F(1),*P[i]))for i in J]
  z=[(-1)**k*det(Q[:k]+Q[k+1:])for k in range(4)]
  if all(a>0 for a in z)or all(a<0 for a in z):
   lam=min(map(abs,z))/sum(map(abs,z));W=Q[:3];d=abs(det(W))
   cof=max(abs(det([[W[k][l]for l in range(3)if l!=j]for k in range(3)if k!=i])) for i in range(3) for j in range(3))
   C0=max(C0,3*cof/(d*lam));na[len(T)-2]+=1;break
Dmax=max(sum(abs(det([(1,*P[i])for i in J if i!=v]))for v in J)for J in J4)
dmin=min(abs(det([(1,*P[i],P[i][0]**2+P[i][1]**2-2*s*f[i])for i in J]))for J in J4 for s in (-1,1));assert dmin
Fmax=max(map(abs,f));N=B+C0*M;h=F(1)
while not (h<=1/B and h*N<F(1,2) and Dmax*(h*h*Fmax**2+2*h*N*Fmax)<dmin/2):h/=10
stock=[(h*x,h*y,h*h*z)for (x,y),z in zip(P,f)]
assert all(det([(1,*p)for p in J])for J in C(stock,4)) and all(det([(1,*p,sum(v*v for v in p))for p in J])for J in C(stock,5))
center=(F(0),F(0),1+h*h*F(3,4))
pow=[sum((p[i]-center[i])**2 for i in range(3))-1 for p in stock]
assert all((a<0)==(i<2)and a for i,a in enumerate(pow))
out=dict(P=Praw,t=[None if a is None else str(a)for a in t],pair_families=pair_fams,families=families,safe5=safe,upper_noncap=none,constructed_safe5=S,h=str(h),nonaffine=na,B=str(B),M=str(M),C=str(C0),Dmax=str(Dmax),dmin=str(dmin),pair_ball_normalized_margin=str(min(map(abs,pow))/h**2))
print(json.dumps(out,separators=(',',':')))
