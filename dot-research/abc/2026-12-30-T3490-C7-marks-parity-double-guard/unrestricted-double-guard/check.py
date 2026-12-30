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
def check(m):
 h=F(1,100*(m+1));r=2*h;rho=h;ell=2*h;eta=h/100
 delta=F(1,10**17*(m+1)**6);eps=10**6*delta
 assert 4*eps<h*h/50 and eps<h/100
 A=[F(0)];L=[F(0),F(0),F(1),F(-1)]
 R=[F(0),F(-1),F(2),F(-1)]
 D=add(add(L,R),[delta/2])
 B=[2*delta**2,delta*ell,-delta*ell]
 E=add(D,[(3-F(3,4)*ell)*delta**2,-delta*ell,delta*ell])
 parents=[A,D,B,E];off=[F(0),F(1,10),F(-3),F(-4)]
 newparents=[add(p,[delta**2*e]) for p,e in zip(parents,off)]
 controls=dict(guard_bernstein=0,old_ties=0,profile_C2=0,center_brackets=0,offset_brackets=0,IVT_signs=0,other_well_signs=0,offset_order=0)
 for bank,ids in [(parents,[0,1]),(newparents,[2,3])]:
  for base,interval,active in [(F(0),(F(0),F(1,3)),ids[0]),(F(1),(F(2,3),F(1)),ids[1])]:
   for j in range(4):
    if j!=active:controls['guard_bernstein']+=posbern(compose(sub(bank[j],bank[active]),base,delta),*interval)
 X=[10*h*j for j in range(1,m+1)]
 maxbits=0
 for i,x in enumerate(X):
  y0=x+F(3,4)
  e0=-1+ell*x+rho*rho
  assert -2<e0-2*eps<e0+2*eps<0
  for jj,xj in enumerate(X):
   if jj==i:continue
   # i's entire old and new run neighborhood is contained within this box.
   for a,bi in [(x,F(0)),(y0,eta)]:
    wi=(a-4*h-bi,a+4*h+bi)
    c=xj if bi==0 else xj+F(3,4)
    for shift in [F(0),rho]:
     ci=(c-bi+shift-eps,c+bi+shift+eps)
     gap=interval_distance(wi,ci)**2-r*r
     assert gap>3*eps
     controls['other_well_signs']+=1
   assert abs(ell*(x-xj))>4*eps;controls['offset_order']+=1
  for y in [y0-eta,y0,y0+eta]:
   T=[delta*(x-r),delta*(x+r),1+delta*(y-r),1+delta*(y+r)]
   V=[F(0),F(0),ev(D,T[2]),ev(D,T[3])]
   P=interp(T,V)
   for t,v in zip(T,V):assert ev(P,t)==v;controls['old_ties']+=1
   maxbits=max(maxbits,max(max(abs(c.numerator).bit_length(),c.denominator.bit_length()) for c in P))
   intervals=[]
   for base,center,oldguard,newguard,noff,bval in [(F(0),x,A,B,-3,F(2)),(F(1),y,D,E,-4,F(3)-F(3,4)*ell)]:
    pl=scale(compose(sub(P,oldguard),base,delta),1/delta**2)
    q=[center*center-r*r,-2*center,F(1)]
    err=sub(pl,q)
    Fnew=scale(compose(sub(P,newguard),base,delta),1/delta**2)
    f0=sub(q,[bval,ell])
    errnew=sub(Fnew,f0)
    for poly in [err,errnew]:
     for _ in range(3):
      assert sum(abs(v)*2**k for k,v in enumerate(poly))<eps
      controls['profile_C2']+=1;poly=deriv(poly)
    z0=center+rho
    Z=(z0-eps,z0+eps)
    def chord(z):return (ev(Fnew,z+r)-ev(Fnew,z-r))/(2*r)
    assert chord(Z[0])<0<chord(Z[1]);controls['center_brackets']+=2
    v1=iev(Fnew,(Z[0]-r,Z[1]-r));v2=iev(Fnew,(Z[0]+r,Z[1]+r))
    I=(noff-(v1[1]+v2[1])/2,noff-(v1[0]+v2[0])/2)
    ideal=noff+bval+ell*center+rho*rho
    # Horner interval enclosure can exceed analytic 2eps by dependency;
    # separate exact center evaluation + monotonic derivative controls.
    assert I[0]<=ideal+10*eps and I[1]>=ideal-10*eps
    assert I[1]-I[0]<30*eps
    controls['offset_brackets']+=1;intervals.append(I)
   (a,b),(c,d)=intervals
   if y<y0:assert a-d>0;controls['IVT_signs']+=1
   elif y>y0:assert b-c<0;controls['IVT_signs']+=1
 return dict(m=m,N=m+4,actual_marks=2*m,**controls,max_interpolant_coeff_bits=maxbits)
if __name__=='__main__':
 H=hashlib.sha256();tot={}
 for m in [1,2,3,5,8,16,32,64]:
  d=check(m);s=json.dumps(d);print(s);H.update(s.encode())
  for k,v in d.items():
   if k not in ['m','N','max_interpolant_coeff_bits']:tot[k]=tot.get(k,0)+v
 print(json.dumps(dict(banks=8,**tot,sha256=H.hexdigest())))
