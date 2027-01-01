import sympy as S
import json
from fractions import Fraction as F
checks=0
def eq(a,b):
 global checks
 assert a==b,(a,b)
 checks+=1
def ge(a,b):
 global checks
 assert a>=b,(a,b)
 checks+=1
def gt(a,b):
 global checks
 assert a>b,(a,b)
 checks+=1
b,x,v,t,y,z=S.symbols('b x v t y z');a=(1-b)/2;A=a-b;As=1-2*b;K=2*a*a+b*b;e=a*K;beta=2*b-3*K;P=a*b*A;r=a+x;G=P+2*a*x+x*x;J=2*b*A+(3+2*b)*x-4*x*x;c=1-x*J/G;k=c-1
ps=lambda u:u*(u*u+As*u-2*a*a)
pl=lambda u:-ps(1-2*u)/2
def zero(f):eq(S.factor(f),0)
zero(a*a-e-P)
zero(pl(r)-(P+(2*b-K)*x-2*(1+b)*x*x+4*x**3))
zero(pl(r)-beta*x-G+x*J)
zero((c-As)*G-(2*b*P+2*b*(a+b)*x-3*x*x+4*x*x*x))
zero(2*G-a*J-x*(a*(1-2*b)+(2+4*a)*x))
H=2*(K-b)*x+k*(a*(K-b)-b*x)-r*k*k/4
zero(H-(r*(-2*a*a-(c-As)**2/4)-beta*x+c*e))
N=S.factor(H*G*G/x**2)
B=a*(1-2*b)-(2+4*a)*v;k0=2*v/a;kcap=S.Rational(2,3)-2*b
M=a*(K-b)+b*v-(a-v)*(kcap+k0)/4
N2=S.factor((2*a*b-(a-v))*(P-2*a*v+v*v)+a*B*M)
Hcap=S.factor(r*(-2*a*a-S.Rational(1,9))-beta*x+(As+S.Rational(2,3))*e)
certs={}
def cert(name,expr,symbols,subs):
 f=S.factor(expr.subs(subs,simultaneous=True))
 if len(symbols)==2 and b in f.free_symbols:raise AssertionError(f)
 num,den=S.fraction(f);pn=S.Poly(num,*symbols);pd=S.Poly(den,*symbols)
 for p in [pn,pd]:
  for co in p.coeffs():ge(co,0)
  # Positive at every finite nonnegative parameter, and positive leading
  # coefficient in y at boundary y->infinity. (z may be unbounded but
  # b=0 is excluded.)
  gt(p.eval({u:0 for u in symbols}),0)
  if y in symbols:
   h=p.degree(y)
   lc=S.Poly(p.as_expr(),y).LC()
   gt(lc.subs(z,0),0)
 certs[name]={'num_deg':pn.degree_list(),'num_terms':len(pn.terms()),'den_deg':pd.degree_list(),'den_terms':len(pd.terms()),'num_coeffs':[int(co) if co.is_integer else str(co) for co in pn.coeffs()]}
# Successive x/v followed by b replacement, so functions of b are fully substituted.
def box(name,expr,sym,lo,hi,Bbound):
 f=S.factor(expr.subs(sym,(lo+hi*y)/(1+y)))
 cert(name,f,[y,z],{b:1/(Bbound+z)})
# Positive-x branch H, all b<=1/5.
box('Hpos',N,x,0,b/2,5)
# One medium row's exact inequality.
expr=ps(2*t-S.Rational(1,3))/2-ps(S.Rational(1,3))-ps(t)
box('one_medium',expr,t,S.Rational(1,6),S.Rational(1,3),5)
# Negative x bracket M, B positive for full v range.
bound=S.Rational(9,17)*b*A
box('neg_B',B,v,0,bound,5);box('neg_M',M,v,0,bound,5)
box('neg_N2_mge3',N2,v,0,bound,7)
box('capped_H',Hcap.subs(x,-v),v,0,bound,5)
box('capped_slope',e-(a-v)/3,v,0,bound,5)
# m=2 split: exact H numerator near zero, N2 further left.
for name,ex,lo,hi in [('m2small',N.subs(x,-v),0,b*A/10),('m2large',N2,b*A/10,bound)]:
 f=S.factor(ex.subs(v,(lo+hi*y)/(1+y)).subs(b,S.Rational(1,5)))
 cert(name,f,[y],{})
# Check c>=As endpoint polynomial >0 and its concavity.
zero(((c-As)*G).subs(x,b/2)-b*b*(S.Rational(1,4)-b+S.Rational(3,2)*b*b))
# Exact rational arbitrary piece controls
def partitions(n,cap):
 if n==0:yield ();return
 for j in range(min(n,cap),0,-1):
  for p in partitions(n-j,j):yield (j,)+p
stats=dict(mbanks=0,coefficient_samples=0,row_partitions=0,column_partitions=0,capped=0,negative_uncapped=0,positive=0)
for m in [2,3,4,5,8,16,32,64]:
 b=F(1,2*m+1);a=m*b;A=a-b;As=1-2*b;K=2*a*a+b*b;e=a*K;beta=2*b-3*K
 ps=lambda t:t*(t*t+As*t-2*a*a)
 p=lambda t:ps(t) if t<=F(1,3) else -ps(1-2*t)/2
 def coefficient(r):
  cc=(p(r)-beta*(r-a))/(r*r-e);gt(cc,0);ge(cc,As)
  s=min(F(1,3),(cc-As)/2)
  L=s*s+(As-cc)*s-2*a*a
  H=r*L-beta*(r-a)+cc*e
  ge(H,0)
  if r!=a:gt(H,0)
  if cc>=As+F(2,3):stats['capped']+=1
  elif r<a:stats['negative_uncapped']+=1
  elif r>a:stats['positive']+=1
  stats['coefficient_samples']+=1
  return cc,beta*(r-a)-cc*e
 stats['mbanks']+=1
 lo,hi=F(1,3),a
 for j in range(40):
  x=(lo+hi)/2
  if x*x>e:hi=x
  else:lo=x
 coefficient(hi);coefficient(a);coefficient(F(1,2))
 for j in range(1,200):
  r=F(j,399)
  if r*r>e:coefficient(r)
 for d in [12,15,18,21,24]:
  fs=[F(j,d) for j in range(d//2+1)]
  pp=[p(t) for t in fs]
  for row in partitions(d,d//2):
   ge(0,sum(pp[j] for j in row));stats['row_partitions']+=1
  for n in range(1,d//2+1):
   r=F(n,d)
   if r*r<=e:continue
   cc,target=coefficient(r)
   for col in partitions(n,d//2):
    ge(sum(pp[j]-cc*fs[j]**2 for j in col),target);stats['column_partitions']+=1
 eq(a*a-e,a*b*A)
print(json.dumps(dict(stats,checks=checks,certificates=certs),separators=(',',':')))
