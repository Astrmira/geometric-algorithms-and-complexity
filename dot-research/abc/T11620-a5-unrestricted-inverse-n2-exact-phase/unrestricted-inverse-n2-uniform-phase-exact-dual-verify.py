import sympy as S
import json,random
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
b,y,z,r=S.symbols('b y z r');a=(1-b)/2;As=1-2*b;K=2*a*a+b*b;e=a*K;beta=2*b-3*K;c0=-beta*(1-a)/(1-e);Lstar=-2*a*a
R0=S.factor((-beta*a-c0*e)/(Lstar-beta))
ps=lambda t:t*(t*t+As*t-2*a*a);p=ps(2*r-1)/2;c=(p-beta*(r-a))/(r*r-e);L0=-2*a*a-(c-As)**2/4
eq(S.factor(Lstar-beta-(1-2*b)**2),0)
certs={}
def verifycert(name,ex,rlo=None,rhi=None,repair=0,endpointzero=False):
 if rlo is not None:ex=S.factor(ex.subs(r,(rlo+rhi*y)/(1+y)))
 f=S.factor(ex.subs(b,1/(5+z)));num,den=S.fraction(f)
 pn=S.Poly(num,y,z);pd=S.Poly(den,y,z)
 original=pn.as_expr()
 if repair==1:pn=S.Poly(original-21*z**4*(y*z-S.Rational(14,3))**2,y,z)
 if repair==2:pn=S.Poly(original-9*z**3*(y*z-2)**2,y,z)
 for p in [pn,pd]:
  for co in p.coeffs():ge(co,0)
  gt(p.eval({y:0,z:0}),0)
  if not endpointzero and y in p.as_expr().free_symbols:
   gt(S.Poly(p.as_expr(),y).LC().subs(z,0),0)
 certs[name]={'num_deg':S.Poly(original,y,z).degree_list(),'num_terms':len(S.Poly(original,y,z).terms()),'den_deg':pd.degree_list(),'den_terms':len(pd.terms()),'repair':repair}
for name,ex in [('cstar',c0),('cstar-2a2',c0-2*a*a),('As-cstar',As-c0),('-beta-cstar',-beta-c0),('4a2-cstar',4*a*a-c0),('R0half',R0-S.Rational(1,2)),('4/7-R0',S.Rational(4,7)-R0)]:verifycert(name,ex)
lo=S.Rational(1,2);hi=S.Rational(4,7)
verifycert('BridgeH',r*L0-beta*(r-a)+c*e,lo,hi)
verifycert('BridgeC',c-c0,lo,hi,repair=1)
verifycert('BridgeD',-S.diff(p,r)+2*c*r+L0,lo,hi)
verifycert('BridgeConvex',4*As-2*c,lo,hi)
verifycert('EarlyH',p-c0*r*r-Lstar*r,lo,R0)
verifycert('AllQhigh',p-c0*r*r-beta*(r-a)+c0*e,lo,S.Rational(2,3),repair=2)
verifycert('AllQlate',-ps(1-r)-c0*r*r-beta*(r-a)+c0*e,S.Rational(2,3),S.Integer(1),endpointzero=True)
rng=random.Random(10399)
stats=dict(mbanks=0,row_partitions=0,full_col_partitions=0,full_col_random=0,overflow_pairs=0,active_cases=0,low=0,bridge=0,upper=0,high=0,all_unit_bound=0,consolidations=0)
def parts(n,cap):
 if n==0:yield ();return
 for j in range(min(n,cap),0,-1):
  for rest in parts(n-j,j):yield (j,)+rest
