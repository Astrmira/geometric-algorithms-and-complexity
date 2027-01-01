#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
import random,json
def norm(p):return sum(x*x for x in p)
def rot_xy(p,e):
 c=(1-e*e)/(1+e*e);s=2*e/(1+e*e);return (c*p[0]-s*p[1],s*p[0]+c*p[1],p[2])
def rot_yz(p,e):
 c=(1-e*e)/(1+e*e);s=2*e/(1+e*e);return (p[0],c*p[1]-s*p[2],s*p[1]+c*p[2])
def sphere(ct,st,t,s,i,j):
 a=(t[i]+t[i+1])/2;b=(s[j]+s[j+1])/2
 c=(a,(b-a*ct)/st,(1+t[i]*t[i+1]-s[j]*s[j+1])/2)
 rho=norm(c)-t[i]*t[i+1];return c,rho
def Ppow(p,center,rho):return norm(tuple(a-b for a,b in zip(p,center)))-rho
def limpow(ct,st,t,s,p):
 x,y,z=p;return (1-z)*t*t+z*s*s-2*(x-y*ct/st)*t-2*y*s/st+norm(p)-z
def control(ct,st,n,rng):
 # fixed compact old parameters; nonuniform quasiuniform rational meshes.
 t=[-1+F(2*i,n-1)+F(rng.randrange(-15,16),100*n) for i in range(n)]
 s=[-1+F(2*i,n-1)+F(rng.randrange(-15,16),100*n) for i in range(n)]
 assert t==sorted(t) and s==sorted(s)
 A=[(v,F(0),F(0)) for v in t];B=[(v*ct,v*st,F(1)) for v in s]
 extras=[];tags=[];generated_from=[]
 for k in range(3*n):
  i=rng.randrange(n-1);j=rng.randrange(n-1);center,rho=sphere(ct,st,t,s,i,j)
  p0=A[i] if k%3==0 else B[j] if k%3==1 else (A[i] if rng.randrange(2) else B[j])
  v=tuple(x-y for x,y in zip(p0,center))
  if k%3!=2:
   a=F(rng.choice([-2,-1,1,2]),n*n)
   w=(rot_xy if rng.randrange(2) else rot_yz)(v,a)
   p=tuple(x+y for x,y in zip(center,w))
   tag="nearA" if k%3==0 else "nearB"
  else:
   w=tuple(F(rng.randrange(-3,4)) for _ in range(3))
   if not norm(w):w=(F(1),F(0),F(0))
   fac=2*sum(x*y for x,y in zip(v,w))/norm(w)
   p=tuple(x-fac*y for x,y in zip(p0,w));tag="far-generator"
  if p in A or p in B or p in extras:continue
  assert Ppow(p,center,rho)==0
  extras.append(p);tags.append(tag);generated_from.append((i,j))
 N=n-1;tm=[(t[i]+t[i+1])/2 for i in range(N)];sm=[(s[i]+s[i+1])/2 for i in range(N)]
 h=max([t[i+1]-t[i] for i in range(N)]+[s[j+1]-s[j] for j in range(N)])
 R=2*max([F(1)]+[abs(x) for p in A+B+extras for x in p])
 U=max([abs(x) for x in tm+sm]+[F(1)])
 Lip=max(2*R+2*U,2*R+2*(abs(ct)+1)*U/st,2*R+1+2*U*U)
 W=(1+2*R)*h*h/4
 powers=[];zero=[[] for p in extras];target=[];discard=0;near_tests=0
 for i in range(N):
  for j in range(N):
   center,rho=sphere(ct,st,t,s,i,j)
   q=[Ppow(p,center,rho) for p in extras];powers.append(q)
   for k,v in enumerate(q):
    x,y,z=extras[k];assert v==limpow(ct,st,tm[i],sm[j],extras[k])-((1-z)*(t[i+1]-t[i])**2+z*(s[j+1]-s[j])**2)/4
    if v:continue
    zero[k].append((i,j))
    beta=x*ct+y*st
    da=abs(y)+abs(z);db=abs(x-ct*beta)+abs(y-st*beta)+abs(z-1)
    assert (tm[i]-x)**2<=Lip*da+W
    assert (sm[j]-beta)**2<=Lip*db+W
    near_tests+=2
   if any(v<0 for v in q):discard+=1
   elif any(v==0 for v in q):target.append((i,j))
 rows=[]
 for k,p in enumerate(extras):
  x,y,z=p;beta=x*ct+y*st
  da=abs(y)+abs(z);db=abs(x-ct*beta)+abs(y-st*beta)+abs(z-1)
  if z==0 and y==0:assert not zero[k]
  if z==1 and x-y*ct/st==0:assert not zero[k]
  assert all(sum(i==ii for i,j in zero[k])<=2 for ii in range(N))
  assert all(sum(j==jj for i,j in zero[k])<=2 for jj in range(N))
  localA=sum((v-x)**2<=Lip*da+W for v in tm)
  localB=sum((v-beta)**2<=Lip*db+W for v in sm)
  assert len(zero[k])<=2*min(localA,localB)
  rows.append(dict(p=list(map(str,p)),tag=tags[k],generated=generated_from[k],zeros=zero[k],dist1A=str(da),dist1B=str(db),row_window=localA,col_window=localB))
 return dict(n=n,angle=[str(ct),str(st)],t=list(map(str,t)),s=list(map(str,s)),h=str(h),lip=str(Lip),W=str(W),extras=len(extras),cells=N*N,discarded=discard,retained_enriched=len(target),enriched=target,zero_incidences=sum(map(len,zero)),power_checks=N*N*len(extras),near_window_tests=near_tests,rows=rows)
def run():
 rng=random.Random(193817)
 out=[control(ct,st,n,rng) for ct,st in [(F(0),F(1)),(F(3,5),F(4,5)),(F(-5,13),F(12,13))] for n in (7,11,17)]
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('extras','cells','discarded','retained_enriched','zero_incidences','power_checks','near_window_tests')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

