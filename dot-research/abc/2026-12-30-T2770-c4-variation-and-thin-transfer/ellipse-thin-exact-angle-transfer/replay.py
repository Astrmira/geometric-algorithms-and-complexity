from fractions import Fraction as F
import sympy as sy
S=sy.sqrt
def simp(s):return sy.simplify(sy.expand(s))
def eq(A,B):return all(simp(a-b)==0 for a,b in zip(A,B))
def pos(x):z=simp(x);return z.is_positive is True or (z!=0 and bool(z>0))
def nonneg(x):return simp(x)==0 or pos(x)
def IE(k,t):
 z2=t*t*(t*t+1)/(k*k*(k*k+t*t));z=S(z2);return (z+S(z2+4))/2
checks=0;metric=0
for k,T in [(sy.Rational(1),sy.Rational(1)),(sy.Rational(2),sy.Rational(3)),(sy.Rational(100),sy.Rational(50)),(sy.Rational(1000),sy.Rational(300)),(sy.Rational(10**4),sy.Rational(500)),(sy.Rational(10**6),sy.Rational(5000))]:
 for i in range(-5,6):
  t=T*sy.Rational(i,5);c=1/S(1+(t/k)**2);v=(t/k)*c
  M=sy.Matrix([[c,v/k],[-k*v,c]]);S0=sy.Matrix([[1,0],[-t,1]])
  C=(S0*M.inv()).applyfunc(simp)
  assert eq(C,sy.Matrix([[c,-v/k],[0,1/c]])) and simp(C.det()-1)==0
  z2=simp(t*t*(t*t+1)/(k*k*(k*k+t*t)));G=C.T*C
  assert simp(sy.trace(G)-2-z2)==0 and simp(G.det()-1)==0
  l=IE(k,t);assert simp((l-1/l)**2-z2)==0 and nonneg(l-1)
  # Exact maximal singular squared eigenvalue root, no need for numerical matrix norm.
  assert simp(l**4-sy.trace(G)*l*l+1)==0
  assert nonneg((T*T+T)/(k*k)-(l-1))
  assert nonneg(IE(k,T)-l);checks+=7;metric+=1
 old=(T**3/3+2*T*T+T)/(k*k);new=(T*T+T)/(k*k)
 assert nonneg(old-new)
 exact=1/(2*IE(k,T)**2);prev=1/(2*(1+old)**2);simple=1/(2*(1+new)**2)
 assert nonneg(exact-simple) and nonneg(simple-prev)
 print('kappa',k,'actual shear T',T,'linear-angle lower',float(prev),'arctan simple lower',float(simple),'exact relative singular lower',float(exact),flush=True)
# Finite actual rational-angle mesh values are obtained by tan θ=t/k; above checks already construct true algebraic cos/sin.
for d in (sy.Rational(0),sy.Rational(1,100),sy.Rational(1),sy.Rational(5)):
 M=sy.Matrix([[1,0],[-d,1]]);l=(abs(d)+S(4+d*d))/2
 assert simp(l**4-sy.trace(M.T*M)*l*l+1)==0
print('actual algebraic angle/shear matrices',metric,'exact trace/cancellation/singular inequalities',checks,'finite mesh exact shear singular controls 4 PASS')
