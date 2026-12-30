#!/usr/bin/env python3
from fractions import Fraction as F

def trim(a):
 a=list(a)
 while a and not a[-1]:a.pop()
 return a
def der(a):return trim([i*x for i,x in enumerate(a) if i])
def rem(a,b):
 a=trim(a);b=trim(b)
 while a and len(a)>=len(b):
  c=a[-1]/b[-1];q=len(a)-len(b)
  for i,x in enumerate(b):a[i+q]-=c*x
  a=trim(a)
 return a
def sgn(x):return (x>0)-(x<0)
def variation(S):return sum(a!=b for a,b in zip(S,S[1:]))
def count(a):
 a=trim(a);b=der(a)
 if not a or len(a)==1:return 0
 S=[a,b]
 while b:
  c=trim([-z for z in rem(a,b)])
  if not c:break
  # Positive rescaling does not change signs; keep exact arithmetic moderate.
  c=[z/abs(c[-1]) for z in c]
  S.append(c);a,b=b,c
 S=[p for p in S if p]
 neg=[sgn(p[-1])*(-1)**(len(p)-1) for p in S];pos=[sgn(p[-1]) for p in S]
 return variation(neg)-variation(pos)

from mpmath import mp
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mv(L,v):return tuple(dot(row,v) for row in L)
def mm(A,B):return tuple(tuple(dot(a,b) for b in zip(*B)) for a in A)
def tr(A):return tuple(zip(*A))
def det(A):return A[0][0]*A[1][1]-A[0][1]*A[1][0]
def rot(t):return (((1-t*t)/(1+t*t),-2*t/(1+t*t)),(2*t/(1+t*t),(1-t*t)/(1+t*t)))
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
def circ_count(c):
 assert any(c)
 return count(c)+int(not c[-1])
def geocompare(L,S,h):
 x,y=h
 # Actual transformed rotated ellipse boundary as L(cosθ,sinθ)+h.
 # Multiply the circle equation by (1+t²)^2, t=tan(θ/2).
 den=[F(1),F(0),F(1)];co=[F(1),F(0),F(-1)];si=[F(0),F(2)]
 X=pa(pa(ps(co,L[0][0]),ps(si,L[0][1])),ps(den,x))
 Y=pa(pa(ps(co,L[1][0]),ps(si,L[1][1])),ps(den,y))
 D=pa(pa(px(X,X),px(Y,Y)),ps(px(den,den),-1))
 # Common support lines: 1-h.n = sqrt(n^T S n), with positive
 # left side because ||h||<1. Squared equation has exactly these zeros.
 Z=pa(den,ps(pa(ps(co,x),ps(si,y)),-1))
 G=pa(px(Z,Z),ps(pa(pa(ps(px(co,co),S[0][0]),ps(px(co,si),2*S[0][1])),ps(px(si,si),S[1][1])),-1))
 return circ_count(D),circ_count(G)
mp.dps=50
tot=roots=0
for A,B in ((F(2),F(1)),(F(7,3),F(3,2)),(F(101,100),F(1))):
 kap=A/B
 delta=kap-1/kap
 for u in (F(1,20),F(1,80),F(1,320)):
  M=rot(u);sn=M[1][0];cs=M[0][0]
  T=((1/A,F(0)),(F(0),1/B));D=((A,F(0)),(F(0),B))
  L=mm(mm(T,M),D);S=mm(L,tr(L))
  assert det(S)==1 and sum((S[0][0],S[1][1]))==2+delta*delta*sn*sn
  H=delta*abs(sn)
  # translations around the origin, small enough to retain common interior.
  D0=min(F(1,4),H)
  hist={}
  for i in range(-8,9):
   for j in range(-8,9):
    h=(D0*F(2*i+1,20),D0*F(2*j+1,20))
    assert dot(h,h)<1
    a,b=geocompare(L,S,h)
    assert a==b
    hist[a]=hist.get(a,0)+1;tot+=1
  a,b=geocompare(L,S,(F(0),F(0)));assert a==b==4;roots+=1
  # Exact relationship to generalized reciprocal semiaxes; numeric
  # perimeter values are illustration only, analytic expansion proof separate.
  kap0=mp.mpf(kap.numerator)/kap.denominator
  sn0=mp.mpf(sn.numerator)/sn.denominator
  t=mp.asinh((kap0-1/kap0)*abs(sn0)/2)
  p=mp.exp(-t);q=mp.exp(t)
  P=4*q*mp.ellipe(1-(p/q)**2)
  exact_expr=(P-2*mp.pi)
  ratio=exact_expr/((kap0-1/kap0)**2*sn0**2)
  assert abs(ratio-mp.pi*3/8)<mp.mpf('0.01')
  print("fixed physical axes",A,B,"rotation half parameter",u,"exact generalized trace",S[0][0]+S[1][1],"actual/support root counts",hist,"A4/(ab delta² sin²) numeric",mp.nstr(ratio,14),flush=True)
print("exact off-axis physical vs support quartic comparisons",tot,"strict four-root center controls",roots,"limit 3pi/8",mp.nstr(3*mp.pi/8,14))
print("PASS arbitrary rotated ellipse generalized normalization and rotation area controls")
