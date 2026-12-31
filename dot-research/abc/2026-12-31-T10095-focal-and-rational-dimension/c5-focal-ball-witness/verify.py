import json,itertools as it,math
from fractions import Fraction as F
from pathlib import Path
D=json.loads(Path(__file__).with_name('cert.json').read_text()); D['certs']=[D['certs']]*3; D['cones']=[[-1,1,0,0,0],[1,1,0,0,0],[0,1,0,0,0]]
P=[tuple(F(x,D['den'])for x in q)for q in D['Q']]
# Representative K signs; u=x/s1, v=y/s2
cases=[(4,1,2,1),(4,-1,2,1),(1,0,1,1)]
def detsign(M):
 A=[]
 for row in M:
  den=math.lcm(*(x.denominator for x in map(F,row)))
  A.append([int(F(x)*den)for x in row])
 n=len(A);sg=1;prev=1
 for i in range(n-1):
  if not A[i][i]:
   j=next((j for j in range(i+1,n)if A[j][i]),None)
   if j is None:return 0
   A[i],A[j]=A[j],A[i];sg=-sg
  a=A[i][i]
  for j in range(i+1,n):
   for l in range(i+1,n):
    x=A[j][l]*a-A[j][i]*A[i][l];assert x%prev==0;A[j][l]=x//prev
  for j in range(i+1,n):A[j][i]=0
  prev=a
 z=sg*A[-1][-1];return (z>0)-(z<0)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
for n in (10000,):
 h=F(1,n);ok=True;rows=[];minmargin=None
 for j,(k1,k2,s1,s2) in enumerate(cases):
  V=[(x/s1,y/s2)for x,y in P]
  Q=[F(k1,2)*u*u+F(k2,2)*v*v for u,v in V]
  stock=[(h*u,h*v,h*h*q)for (u,v),q in zip(V,Q)]
  v0=[(F(1),u,v,q,u*u+v*v)for (u,v),q in zip(V,Q)]
  vh=[(F(1),u,v,q,u*u+v*v+h*h*q*q)for (u,v),q in zip(V,Q)]
  e5=(F(0),F(0),F(0),F(0),F(1));v0.append(e5);vh.append(e5)
  minorcount=0
  for I in it.combinations(range(11),5):
   a=detsign([v0[i]for i in I]);b=detsign([vh[i]for i in I]);minorcount+=1
   if not a or b!=a:ok=False;break
  if not ok:break
  caps=[]
  for T,c in D['certs'][j]:
   a,b,ellx,elly,gamma=c
   A=a*s1*s1;B=b*s2*s2;lx=ellx*s1;ly=elly*s2
   lam=F(k1*B-k2*A,k1-k2);mu=F(2*(A-B),k1-k2)
   assert lam>0
   center=(-h*lx/(2*lam),-h*ly/(2*lam),-mu/(2*lam))
   R2=dot(center,center)-h*h*gamma/lam
   assert R2>0
   z=[dot(tuple(x-y for x,y in zip(p,center)),tuple(x-y for x,y in zip(p,center)))-R2 for p in stock]
   if any(v>=0 if i in T else v<=0 for i,v in enumerate(z)):ok=False;break
   minm=min(abs(t)*lam/(h*h) for t in z);minmargin=minm if minmargin is None else min(minmargin,minm)
   caps.append(tuple(T))
  if not ok:break
  assert all(any(set(t)<=set(S)for t in caps)for S in it.combinations(range(10),5))
  rows.append(dict(K=[k1,k2],stock=[list(map(str,p))for p in stock],minors=minorcount,cap_ball_count=len(caps),five_checks=252))
 if ok:
  print('PASS',n,'minmargin',str(minmargin),json.dumps(rows,separators=(',',':')),flush=True);break
else:raise RuntimeError('no h')