for m in [2,3,4,5,8,16,32,100]:
 stats['mbanks']+=1;b=F(1,2*m+1);a=m*b;As=1-2*b;K=2*a*a+b*b;e=a*K;B=2*b-3*K;c0=-B*(1-a)/(1-e);Lstar=-2*a*a
 R0=(-B*a-c0*e)/(Lstar-B)
 ps=lambda t:t*(t*t+As*t-2*a*a)
 def p(t):
  if t<=F(1,3):return ps(t)
  if t<=F(1,2):return -ps(1-2*t)/2
  return -p(1-t)
 def coef(r):
  if r<=R0:
   c=(p(r)-B*(r-a))/(r*r-e)
   u=min(F(1,3),max(F(0),(c-As)/2))
   L=u*u+(As-c)*u-2*a*a
  else:c=c0;L=Lstar
  ge(c,c0);T=B*(r-a)-c*e-L*r;ge(0,T)
  return c,L,T
 for j in range(301):
  s=F(j,300)
  ge(p(s)+c0*s*(1-s),0);eq(p(s)+p(1-s),0);stats['all_unit_bound']+=1
 for _ in range(1000):
  s=F(rng.randrange(0,301),300);t=1-s+F(rng.randrange(0,301-int(s*300)),300) if s==0 else 1-s+F(rng.randrange(0,int(s*300)+1),300)
  if t>1:continue
  eq(p(s)+p(1-s),0);ge(p(s)+p(t),p(s+t-1));stats['overflow_pairs']+=1
 for den in [6,8,12]:
  fs=[F(j,den) for j in range(den+1)];pp=[p(s) for s in fs]
  for row in parts(den,den):
   ge(0,sum(pp[j] for j in row));stats['row_partitions']+=1
  for q in ([0,1,2] if den<=8 else [0,1]):
   for tot in range(q*den+1,(q+1)*den+den//4+1):
    M=F(tot,den);r=M-q
    if r<1 and r*r<=e:continue
    if r>=1:cc=c0;stats['high']+=1
    else:
     cc,_,_=coef(r)
     if r<=F(1,2):stats['low']+=1
     elif r<=R0:stats['bridge']+=1
     else:stats['upper']+=1
    target=B*(M-q-a)-cc*(q+e)
    for col in parts(tot,den):
     ge(sum(pp[j]-cc*fs[j]**2 for j in col),target)
     stats['full_col_partitions']+=1
 # Dense explicit transition and arbitrary full columns incl non-pure high.
 samples=[a,F(1,2),R0,F(4,7),F(2,3),F(999,1000)]
 for _ in range(20):
  samples.append(F(1,2)+(R0-F(1,2))*F(rng.randrange(1001),1000))
  samples.append(R0+(1-R0)*F(rng.randrange(1001),1001))
 for r in samples:
  if r*r<=e or r>=1:continue
  cc,L,T=coef(r);g=lambda s:p(s)-cc*s*s;h=lambda s:g(s)-L*s
  # Every pair of active non-unit pieces of total <=r, or one alone,
  # explicitly checks stronger active lemma (when both medium, c=cstar).
  for _ in range(12):
   P=F(1,3)+(r-F(1,3))*F(rng.randrange(1001),1000)
   if P<=F(1,3):continue
   ge(h(P),T);stats['active_cases']+=1
   if r-P>F(1,3):
    Q=F(1,3)+(r-P-F(1,3))*F(rng.randrange(1001),1000)
    if Q>F(1,3):
     ge(h(P)+h(Q),T);stats['active_cases']+=1
  for q in [0,1,3,10]:
   for _ in range(5):
    M=q+r;den=M.denominator;rem=int(M*den);col=[]
    while rem:
     j=rng.randrange(1,min(rem,den)+1);col.append(F(j,den));rem-=j
    target=B*(M-q-a)-cc*(q+e)
    ge(sum(g(s) for s in col),target);stats['full_col_random']+=1
    # Execute explicit finite active reduction, preserving/lowering h.
    active=[s for s in col if s>F(1,3)];before=sum(h(s) for s in active)
    while True:
     pair=next(((i,j) for i in range(len(active)) if active[i]<1
       for j in range(i+1,len(active)) if active[j]<1 and active[i]+active[j]>=1),None)
     if pair is not None:
      i,j=pair;s,t=active[i],active[j];u=s+t-1
      old=h(s)+h(t);del active[j];del active[i];active.append(F(1))
      if u>F(1,3):active.append(u);new=h(F(1))+h(u)
      else:new=h(F(1))
      ge(old,new);stats['consolidations']+=1;continue
     mids=[i for i,s in enumerate(active) if F(1,3)<s<F(1,2)]
     if len(mids)>=2:
      i,j=mids[:2];s,t=active[i],active[j];old=h(s)+h(t)
      l=max(F(1,3),s+t-F(1,2));u=s+t-l
      # At lower threshold actual h <= medium continuation h; drop.
      nvals=[z for z in [l,u] if z>F(1,3)]
      new=sum(h(z) for z in nvals);ge(old,new)
      del active[j];del active[i];active.extend(nvals)
      stats['consolidations']+=1;continue
     break
    after=sum(h(s) for s in active);ge(before,after)
    k=active.count(F(1));remain=[s for s in active if s<1]
    ge(q,k);ge(1,sum(remain));ge(2,len(remain))
    ge(after,q*h(F(1))+T)
print(json.dumps(dict(stats,checks=checks,certificates=certs),separators=(',',':')))
