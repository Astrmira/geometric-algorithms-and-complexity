from itertools import combinations as C
from fractions import Fraction as F
import json
P=[[9000,12005],[-2003,-10002],[6995,8998],[-12004,-5003],[-2997,-2],[2003,-3],[-8001,3004],[-2003,1997],[8002,-12005],[6996,3001]];T=list(C(range(10),3));Tmask=[sum(1<<i for i in t)for t in T];S=list(C(range(10),5));SM=[sum(1<<i for i,t in enumerate(T)if set(t)<=set(s))for s in S];ALL=(1<<120)-1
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
sig=[];event=[]
for i,J in enumerate(R4):
 if 10 in J:
  z=det([(1,*P[a])for a in J if a!=10]);assert z
 else:
  z=det([(1,P[a][0],P[a][1],P[a][0]**2)for a in J]);dy=det([(1,P[a][0],P[a][1],P[a][1]**2)for a in J]);assert z
  event.append((F(dy,z),i))
 sig.append((z>0)-(z<0))
assert len(event)==210==len({r for r,i in event})
cir=[]
for J in R5:
 ids=[I4[J[:i]+J[i+1:]]for i in range(5)]
 forb=[0]*32
 for i,t in enumerate(T):
  pat=sum(1<<j for j,v in enumerate(J)if v==10 or v not in t)
  forb[pat]|=1<<i;forb[31^pat]|=1<<i
 cir.append((ids,forb))
def caps():
 bad=0
 for ids,forb in cir:
  pat=sum(1<<j for j,i in enumerate(ids)if sig[i]*(-1 if j%2 else 1)>0)
  bad|=forb[pat]
 return ALL^bad

upper=[caps()];coeff_states=[]
for r,i in sorted(event):
 sig[i]=-sig[i];upper.append(caps())
# lower half-plane sign orientations are globally reversed sample-only minors
# Reset to original start signs; negate only sample-only 4-minors, not e minors.
for r,i in sorted(event):sig[i]=-sig[i]
for r,i in event:sig[i]=-sig[i]
lower=[caps()]
for r,i in sorted(event):sig[i]=-sig[i];lower.append(caps())
A=upper+lower;unique=list(dict.fromkeys(A));cover=[]
for m in unique:
 z=sum(1<<i for i,jm in enumerate(SM)if m&jm)
 cover.append(z)
full=(1<<len(S))-1
best=0;bpair=None
for i,a in enumerate(cover):
 for j,b in enumerate(cover[:i+1]):
  m=(a|b).bit_count()
  if m>best:best=m;bpair=(i,j)
print('PAIR_ORIENTATIONS',len(unique),'max_five_covered',best,'min_safe',252-best,'best_pair',bpair)
if best==252:
 print('FIRST_FULL_PAIR',bpair, 'cap_counts',unique[bpair[0]].bit_count(),unique[bpair[1]].bit_count())
else:
 for i,a in enumerate(cover):
  for j,b in enumerate(cover[:i+1]):
   z=a|b
   if (z.bit_count()+max(x.bit_count()for x in cover))<252:continue
   for k,w in enumerate(cover[:j+1]):
    if(z|w)==full:
     print('THREE_FULL',i,j,k);raise SystemExit
 print('NO_THREE')
