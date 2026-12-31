from fractions import Fraction as F
from itertools import combinations as C, permutations
import json
D=json.loads("{\"P\":[[[[0,0,\"216\"],[1,0,\"-11\"]],[[0,0,\"500\"],[1,0,\"-10000000\"]]],[[[0,0,\"100\"]],[]],[[[0,0,\"-100\"]],[]],[[[0,0,\"-100\"],[2,0,\"-145\"]],[[3,1,\"-120\"]]],[[[0,0,\"178\"],[1,0,\"-67\"]],[[0,0,\"-400\"],[1,0,\"-10000000\"],[1,1,\"400/9\"]]],[[[0,0,\"-163\"],[1,0,\"35\"]],[[0,0,\"500\"],[1,0,\"-10000000\"],[1,1,\"2560/9\"]]],[[[0,0,\"100\"],[1,0,\"-144\"]],[[2,0,\"41089/145\"],[2,1,\"3456/29\"]]],[[[0,0,\"-100\"],[1,0,\"-72\"]],[[2,0,\"15919/41\"],[2,1,\"-7040/41\"]]],[[[0,0,\"100\"],[1,0,\"-62\"]],[[2,0,\"41089/145\"],[2,1,\"-19936/261\"]]],[[[0,0,\"250\"],[1,0,\"-30\"]],[[0,0,\"-400\"],[1,0,\"-10000000\"]]]],\"rb\":\"38313/4476200\",\"counts\":[25,30]}")
P=[tuple({(i,j):F(x)for i,j,x in q}for q in p)for p in D['P']]
def const(x):return {(0,0):F(x)}if x else {}
def add(a,b):
 z=a.copy()
 for k,x in b.items():z[k]=z.get(k,F(0))+x
 return {k:x for k,x in z.items()if x}
def scale(a,s):return {k:x*s for k,x in a.items()if x*s}
def mul(a,b):
 z={}
 for(i,j),x in a.items():
  for(k,l),y in b.items():z[i+k,j+l]=z.get((i+k,j+l),F(0))+x*y
 return {k:x for k,x in z.items()if x}
def det(M):
 n=len(M);z={}
 for p in permutations(range(n)):
  s=(-1)**sum(p[i]>p[j]for i in range(n)for j in range(i+1,n));q=const(s)
  for i,j in enumerate(p):q=mul(q,M[i][j])
  z=add(z,q)
 return z
def dot(a,b):
 z={}
 for x,y in zip(a,b):z=add(z,mul(x,y))
 return z
def sg(p):
 if not p:return 0
 return (p[min(p)]>0)-(p[min(p)]<0)
def rbound(p):
 k,l=min(p);c=p[k,l];tail=sum(abs(x)for(i,j),x in p.items()if i==k and j>l)
 return F(1)if not tail else min(F(1),abs(c)/(2*tail))
T=list(C(range(10),3));S=list(C(range(10),5));R4=list(C(range(11),4));R3=list(C(range(11),3));rb=F(1);banks=[];nminor=0
for j,c in enumerate(({(1,0):F(-8)},{(1,1):F(8)})):
 rows=[(const(1),x,y,add(mul(y,y),mul(c,mul(x,x))))for x,y in P]+[(const(0),const(0),const(0),const(1))]
 pols=[det([rows[i]for i in J])for J in R4];assert all(pols);nminor+=len(pols)
 rb=min(rb,*(rbound(p)for p in pols));rays=[]
 for J in R3:
  M=[rows[i]for i in J];V=[scale(det([[r[k]for k in range(4)if k!=i]for r in M]),(-1)**i)for i in range(4)]
  vals=[dot(V,r)for r in rows];assert all((not p)==(i in J)for i,p in enumerate(vals));rays.append((J,V,vals))
 fam={}
 for T0 in T:
  sig=[-1 if i in T0 else 1 for i in range(11)];good=[]
  for J,V,vals in rays:
   ss=[s*sg(p)for s,p in zip(sig,vals)]
   if min(ss)<0<max(ss):continue
   s=1 if max(ss)>0 else -1
   mask=sum(1<<i for i,x in enumerate(ss)if s*x>0);good.append((J,s,mask,V))
  mask=0
  for _,_,m,_ in good:mask|=m
  if mask!=2047:continue
  covered=0;take=[];W=[{}for _ in range(4)]
  while covered!=2047:
   J,s,m,V=max(good,key=lambda z:(z[2]&~covered).bit_count());assert m&~covered;covered|=m;take.append((J,s));W=[add(x,scale(y,s))for x,y in zip(W,V)]
  # For every fixed r<=rb and sufficiently small t, sum is strictly positive by nonnegative rays.
  powers=[scale(dot(W,row),s)for row,s in zip(rows,sig)];assert all(sg(p)>0 for p in powers)
  fam[T0]=dict(rays=[(list(J),s)for J,s in take],lead=[(list(min(p)),str(p[min(p)]))for p in powers])
 banks.append(fam)
print('BIVARIATE_MINOR_SIGNS',nminor,'family_counts',list(map(len,banks)),'rbound',rb,flush=True)
assert list(map(len,banks))==D['counts'] and rb==F(D['rb'])
assert all(any(set(t)<=set(s)for fam in banks for t in fam)for s in S)
U=[(j,t)for j,fam in enumerate(banks)for t in fam];covered=set();keep=[];nrays=0
while len(covered)<252:
 j,t=max(U,key=lambda z:sum(set(z[1])<=set(s)for s in S if s not in covered));add={s for s in S if set(t)<=set(s)}-covered;assert add;covered|=add
 keep.append(dict(branch=j,triple=list(t),**banks[j][t]));nrays+=len(banks[j][t]['rays']);U.remove((j,t))
assert all(any(set(w['triple'])<=set(s)for w in keep)for s in S)
print('BIVARIATE_WITNESS_PASS',len(keep),nrays,'positive_rows',11*len(keep),'five',252,'r0',rb,flush=True)
print('CERT',json.dumps(dict(input=D,witnesses=keep,rb=str(rb)),separators=(',',':')))
