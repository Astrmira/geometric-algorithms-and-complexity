from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import catalogue,dot,row,mask
from circuits import verify
from paired import balanced
import json
D=Path(__file__).parent
def invert(p):
 q=dot(p,p);assert q>0
 return [x/q for x in p]
def pivot(A,radial):
 E=sorted(((a[i]*a[i+1]if radial else a[i]+a[i+1]),j,i)for j,a in enumerate(A)for i in range(len(a)-1));p=[0]*len(A)
 assert len(E)>=8
 for _,j,i in E[:6]:assert p[j]==i;p[j]+=1
 N=[];F0=[];G=[];k=0;T=E[5][0]
 for j,a in enumerate(A):
  g=p[j];G.append(k+g)
  for i,t in enumerate(a):
   if i<g:assert (t*a[g]if radial else t+a[g])<=T;N.append(k+i)
   if i>g:assert (t*a[g]if radial else t+a[g])>=T;F0.append(k+i)
  k+=len(a)
 assert len(N)==6 and len(F0)>=2
 return N,F0,G,T
def actual(P,S):
 T,raw,W=catalogue(P);Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]]
 G,N=verify(Y,lastplus=False);assert T==set(G) and all(mask(Q)not in T for Q in C(S,3))
 return dict(traces=len(T),circuits=N,raw_scores=raw,protected_safe_five=S)
def one(radial):
 A=[[F(t)for t in a]for a in ([[-6,-1,4],[-7,3],[-4,7],[-5,9],[-3,6],[-2,8],[-1,11]] if not radial else [[1,2,5],[1,3],[2,7],[1,8],[2,5],[3,9],[1,11]])]
 n=sum(map(len,A));r=len(A);assert n==15 and r==7
 Y=[];sphere=[];Q=[F(3),F(4),F(5)]
 for j,a in enumerate(A):
  if radial:
   t=F(j+1,9);s=F((j*j+1)%9-4,7);q=1+t*t+s*s
   u=[2*t/q,2*s/q,(1-t*t-s*s)/q];assert dot(u,u)==1
   off=[x-dot(Q,u)*z for x,z in zip(Q,u)];Y0=[[x+t*z for x,z in zip(Q,u)]for t in a]
  else:u=[F(0),F(0),F(1)];off=[F(j+1),F((j*j+1)%7-3),F(0)];Y0=[[off[0],off[1],t]for t in a]
  b2=dot(off,off);assert b2>0
  h=[x/(2*b2)for x in off];assert dot(h,u)==0
  # The inverse of the line is a circle in span(h,u), centered h, through O.
  for y in Y0:
   x=invert(y);assert dot(x,x)==2*dot(h,x)
   assert all(x[k]==dot(x,u)*u[k]+dot(x,h)/dot(h,h)*h[k]for k in range(3))
   if radial:P0=invert(Q);assert dot(P0,P0)==2*dot(h,P0)
  sphere.append([str(x)for x in h]);Y+=Y0
 P=[invert(y)for y in Y]+[[F(0)]*3];assert len(set(map(tuple,P)))==16
 N,F0,G,T=pivot(A,radial)
 # In the radial case the balanced bank lies on actual shifted rays with center Q,
 # but affine dependence and fixed quadratic height are translation invariant.
 q,B=balanced(Y,tuple(N));S=tuple(sorted(q+tuple(F0[:2])))
 U=actual(Y,S);X=actual(P,S)
 return dict(radial_image=radial,image_N=15,circle_count=7,circle_centers=sphere,apex=len(P)-1,shared_virtual_second_point=list(map(str,invert(Q)))if radial else None,Y=[[str(x)for x in p]for p in Y],P=[[str(x)for x in p]for p in P],pivot_cut=str(T),near=N,far=F0,guards=G,balanced=B,image=U,original=X)
if __name__=='__main__':
 a=[]
 for radial in (False,True):
  z=one(radial);a.append(z);print(radial,z['image'],z['original'],flush=True)
 (D/'replay.json').write_text(json.dumps(a,indent=2,sort_keys=True))
