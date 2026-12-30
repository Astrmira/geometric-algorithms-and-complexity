#!/usr/bin/env python3
"""Exact rational controls for C7 paired double-guard replacement.

Checks all strict sign estimates and brackets certifying a real algebraic
solution of the continuous one-variable width matching equation per child.
This is not a numerical approximate-root certificate.
"""
from fractions import Fraction as F
from math import comb
import json,hashlib
def add(a,b):
 n=max(len(a),len(b));return [(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(n)]
def scale(a,s):return [x*s for x in a]
def sub(a,b):return add(a,scale(b,-1))
def mul(a,b):
 x=[F(0)]*(len(a)+len(b)-1)
 for i,v in enumerate(a):
  for j,w in enumerate(b):x[i+j]+=v*w
 return x
def ev(a,t):
 z=F(0)
 for v in reversed(a):z=z*t+v
 return z
def compose(a,r,s):
 p=[F(0)]
 for v in reversed(a):p=add(mul(p,[r,s]),[v])
 while len(p)>1 and p[-1]==0:p.pop()
 return p
def deriv(a):return [j*a[j] for j in range(1,len(a))] or [F(0)]
def interp(T,V):
 p=[F(0)]
 for i,t in enumerate(T):
  q=[F(1)];d=F(1)
  for j,u in enumerate(T):
   if i!=j:q=mul(q,[-u,F(1)]);d*=t-u
  p=add(p,scale(q,V[i]/d))
 return p
def imul(a,b):
 vals=[x*y for x in a for y in b];return min(vals),max(vals)
def iev(p,I):
 a=(F(0),F(0))
 for v in reversed(p):
  a=imul(a,I);a=(a[0]+v,a[1]+v)
 return a
def posbern(p,a,b):
 q=compose(p,a,b-a);n=len(q)-1
 v=[sum(q[j]*F(comb(k,j),comb(n,j)) for j in range(k+1)) for k in range(n+1)]
 assert min(v)>0,(p,a,b)
 return len(v)
def interval_distance(a,b):
 return max(F(0),a[0]-b[1],b[0]-a[1])
def model(m):
 h=F(1,100*(m+1));r=2*h;rho=h;ell=2*h;eta=h/100
 delta=F(1,10**17*(m+1)**6);eps=10**6*delta
 A=[F(0)];L=[F(0),F(0),F(1),F(-1)];R=[F(0),F(-1),F(2),F(-1)]
 D=add(add(L,R),[delta/2])
 B=[2*delta**2,delta*ell,-delta*ell]
 E=add(D,[(3-F(3,4)*ell)*delta**2,-delta*ell,delta*ell])
 return h,r,rho,ell,eta,delta,eps,A,D,B,E
def child(x,y,M,derivatives=False):
 h,r,rho,ell,eta,delta,eps,A,D,B,E=M
 T=[delta*(x-r),delta*(x+r),1+delta*(y-r),1+delta*(y+r)]
 V=[F(0),F(0),ev(D,T[2]),ev(D,T[3])]
 P=interp(T,V)
 f=[scale(compose(sub(P,G),base,delta),1/delta**2) for G,base in [(B,F(0)),(E,F(1))]]
 if not derivatives:return f
 DP=deriv(P);DD=deriv(D)
 Py=interp(T,[F(0),F(0),delta*(ev(DD,T[2])-ev(DP,T[2])),delta*(ev(DD,T[3])-ev(DP,T[3]))])
 fyp=[scale(compose(Py,base,delta),1/delta**2) for base in [F(0),F(1)]]
 err=[fyp[0],sub(fyp[1],[2*y,F(-2)])]
 for e in err:
  for j in range(2):
   assert sum(abs(a)*2**k for k,a in enumerate(e))<eps
   e=deriv(e)
 return f
def offset_interval(f,center,r,eps,noff,bits):
 lo=center-eps;hi=center+eps
 def chord(z):return ev(f,z+r)-ev(f,z-r)
 assert chord(lo)<0<chord(hi)
 for _ in range(bits):
  mid=(lo+hi)/2;q=chord(mid)
  if q==0:lo=hi=mid;break
  if q<0:lo=mid
  else:hi=mid
 a=iev(f,(lo-r,hi-r));b=iev(f,(lo+r,hi+r))
 return noff-(a[1]+b[1])/2,noff-(a[0]+b[0])/2
def diff_interval(x,y,M,bits):
 h,r,rho,ell,eta,delta,eps,*_=M
 L,R=child(x,y,M)
 a,b=offset_interval(L,x+rho,r,eps,-3,bits)
 c,d=offset_interval(R,y+rho,r,eps,-4,bits)
 return a-d,b-c
def sign_interval(I):
 a,b=I
 if a>0:return 1
 if b<0:return -1
 if a==b==0:return 0
 return None
def one(m):
 M=model(m);h,r,rho,ell,eta,delta,eps,*_=M
 roots=[];deriv_controls=sign_controls=0;maxbits=0
 for i in range(1,m+1):
  x=10*h*i;Y=x+F(3,4);lo=Y-eta;hi=Y+eta
  for y in [lo,Y,hi]:child(x,y,M,True);deriv_controls+=4
  assert sign_interval(diff_interval(x,lo,M,8))==1
  assert sign_interval(diff_interval(x,hi,M,8))==-1
  sign_controls+=2
  for _ in range(24):
   a=(2*lo+hi)/3;b=(lo+2*hi)/3
   bits=8
   while True:
    sa=sign_interval(diff_interval(x,a,M,bits));sb=sign_interval(diff_interval(x,b,M,bits))
    if sa is not None or sb is not None:break
    bits*=2
    assert bits<=128
   maxbits=max(maxbits,bits)
   assert not (sa==-1 and sb==1)
   if sa==0:lo=hi=a;break
   if sb==0:lo=hi=b;break
   if sa==-1:hi=a;sign_controls+=1
   elif sb==1:lo=b;sign_controls+=1
   else:
    if sa==1:lo=a;sign_controls+=1
    if sb==-1:hi=b;sign_controls+=1
   assert hi-lo<=2*eta*F(2,3)**(_+1)
  # Final exact isolating bracket, signs preserved by all updates:
  if hi>lo:
   bits=maxbits
   while True:
    a=sign_interval(diff_interval(x,lo,M,bits));b=sign_interval(diff_interval(x,hi,M,bits))
    if a==1 and b==-1:break
    bits*=2;assert bits<=128
   sign_controls+=2
  roots.append([str(lo),str(hi)])
 return dict(m=m,N=m+4,roots=m,derivative_controls=deriv_controls,strict_IVT_signs=sign_controls,max_center_bisection_bits=maxbits,max_final_relative_bracket=str(max((F(b)-F(a))/(2*eta) for a,b in roots)),first_bracket=roots[0],last_bracket=roots[-1])
if __name__=='__main__':
 H=hashlib.sha256();total={}
 for m in [1,4,8,16]:
  d=one(m);s=json.dumps(d);print(s);H.update(s.encode())
  for k in ['roots','derivative_controls','strict_IVT_signs']:total[k]=total.get(k,0)+d[k]
 print(json.dumps(dict(banks=4,**total,sha256=H.hexdigest())))
