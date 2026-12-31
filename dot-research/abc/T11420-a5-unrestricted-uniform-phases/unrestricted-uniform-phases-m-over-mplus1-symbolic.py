import sympy as S
b,x,v,u,s,k,c=S.symbols('b x v u s k c')
a=1-b; A=a-b; K=a*a+b*b; e0=a*K; P0=a*b*A; beta=2*b-3*K; r=a+x; G=r*r-e0; J=2*b*A+(2+b)*x-x*x
ps=lambda t:t**3+A*t*t-a*a*t
def z(n,f): 
 f=S.expand(f)
 assert f==0,(n,f)
 print(n,True)
z('P0',a*a-e0-P0)
z('row',ps(s+u)-ps(s)-ps(u)-s*u*(3*(s+u)+2*A))
z('half',2*ps(S.Rational(1,2))+(a-S.Rational(1,2))**2)
z('p expand',-ps(1-r)-(P0+(2*b-K)*x-(1+b)*x*x+x**3))
z('c identity',-ps(1-r)-beta*x-G+x*J)
z('cA positivity',(1-A)*G-x*J-(2*b*P0+2*b*x-(2-b)*x*x+x**3))
z('2G-aJ',2*G-a*J-x*(a*(2-b)+(2+a)*x))
z('2G-rJ',2*G-r*J-x*(2-5*b+5*b*b+A*x+x*x))
H=r*(-a*a-((1+k)-A)**2/4)-beta*x+(1+k)*e0
z('H formula',H-(2*a*A*x+k*(a*a*A-b*x)-r*k*k/4))
z('H capped',H.subs({x:-v,k:A})-A*(A*a*(a-S.Rational(1,4))-(7*a-3*b)*v/4))
z('H k0',S.together(H.subs({x:-v,k:2*v/a})-(2*a*b-a+v)*v*v/a**2).as_numer_denom()[0])
z('c star numerator',(-beta)-(3-8*b+6*b*b))
z('c star denominator',1-e0-b*(3-4*b+2*b*b))
D=3-4*b+2*b*b; N=3-8*b+6*b*b
z('c star relative',(N-A*D)-2*b*K)
z('q high',a*a-A-b*b)
# Exact coefficient certificates for all real 0<b<=1/3:
# b=1/(3+t), t>=0. Each listed rational numerator has nonnegative
# coefficients, and the polynomial is strictly positive if constant>0.
t=S.symbols('t', nonnegative=True)
def pos(name,expr,strict=False):
 f=S.factor(S.cancel(expr.subs(b,1/(3+t))));num,den=S.fraction(f)
 np=S.Poly(num,t);dp=S.Poly(den,t)
 assert all(c>=0 for c in np.all_coeffs()),(name,np)
 assert all(c>=0 for c in dp.all_coeffs()) and den.subs(t,0)>0,(name,dp)
 if strict: assert num.subs(t,0)>0,(name,np)
 print(name,np.all_coeffs(),dp.all_coeffs())
pos('a>=2/3',a-S.Rational(2,3))
pos('A>=1/3',A-S.Rational(1,3))
pos('K>=5/9',K-S.Rational(5,9))
pos('K<=1',1-K)
pos('e0>1/4',e0-S.Rational(1,4),True)
pos('sqrt(e0)/a>3/4',e0-S.Rational(9,16)*a*a,True)
z('bA upper exact square',S.Rational(1,8)-b*A-(4*b-1)**2/8)
pos('beta<0',-beta,True)
pos('positive x C0',a*a*(2-b)-b*A,True)
pos('positive x C1',a*(2+a)-(2+b)/2,True)
pos('positive x determinant constant',2-5*b+5*b*b,True)
pos('negative x J bound',2-S.Rational(4,3)-S.Rational(2,49),True)
pos('negative x drift lower',a*(S.Rational(2,3)-b)-S.Rational(2,9))
pos('negative x gain',(2*a-3*b),True)
pos('capped H positivity',A-S.Rational(1,4),True)
pos('high D lower',D-S.Rational(17,9))
pos('high D upper',3-D)
pos('high c denominator',D,True)
pos('high c numerator',N,True)
z('uniform defect',a*a-e0-a*b*A)
print('Done')

