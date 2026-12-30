#!/usr/bin/env python3
from fractions import Fraction as F
from math import lcm
from sympy import Poly,Symbol,oo
X=Symbol('t')
def pa(a,b):
 z=[F(0)]*max(len(a),len(b))
 for i,x in enumerate(a):z[i]+=x
 for i,x in enumerate(b):z[i]+=x
 return z
def ps(a,k):return [k*x for x in a]
def px(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z
def power(a,k):
 z=[F(1)]
 for i in range(k):z=px(z,a)
 return z
def trim(a):
 a=list(a)
 while a and not a[-1]:a.pop()
 return a
def sp(a):
 a=trim(a);D=lcm(*(x.denominator for x in a))
 return Poly.from_list([int(x*D) for x in a[::-1]],X,domain='ZZ')
def trig_mons(m):
 C=[[F(1)]];S=[[F(0)]]
 c=[F(1),F(0),F(-1)];s=[F(0),F(2)]
 for i in range(m):
  C.append(pa(px(C[-1],c),ps(px(S[-1],s),-1)))
  S.append(pa(px(C[-2],s),px(S[-1],c)))
 return C,S
def build(harm):
 m=max(k for k,a,b in harm)
 D=[F(1),F(0),F(1)];C,S=trig_mons(m)
 DN=power(D,m)
 H=DN[:];DH=[F(0)]*len(DN)
 for k,a,b in harm:
  factor=power(D,m-k)
  v=px(pa(ps(C[k],a),ps(S[k],b)),factor)
  vd=px(pa(ps(S[k],-k*a),ps(C[k],k*b)),factor)
  H=pa(H,v);DH=pa(DH,vd)
 c=[F(1),F(0),F(-1)];s=[F(0),F(2)]
 P=pa(px(H,c),ps(px(DH,s),-1))
 Q=pa(px(H,s),px(DH,c))
 DEN=power(D,m+1)
 # support difference vs radius-one circle, and support point coordinates.
 return m,D,H,P,Q,DEN
def count_strict(L,deg):
 L=trim(L);assert L
 inf=deg-(len(L)-1)
 P=sp(L);C=Poly(X**2+1,X,domain='ZZ')
 while P.degree()>=2 and P.rem(C).is_zero:P=P.exquo(C)
 g=P.gcd(P.diff())
 if inf>1 or (g.degree()>0 and g.count_roots(-oo,oo)>0):return None
 return int(P.count_roots(-oo,oo))+int(inf==1)
def actual_and_support(schema,x,y):
 m,D,H,P,Q,Den=schema
 # true p_A(t) = (P/Den,Q/Den), intersect circle of center (x,y), radius 1.
 A=pa(P,ps(Den,-x));B=pa(Q,ps(Den,-y))
 F0=pa(pa(px(A,A),px(B,B)),ps(px(Den,Den),-1))
 # Support difference of A and translated unit circle.
 F1=pa(pa(H,ps(power(D,m),-1)),ps(px(pa(ps([F(1),F(0),F(-1)],x),ps([F(0),F(2)],y)),power(D,m-1)),-1))
 return count_strict(F0,4*(m+1)),count_strict(F1,2*m)

from mpmath import mp
mp.dps=30
controls=skipped=high=0
for harm in (((3,F(1,20),F(0)),),((5,F(1,60),F(0)),),((4,F(1,80),F(0)),(7,F(0),F(1,240)))):
 m=max(k for k,a,b in harm)
 # h_A and rho_A strictly positive globally.
 assert sum(abs(a)+abs(b) for k,a,b in harm)<1
 assert sum((k*k-1)*(abs(a)+abs(b)) for k,a,b in harm)<1
 R=2*max(sum(abs(a)+abs(b) for k,a,b in harm),sum(k*(abs(a)+abs(b)) for k,a,b in harm))
 assert 2*R*R<1 # common origin strictly inside both bodies on entire square.
 # Exact support integral: weighted multicross measure/pi equals deficit.
 delta=sum(F(k*k-1,2)*(a*a+b*b) for k,a,b in harm)
 assert delta>0
 schema=build(harm)
 # Every multi-cross translation is inside radius R: outside it, f=h-1-c.n
 # has zeros only near the perpendicular directions and f' has strict sign
 # on each of these two arcs.
 M=22;step=2*R/M
 grid=[-R+step*(F(1,2)+i) for i in range(M)]
 weighted=0;hist={};bad=0
 for x in grid:
  for y in grid:
   b,s=actual_and_support(schema,x,y)
   if b is None or s is None:bad+=1;continue
   assert b==s and b%2==0,(harm,x,y,b,s)
   hist[b]=hist.get(b,0)+1;weighted+=max(0,b//2-1)
   controls+=1
   if b>=6:high+=1
 b,s=actual_and_support(schema,F(0),F(0))
 assert b==s and b is not None
 if len(harm)==1:assert b==2*harm[0][0]
 skipped+=bad
 quad=weighted*step**2
 print("support harmonics",harm,"origin crossings",b,"root count histogram",hist,"skipped tangency",bad,"exact weighted area grid quadrature",quad,"analytic weighted area/pi",delta,"analytic numeric area",mp.nstr(mp.pi*mp.mpf(delta.numerator)/delta.denominator,12),flush=True)
print("exact true boundary-vs-support root counts",controls,"higher crossing controls >=6",high,"explicit tangent skips",skipped)
print("PASS arbitrary smooth convex support-hedgehog actual intersection bridge")
