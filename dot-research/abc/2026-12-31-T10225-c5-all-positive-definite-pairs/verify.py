from fractions import Fraction as F
from itertools import combinations as C
import json
D=json.loads("{\"P\":[[[\"-5523805/19740241\",\"-131/500\"],[\"54684027567/9870120500\",\"1081/1000\"]],[[\"1\"],[\"0\"]],[[\"-1\"],[\"0\"]],[[\"-1\",\"0\",\"141/250\"],[\"0\",\"0\",\"123/250\"]],[[\"-384521/1632509\",\"-169/1000\"],[\"-252733859/40812725\",\"-361/500\"]],[[\"13472548/6994409\",\"-207/1000\"],[\"16823726983/3497204500\",\"-1103/1000\"]],[[\"1\",\"-130789/1000000\",\"-2643/1000\"],[\"0\",\"597/1000\",\"59/1000\"]],[[\"-1\",\"749673/1000000\",\"106/125\"],[\"0\",\"-279/1000\",\"133/500\"]],[[\"1\",\"787291/1000000\",\"-31/40\"],[\"0\",\"293/1000\",\"309/1000\"]],[[\"-2413819/1616561\",\"17/100\"],[\"-235575711/40414025\",\"469/1000\"]]],\"w\":[\"151/200\",\"82/125\"],\"counts\":[28,28]}")
w=tuple(map(F,D['w']));v=(-w[1],w[0]);eps=F(1,1000)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def evalp(p):return sum(F(c)*eps**i for i,c in enumerate(p))
P0=[tuple(map(evalp,p))for p in D['P']];P=[(dot(p,w),dot(p,v))for p in P0]
def det(A):
 A=[list(map(F,row))for row in A];d=F(1)
 for i in range(len(A)):
  p=next((j for j in range(i,len(A))if A[j][i]),None)
  if p is None:return F(0)
  if p!=i:A[i],A[p]=A[p],A[i];d=-d
  a=A[i][i];d*=a
  for j in range(i+1,len(A)):
   f=A[j][i]/a
   for k in range(i+1,len(A)):A[j][k]-=f*A[i][k]
 return d
roots=[]
for J in C(range(10),4):
 x=det([(1,*P[i],P[i][0]**2)for i in J]);y=det([(1,*P[i],P[i][1]**2)for i in J]);assert x*y
 r=-y/x
 if r>0:roots.append((r,J))
R=sorted({a for a,J in roots},reverse=True)
assert all(det([(1,*P[i])for i in J])for J in C(range(10),3))
bounds=[None]+R+[F(0)];print('POSITIVE_CHAMBER_ROOTS',len(roots),len(R),flush=True)
T=list(C(range(10),3));S=list(C(range(10),5));CHAIN=[(43,22),(43,19),(46,20),(49,21),(50,21),(50,15),(52,19),(53,19),(49,0)]
bank={};nray=0
for k in sorted({x for J in CHAIN for x in J}):
 hi,lo=bounds[k],bounds[k+1];a=lo+1 if hi is None else (lo+hi)/2
 assert lo<a and (hi is None or a<hi) and a>0
 rows=[(F(1),x,y,a*x*x+y*y)for x,y in P]+[(F(0),F(0),F(0),F(1))]
 assert all(det([rows[i]for i in J])for J in C(range(11),4))
 rays=[]
 for J in C(range(11),3):
  M=[rows[i]for i in J];vec=[(-1)**i*det([[r[z]for z in range(4)if z!=i]for r in M])for i in range(4)]
  vals=[dot(vec,r)for r in rows];assert all((x==0)==(i in J)for i,x in enumerate(vals));rays.append((J,vec,vals))
 fam={}
 for t in T:
  sig=[-1 if i in t else 1 for i in range(11)];good=[]
  for J,vec,vals in rays:
   a0=[s*x for s,x in zip(sig,vals)]
   if min(a0)<0<max(a0):continue
   s=1 if max(a0)>0 else -1
   mask=sum(1<<i for i,x in enumerate(a0)if s*x>0)
   good.append((J,s,mask,vec))
  mask=0
  for _,_,z,_ in good:mask|=z
  if mask!=(1<<11)-1:continue
  cover=0;take=[];V=[F(0)]*4
  while cover!=(1<<11)-1:
   J,s,z,vec=max(good,key=lambda a:(a[2]&~cover).bit_count());assert z&~cover;cover|=z;take.append((list(J),s));V=[x+s*y for x,y in zip(V,vec)]
  assert all(s*dot(V,r)>0 for s,r in zip(sig,rows));assert V[-1]>0
  fam[t]=take
 bank[k]=dict(lo=lo,hi=hi,a=a,fam=fam,rows=rows)
 print('CHAMBER',k,'cap',len(fam),'positive_rays_verified',sum(len(x)for x in fam.values()),flush=True)
# Strict overlap inclusions via exact fractions, which compare by integer cross multiplication.
current=F(1001000361,1000000000);links=[];totalw=0;totalfive=0
for i,j in CHAIN:
 A,B=bank[i],bank[j];lo=B['lo']/A['hi'];hi=None if B['hi']is None or A['lo']==0 else B['hi']/A['lo']
 assert lo<current and (hi is None or current<hi)
 # explicit integer cross-product for overlap with previous left union interval.
 assert lo.numerator*current.denominator<current.numerator*lo.denominator
 if hi is not None:assert current.numerator*hi.denominator<hi.numerator*current.denominator
 U=[(k,t)for k in [i,j]for t in bank[k]['fam']];covered=set();keep=[]
 while len(covered)<252:
  k,t=max(U,key=lambda z:sum(set(z[1])<=set(s)for s in S if s not in covered));add={s for s in S if set(t)<=set(s)}-covered;assert add;covered|=add;keep.append(dict(chamber=k,triple=list(t),rays=bank[k]['fam'][t]));U.remove((k,t))
 assert len(covered)==252;totalw+=len(keep);totalfive+=252
 links.append(dict(chambers=[i,j],lo=str(lo),hi=str(hi)if hi else None,witnesses=keep))
 print('LINK',i,j,'open_contrast_approx',float(lo),float(hi)if hi else None,'strict_witnesses',len(keep),flush=True)
 if hi is not None:current=hi
 else:assert (i,j)==CHAIN[-1]
assert links[-1]['hi'] is None
print('ALL_CONTRASTS_CHAIN_PASS',len(links),'chambers',len(bank),'witnesses',totalw,'five_checks',totalfive)
print('CERT',json.dumps(dict(P=[list(map(str,p))for p in P],roots=len(roots),distinct_roots=len(R),chain=links,chambers={k:dict(lo=str(q['lo']),hi=str(q['hi'])if q['hi']else None,representative=str(q['a']),cap_count=len(q['fam']))for k,q in bank.items()}),separators=(',',':')))
