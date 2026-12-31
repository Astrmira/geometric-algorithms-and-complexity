from fractions import Fraction as F
from itertools import combinations as C, permutations
import json
D=json.loads("{\"P\":[[[\"-5523805/19740241\",\"-131/500\"],[\"54684027567/9870120500\",\"1081/1000\"]],[[\"1\"],[\"0\"]],[[\"-1\"],[\"0\"]],[[\"-1\",\"0\",\"141/250\"],[\"0\",\"0\",\"123/250\"]],[[\"-384521/1632509\",\"-169/1000\"],[\"-252733859/40812725\",\"-361/500\"]],[[\"13472548/6994409\",\"-207/1000\"],[\"16823726983/3497204500\",\"-1103/1000\"]],[[\"1\",\"-130789/1000000\",\"-2643/1000\"],[\"0\",\"597/1000\",\"59/1000\"]],[[\"-1\",\"749673/1000000\",\"106/125\"],[\"0\",\"-279/1000\",\"133/500\"]],[[\"1\",\"787291/1000000\",\"-31/40\"],[\"0\",\"293/1000\",\"309/1000\"]],[[\"-2413819/1616561\",\"17/100\"],[\"-235575711/40414025\",\"469/1000\"]]],\"w\":[\"151/200\",\"82/125\"],\"counts\":[28,28]}")
P=[tuple(tuple(map(F,q))for q in p)for p in D['P']];w=tuple(map(F,D['w']))
cp=F(2687,1000);cm=F(-151,50)
for c,js in [(cp,(0,5)),(cm,(4,9))]:
 for i in js:
  x,y=(a[0]for a in P[i]);assert x*x+y*y-2*c*y==1
assert P[7][0][1]==-cp*P[7][1][1] and P[8][0][1]==cp*P[8][1][1]
assert P[6][0][1]-P[8][0][1]==cm*(P[6][1][1]-P[8][1][1])
def trim(x):
 x=list(x)
 while len(x)>1 and not x[-1]:x.pop()
 return tuple(x)
def add(a,b):return trim([(a[i]if i<len(a)else F(0))+(b[i]if i<len(b)else F(0))for i in range(max(len(a),len(b)))])
def scale(a,s):return trim([x*s for x in a])
def mul(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return trim(z)
def sgn(p):
 return next(((a>0)-(a<0)for a in p if a),0)
def order(p):return next((i for i,a in enumerate(p)if a),None)
def safe_radius(p):
 i=order(p)
 if i is None:return None
 tail=sum(map(abs,p[i+1:]))
 return F(1) if not tail else min(F(1),abs(p[i])/(2*tail))
def dot(a,b):
 z=(F(0),)
 for x,y in zip(a,b):z=add(z,mul(x,y))
 return z
def det(M):
 n=len(M);z=(F(0),)
 for p in permutations(range(n)):
  s=(-1)**sum(p[i]>p[j]for i in range(n)for j in range(i+1,n));q=(F(s),)
  for i,j in enumerate(p):q=mul(q,M[i][j])
  z=add(z,q)
 return z
T=list(C(range(10),3));FIVES=list(C(range(10),5));R4=list(C(range(11),4));R3=list(C(range(11),3))
bound=F(1);stats=[];caps=[];supports={};rowsbank=[];nray=0;nstrict=0
for j in (0,1):
 rows=[]
 for x,y in P:
  q=add(mul(x,x),mul(y,y));l=add(scale(x,w[0]),scale(y,w[1]))
  if j:q=add(q,(F(0),)+mul(l,l))
  rows.append(((F(1),),x,y,q))
 rows.append(((F(0),),(F(0),),(F(0),),(F(1),)));rowsbank.append(rows)
 vals=[det([rows[i]for i in J])for J in R4]
 assert all(sgn(p)for p in vals)
 bound=min(bound,*(safe_radius(p)for p in vals))
 hist={}
 for p in vals:hist[order(p)]=hist.get(order(p),0)+1
 stats.append(hist)
 ray=[]
 for J in R3:
  M=[rows[i]for i in J];v=tuple(scale(det([[r[k]for k in range(4)if k!=i]for r in M]),(-1)**i)for i in range(4))
  signs=[sgn(dot(v,r))for r in rows]
  assert all((signs[i]==0)==(i in J)for i in range(11))
  ray.append((J,v,signs))
 family=[]
 for t in T:
  sig=[-1 if i in t else 1 for i in range(11)];permitted=[]
  for J,v,ss in ray:
   a=[s*b for s,b in zip(sig,ss)]
   if min(a)<0<max(a):continue
   sign=1 if max(a)>0 else -1
   assert any(sign*x>0 for x in a)
   mask=sum(1<<i for i,x in enumerate(a)if sign*x>0)
   permitted.append((J,sign,mask))
  union=0
  for _,_,m in permitted:union|=m
  if union!=(1<<11)-1:continue
  family.append(t);covered=0;take=[]
  while covered!=(1<<11)-1:
   J,s,m=max(permitted,key=lambda z:(z[2]&~covered).bit_count());assert m&~covered;take.append((J,s));covered|=m
  supports[j,t]=take
 caps.append(family)
print('CHAMBER_FAMILIES',list(map(len,caps)),'min_exact_dominance_bound',str(bound),'float',float(bound),'hist',stats)
assert list(map(len,caps))==D['counts']
assert all(any(set(t)<=set(s)for fam in caps for t in fam)for s in FIVES)
# Choose short explicit subcover, verify each polynomial witness by summing rays; no need trust impossible-side combinatorics.
W=[(j,t)for j,fam in enumerate(caps)for t in fam];keep=[];covered=set()
while len(covered)<len(FIVES):
 j,t=max(W,key=lambda z:sum(set(z[1])<=set(s)for s in FIVES if s not in covered));addf={s for s in FIVES if set(t)<=set(s)}-covered;assert addf;covered|=addf;keep.append((j,t));W.remove((j,t))
cert=[]
for j,t in keep:
 rows=rowsbank[j];sig=[-1 if i in t else 1 for i in range(11)]
 vec=[(F(0),)]*4
 for J,s in supports[j,t]:
  M=[rows[i]for i in J]
  v=[scale(det([[r[k]for k in range(4)if k!=i]for r in M]),s*(-1)**i)for i in range(4)]
  for i,z in enumerate(v):vec[i]=add(vec[i],z)
  nray+=1
  for i,row in enumerate(rows):
   p=scale(dot(v,row),sig[i]);assert sgn(p)>=0
   if sgn(p):assert safe_radius(p)>=bound
 powers=[scale(dot(vec,r),s)for r,s in zip(rows,sig)]
 assert all(sgn(p)>0 for p in powers)
 bound=min(bound,*(safe_radius(p)for p in powers));nstrict+=len(powers)
 cert.append(dict(branch=j,triple=list(t),rays=[(list(J),s)for J,s in supports[j,t]],powers=[dict(order=order(p),lead=str(p[order(p)]))for p in powers]))
# choose a simple reciprocal bound by powers of 10
deg=0
while F(1,10**deg)>bound:deg+=1
eps=F(1,10**deg)
print('STRICT_POLYNOMIAL_WITNESSES',len(keep),'rays',nray,'positive_signs',nstrict,'eps0',str(eps),'rmax',str(1+eps*sum(a*a for a in w)))
assert all(any(set(t)<=set(s)for j,t in keep)for s in FIVES)
print('CERT',json.dumps(dict(P=D['P'],w=D['w'],counts=D['counts'],eps0=str(eps),dominance=str(bound),minor_order_hist=stats,cover=cert),separators=(',',':')))
