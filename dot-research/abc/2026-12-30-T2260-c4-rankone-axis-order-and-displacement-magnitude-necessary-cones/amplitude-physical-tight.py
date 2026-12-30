from axis_order_cone import *
from joint_axis_order import joint_cases
from amplitude_axis_order import amplitude_cases,bank,universal,choose,verify_cover
from fractions import Fraction as F
from random import Random
from pathlib import Path
import json
# Self-contained outward rational angle arithmetic (Machin + alternating atan).
def short_atan(t):
 t=F(t);assert 0<=t<=F(1,2);a=sum((-1)**j*t**(2*j+1)/F(2*j+1) for j in range(32));return a,a+t**65/65
p,q=short_atan(F(1,5));r,s=short_atan(F(1,239));PI=(16*p-4*s,16*q-4*r);assert F(314159,100000)<PI[0]<PI[1]<F(314160,100000)
def atan_bound(x):
 x=F(x)
 if x<0:a,b=atan_bound(-x);return -b,-a
 if x>1:a,b=atan_bound(1/x);return PI[0]/2-b,PI[1]/2-a
 if x>F(1,2):a,b=atan_bound((1-x)/(1+x));return PI[0]/4-b,PI[1]/4-a
 return short_atan(x)
def angle(x):
 a,b=atan_bound(x);v=[u/p for u in (a,b) for p in PI];M=10**60;return F((min(v)*M).__floor__(),M),F((max(v)*M).__ceil__(),M)
def add(A,B):return A[0]+B[0],A[1]+B[1]
def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
def val(z,T,D,U):
 t,i,j,a,p,q=z
 if t:return -j*D[i]
 return T[i]-T[j]+(p*D[i]+q*D[j])/U-F(a,2)
def val_interval(z,T,D,U):
 t,i,j,a,p,q=z
 if t:return mul(D[i],-j)
 return add(add(T[i],mul(T[j],-1)),add(mul(add(mul(D[i],p),mul(D[j],q)),1/U),(F(-a,2),F(-a,2))))
# Actual reciprocal K8 stock, normalized to the pinned chart. Exact same physical source as prior control.
P=[[-113282224,2000000000],[-604399195,518132519],[-147215600,421865435],[1955653045,606165410],[-272433342,-193925224],[-845566823,158284493],[-80646699,-2000000000],[-1715762869,552216277]];Z=[3,0,6,2,4,1,5,7];P=[P[i] for i in Z]
sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);dot=lambda a,b:a[0]*b[0]+a[1]*b[1];cr=lambda a,b:a[0]*b[1]-a[1]*b[0];sign=lambda x:1 if x>0 else -1 if x<0 else 0
w=30328992650626643;e=7;b=1;v=sub(P[E[e][1]],P[E[e][0]]);u=(v[1],-v[0]);Q0=[(dot(p,u),dot(p,v)) for p in P];assert sum((cr(sub(Q0[b],Q0[a]),sub(Q0[c],Q0[a]))>0)<<k for k,(a,b,c) in enumerate(T))==w
Dx,Dy,_=determinants(w)
def det4(w,zz):
 a,b,c,d=w;U,V,W=(sub(Q0[i],Q0[d]) for i in (a,b,c));x,y,z=(zz[i]-zz[d] for i in (a,b,c));return cr(U,V)*z+cr(V,W)*x+cr(W,U)*y
D0={q:sign(det4(q,[p[0]**2 for p in P])) for q in Q}
coords=P if D0==Dx else [(p[1],-p[0]) for p in P]
r=F(7);RH=F(7001,1000);U=RH-1/RH;assert all(sign(det4(q,[r*r*x*x+y*y for x,y in coords]))==Dx[q] and sign(det4(q,[x*x+r*r*y*y for x,y in coords]))==Dy[q] for q in Q)
TB=[];DB=[]
for i,j in E:
 a,b0=sub(Q0[j],Q0[i]);assert a>=0
 TB.append((F(int(b0>0)),)*2 if a==0 else add((F(1,2),)*2,angle(F(b0,a))))
 A,B=sub(coords[j],coords[i]);dp=(r*A,B);dm=(A,r*B);c,d=cr(dm,dp),dot(dm,dp);assert c*d!=0 and d>0;DB.append(angle(F(c,d)))
TB.append((F(0),)*2);DB.append((F(0),)*2)
R=amplitude_cases(w,e,b);good=[rr for rr in R if all(val_interval(z,TB,DB,U)[1]<=0 for z in rr)];assert good
assert all(val_interval(z,TB,DB,U)[1]<0 for z in universal(w,e,b))
# All angular signs and quantitative rows of a real case, checked with rational intervals.
print('actual K8 reciprocal endpoints, exact angle intervals: retained cases',len(good),'rows in first',len(good[0]),'common rows',len(universal(w,e,b)),'PASS',flush=True)
print("tight actual reciprocal parameter r=7 RH=7001/1000 PASS")
