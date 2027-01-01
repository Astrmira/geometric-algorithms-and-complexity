import json
from itertools import combinations
from fractions import Fraction as F
from collections import Counter
import sympy as sp
# Independent exact symbolic checks of Möbius half-angle and derivative.
r,t=sp.symbols('rho t', positive=True)
k=(1-r)/(1+r)
z=(1+sp.I*t)/(1-sp.I*t)
zp=(r-z)/(1-r*z)
tp=-k/t
assert sp.cancel(zp-(1+sp.I*tp)/(1-sp.I*tp))==0
angular_derivative=sp.diff(tp,t)*(1+t*t)/(1+tp*tp)
cos_theta=(1-t*t)/(1+t*t)
assert sp.cancel(angular_derivative-(1-r*r)/(1-2*r*cos_theta+r*r))==0
assert sp.cancel((angular_derivative-1)-2*r*(cos_theta-r)/(1-2*r*cos_theta+r*r))==0
# Abel kernel exact rational antiderivative after u=sin²θ, v=tanθ:
A,B,v=sp.symbols('A B v', positive=True)
anti=2/sp.sqrt(A*B)*sp.atan(v*sp.sqrt(B/A))
assert sp.simplify(sp.diff(anti,v)-2/(A+B*v*v))==0
assert sp.limit(anti,v,sp.oo)==sp.pi/sp.sqrt(A*B) and anti.subs(v,0)==0
# Circle-cap target exact symbolic trig at all widths in small regular n.
capchecks=0
for n in range(5,23):
 h=2*sp.pi/n
 mass=sp.simplify(n*2*(sp.pi/2-h)/sp.pi);assert mass==n-4
 for l in range(1,n//2+1):
  t0=sp.Rational(l,n);assert 0<t0<=sp.Rational(1,2)
  # Principal acos(cos(πt0))=πt0 on this proven exact domain.
  theta=sp.pi*t0
  got=sp.Max(0,sp.simplify(n*(theta-h)/sp.pi))
  assert got==max(0,l-2)
  capchecks+=1
# Tent slope identity and exact sign.
H,L=sp.symbols('H L', positive=True)
s=(L-1)/(H-L+1);B0=1+s
assert sp.cancel((B0-L)+s*(H-L))==0
assert sp.cancel((s-1)+(H-2*L+2)/(H-L+1))==0
# Symbolic telescoping of all cluster edges and of one-outlier cluster.
symchecks=0
for d in range(1,25):
 a=sp.symbols('a:'+str(2*d))
 forward=sum(a[i+d]-a[i] for i in range(d))
 backward=sum(a[i+d+1]-a[i] for i in range(d-1))
 assert sp.expand(forward-backward-a[d]+a[d-1])==0
 q=sp.symbols('b:'+str(2*d+1))
 assert sp.expand(sum(q[(i+d)%(2*d+1)]-q[i] for i in range(2*d+1)))==0
 symchecks+=2
# Exhaustive independent rational controls of all possible cluster/outlier
# combinatorial patterns in representative short windows, including l=m/2.
stats=Counter()
for d in range(1,5):
 L=2*d+4
 for n in [4*L-1,4*L]:
  H=F(n,2);s=F(L-1)/(H-L+1);A=1+s
  assert 0<s<1
  def lam(l):
   l%=n
   if l==0:return F(0)
   if 2*l>n:return -lam(n-l)
   return max(A-l,-s*(H-l))
  assert lam(2)==s-1<0
  assert all(lam(l)==A-l for l in range(1,L+1))
  assert all(lam(v)-lam(u)<=s*(v-u) for u in range(1,n) for v in range(u+1,n))
  def star(S):
   return sum(lam(S[(i+d)%len(S)]-a) for i,a in enumerate(S))
  for X in combinations(range(1,L+1),2*d):
   S=(0,)+X
   assert star(S)==A
   stats['all_cluster']+=1
  for X in combinations(range(1,L+1),2*d-1):
   S=(0,)+X
   if S[d]-S[d-1]!=1:continue
   for k in range(L+1,n):
    assert star(S+(k,))>=0
    stats['one_outlier']+=1
  stats['parameters']+=1
# Independently verify the contiguous-block counting implication in every
# possible (t,u,x) integer case with t<=100, x=1 or2, odd support.
bridges=0
for t in range(1,101):
 for u in range(t+1):
  for x in (1,2):
   C=t-1+x;s0=C+u
   if s0>=3 and s0%2:
    assert C>=(s0+1)//2
    bridges+=1
print(json.dumps({'symbolic_checks':{'mobius':3,'abel_primitive':3,'tent':2,'telescoping':symchecks},'exact_trig_cap_checks':capchecks,'rational_star_pattern_checks':dict(stats),'bridge_integer_cases':bridges},sort_keys=True))
