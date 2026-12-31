from itertools import combinations as C
from fractions import Fraction as F
import json,random
T=list(C(range(10),3));Tmask=[sum(1<<i for i in t)for t in T];S=list(C(range(10),5));SM=[sum(1<<i for i,t in enumerate(T)if set(t)<=set(s))for s in S];ALL=(1<<120)-1
R4=list(C(range(11),4));I4={J:i for i,J in enumerate(R4)};R5=list(C(range(11),5))
def det(M):
 M=[list(row)for row in M];n=len(M);sg=1;prev=1
 for i in range(n-1):
  if not M[i][i]:
   j=next((j for j in range(i+1,n)if M[j][i]),None)
   if j is None:return 0
   M[i],M[j]=M[j],M[i];sg=-sg
  a=M[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    x=M[j][k]*a-M[j][i]*M[i][k];assert x%prev==0;M[j][k]=x//prev
  for j in range(i+1,n):M[j][i]=0
  prev=a
 return sg*M[-1][-1]


P=[(-27,-5),(67,7),(28,41),(-47,53),(33,0),(-15,-68),(-16,-37),(-10,38),(-7,64),(-45,54)]
events=[]
for J in C(range(10),4):
 x=det([(1,P[i][0],P[i][1],P[i][0]**2)for i in J]);y=det([(1,P[i][0],P[i][1],P[i][1]**2)for i in J]);assert x*y;events.append((F(-y,x),J))
assert len({a for a,J in events})==210
ua=max(a for a,J in events if a<0);ub=min(a for a,J in events if a>0);v=F(1243265,6484);va=max(a for a,J in events if a<v);assert not any(a>=v for a,J in events)
assert (ua,ub,va)==(F(-31879,2095315),F(19892,815677),F(1236781,6484))
assert va/ub==F(1008813815737,128979728) and va/(-ua)==F(2591445781015,206703436)
print('FOCAL_INTERVALS_PASS',ua,ub,va,va/ub,va/(-ua))
