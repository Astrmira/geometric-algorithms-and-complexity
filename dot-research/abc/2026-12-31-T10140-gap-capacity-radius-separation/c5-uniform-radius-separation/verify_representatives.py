from itertools import combinations as C
from fractions import Fraction as F
import json,time
stocks=[('unified',[[27000,12005],[-6009,-10002],[20985,8998],[-36012,-5003],[-8991,-2],[6009,-3],[-24003,3004],[-6009,1997],[24006,-12005],[20988,3001]]),('original',[[9000,12005],[-2003,-10002],[6995,8998],[-12004,-5003],[-2997,-2],[2003,-3],[-8001,3004],[-2003,1997],[8002,-12005],[6996,3001]])]
T=list(C(range(10),3));Tb=[sum(1<<v for v in t)for t in T];Ja=list(C(range(10),5));Jmask=[sum(1<<i for i,t in enumerate(T)if set(t)<=set(s))for s in Ja];ALL=(1<<120)-1
R4=list(C(range(11),4));I4={J:i for i,J in enumerate(R4)};R5=list(C(range(11),5))
cir=[]
for J in R5:
 ids=[I4[J[:i]+J[i+1:]]for i in range(5)]
 forb=[0]*32
 for i,t in enumerate(T):
  pat=sum(1<<j for j,v in enumerate(J)if v==10 or v not in t)
  forb[pat]|=1<<i;forb[31^pat]|=1<<i
 # above sets both orientations simultaneously: when e included, e positive in actual sig, pattern complement orientation still valid
 cir.append((ids,forb))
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
configs=[('elliptic',1,4,-4,-4),('saddle',1,4,-4,4),('parabolic',1,1,-1,0)]
for name,P in stocks:
 D=[]
 for J in R4:
  if 10 in J:
   a=det([(1,*P[i])for i in J if i!=10]);assert a;D.append((0,0,a))
  else:
   x=det([(1,P[i][0],P[i][1],P[i][0]**2)for i in J]);y=det([(1,P[i][0],P[i][1],P[i][1]**2)for i in J]);assert x or y;D.append((x,y,0))
 def caps(a,b):
  ss=[((x*a+y*b)>0)-((x*a+y*b)<0)if not z else (z>0)-(z<0)for x,y,z in D];assert all(ss)
  bad=0
  for ids,forb in cir:
   pat=sum(1<<j for j,i in enumerate(ids)if ss[i]*(-1 if j%2 else 1)>0)
   bad|=forb[pat]
  return ALL^bad
 for typ,a0,b0,da,db in configs:
  ev=set()
  for x,y,z in D:
   if z:continue
   a=x*a0+y*b0;b=x*da+y*db
   if b:
    r=F(-a,b)
    if r:ev.add(abs(r))
  E=[F(0)]+sorted(ev);rs=[(a+b)/2 for a,b in zip(E,E[1:])]+[E[-1]+1]
  mn=252;mx=0;first=None;vals=[];patterns=[]
  for r in rs:
   C0=caps(a0+da*r,b0+db*r)|caps(a0-da*r,b0-db*r)
   patterns.append(C0);s=sum((C0&jm)==0 for jm in Jmask);mn=min(mn,s);mx=max(mx,s);vals.append((str(r),s,C0.bit_count()))
   if s==0 and first is None:first=str(r)
  pairmin=min(sum(((a|b)&jm)==0 for jm in Jmask)for a,b in zip(patterns,patterns[1:]));print(name,typ,'events',len(ev),'intervals',len(rs),'min_safe',mn,'adjacent_union_min',pairmin,'max_safe',mx,'first_no_safe',first,flush=True)
  if first:print('R_WITNESS',name,typ,first,flush=True)
