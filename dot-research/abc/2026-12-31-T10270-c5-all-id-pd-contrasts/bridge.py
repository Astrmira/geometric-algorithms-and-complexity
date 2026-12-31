from fractions import Fraction as F
from itertools import combinations as C
import json
D=json.loads("{\"P\":[[[[0,0,\"216\"],[1,0,\"-11\"]],[[0,0,\"500\"],[1,0,\"-10000000\"]]],[[[0,0,\"100\"]],[]],[[[0,0,\"-100\"]],[]],[[[0,0,\"-100\"],[2,0,\"-145\"]],[[3,1,\"-120\"]]],[[[0,0,\"178\"],[1,0,\"-67\"]],[[0,0,\"-400\"],[1,0,\"-10000000\"],[1,1,\"400/9\"]]],[[[0,0,\"-163\"],[1,0,\"35\"]],[[0,0,\"500\"],[1,0,\"-10000000\"],[1,1,\"2560/9\"]]],[[[0,0,\"100\"],[1,0,\"-144\"]],[[2,0,\"41089/145\"],[2,1,\"3456/29\"]]],[[[0,0,\"-100\"],[1,0,\"-72\"]],[[2,0,\"15919/41\"],[2,1,\"-7040/41\"]]],[[[0,0,\"100\"],[1,0,\"-62\"]],[[2,0,\"41089/145\"],[2,1,\"-19936/261\"]]],[[[0,0,\"250\"],[1,0,\"-30\"]],[[0,0,\"-400\"],[1,0,\"-10000000\"]]]],\"rb\":\"38313/4476200\",\"counts\":[25,30]}")
t=F(1,10**8);r=F(1,100)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def evalp(p):return sum(F(c)*t**i*r**j for i,j,c in p)
P=[tuple(map(evalp,p))for p in D['P']]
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
 roots.append((r,J))
R=sorted({a for a,J in roots},reverse=True)
assert all(det([(1,*P[i])for i in J])for J in C(range(10),3))
bounds=[None]+R+[None];print('FULL_SIGNED_CHAMBER_ROOTS',len(roots),len(R),flush=True)
T=list(C(range(10),3));S=list(C(range(10),5));CHAINS=json.loads("[{\"name\":\"ID-PD\",\"start\":\"38313/4476200\",\"chain\":[[\"1488474103062258634236632154704019574514690641939727505053078147451805588200803435258/225833179562406693380854746765854345430053175520474180029672471110798250123639298359375\",\"48126203949979373025293897889681790460116988892474286319938536740394828600380886474803745066589111581451/97508051127014887090434839376157912118700919490034110898228781791481003522047084646271876484440000000000\",\"110\",\"37\",\"0\",\"0\"],[\"590951777697820688965199077845368457720922458867021469534740053442723152524536992533667639411952/28586957680236667085936018238981555855434908255619116418142643796862502418467268653468730789799425\",\"28918167825334558166896113899041002848259435362628029242586213543715045229466963099992039689276409416257/779946053614883609617229937816417907358529962875092570213402391075897318739536396325049508037864795928\",\"99\",\"37\",\"0\",\"0\"]]}]");CHAIN=[(int(z[2]),int(z[3]),int(z[4]),int(z[5]))for Q in CHAINS for z in Q['chain']]
bank={};nray=0
for k,orient in sorted({(i,s)for i,j,s,t in CHAIN}|{(j,t)for i,j,s,t in CHAIN}):
 hi,lo=bounds[k],bounds[k+1];a=lo+1 if hi is None else hi-1 if lo is None else (lo+hi)/2
 assert (lo is None or lo<a) and (hi is None or a<hi)
 qsign=1-2*orient
 rows=[(F(1),x,y,qsign*(a*x*x+y*y))for x,y in P]+[(F(0),F(0),F(0),F(1))]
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
 bank[k,orient]=dict(lo=lo,hi=hi,a=a,fam=fam,rows=rows)
 print('CHAMBER',k,orient,'cap',len(fam),'positive_rays_verified',sum(len(x)for x in fam.values()),flush=True)

def absinterval(row,sx):
 a,b=row['lo'],row['hi']
 if sx==1:return(max(a,F(0)) if a is not None else F(0),b)
 return(max(-b,F(0))if b is not None else F(0),-a if a is not None else None)
results=[]
for Q in CHAINS:
 current=F(Q['start']);links=[];totalw=0;totalfive=0
 for z in Q['chain']:
  i,j,s,t=map(int,z[2:]);A,B=bank[i,s],bank[j,t]
  assert s==0 and (t==0 if Q['name']=='ID-PD' else t==1)
  al,ah=absinterval(A,-1);bl,bh=absinterval(B,1 if t==0 else -1)
  assert al>=0 and bl>=0 and (ah is None or al<ah)and(bh is None or bl<bh)
  lo=F(0)if ah is None else bl/ah;hi=None if bh is None or al==0 else bh/al
  assert str(lo)==z[0] and str(hi)==z[1]
  assert lo<current and(hi is None or current<hi)
  assert lo.numerator*current.denominator<current.numerator*lo.denominator
  if hi is not None:assert current.numerator*hi.denominator<hi.numerator*current.denominator
  U=[(i,s,x)for x in A['fam']]+[(j,t,x)for x in B['fam']];covered=set();keep=[]
  while len(covered)<252:
   k,l,x=max(U,key=lambda z:sum(set(z[2])<=set(S0)for S0 in S if S0 not in covered));add={S0 for S0 in S if set(x)<=set(S0)}-covered;assert add;covered|=add;keep.append(dict(chamber=[k,l],triple=list(x),rays=bank[k,l]['fam'][x]));U.remove((k,l,x))
  assert len(covered)==252;totalw+=len(keep);totalfive+=252
  links.append(dict(chambers=[[i,s],[j,t]],lo=str(lo),hi=str(hi)if hi else None,witnesses=keep))
  print(Q['name'],'LINK',i,s,j,t,float(lo),float(hi)if hi else None,len(keep),flush=True)
  if hi is not None:current=hi
 assert F(links[-1]['hi'])>2
 print(Q['name'],'CHAIN_PASS',len(links),totalw,totalfive,flush=True);results.append(dict(name=Q['name'],start=Q['start'],chain=links))
print('CERT',json.dumps(dict(P=[list(map(str,p))for p in P],roots=len(roots),distinct_roots=len(R),results=results,chambers={str(k):dict(lo=str(q['lo'])if q['lo'] is not None else None,hi=str(q['hi'])if q['hi']is not None else None,representative=str(q['a']),cap_count=len(q['fam']))for k,q in bank.items()}),separators=(',',':')))
