from fractions import Fraction as Q
import itertools,json,math
import sympy as S
t=S.symbols('t')
def mul(a,b):
 c=[Q(0)]*(len(a)+len(b)-1)
 for i,u in enumerate(a):
  for j,v in enumerate(b):c[i+j]+=u*v
 return c
def evalp(p,x):return sum(c*x**k for k,c in enumerate(p))
def profile(roots):
 p=[Q(0),Q(1)]
 for r in roots:p=mul(p,[Q(1),-Q(1)/r])
 return p
# F has a possible positive left lobe; G has a possible negative right lobe.
F=[];G=[]
for u in [Q(1,2),Q(1),Q(2),Q(4),Q(8)]:
 F.append(('last',[-u])); G.append(('first',[u]))
 for v in [Q(1,2),Q(1),Q(2),Q(4),Q(8)]:
  if v!=u:F.append(('last',[-u,-v])); G.append(('first',[u,v]))
  F.append(('middle',[-u,v])); G.append(('middle',[-u,v]))
counts={}; rejected=0; comparisons=0; ratio_checks=0; jetchecks=0; min_gap=None
for (tf,rf),(tg,rg),L in itertools.product(F,G,[Q(1,4),Q(1),Q(3)]):
 f,g=profile(rf),profile(rg)
 # Sign cells for true three-polynomial owner intersection, from all exact roots.
 cuts=sorted(set([Q(0),L]+rf+[L+x for x in rg]))
 probes=[cuts[0]-1]+[(a+b)/2 for a,b in zip(cuts,cuts[1:])]+[cuts[-1]+1]
 wins=[x for x in probes if evalp(f,x)>0 and evalp(g,x-L)<0]
 comparisons+=2*len(probes)
 # Keep exactly actual full strict old (0,L) with clean endpoints and
 # possible strictly winning cells both earlier and later.
 if evalp(f,L)<=0 or evalp(g,-L)>=0 or any(0<x<L for x in rf) or any(-L<x<0 for x in rg):rejected+=1;continue
 if not any(x<0 for x in wins) or not any(x>L for x in wins):rejected+=1;continue
 assert all(x in wins for x in probes if 0<x<L)
 A,B=f[2] if len(f)>2 else 0,g[2] if len(g)>2 else 0
 assert A>B
 gap=A-B; min_gap=gap if min_gap is None else min(min_gap,gap)
 # closest negative / closest positive distance.
 if tg=='middle':assert -min(x for x in rg if x<0)>L+min(-x for x in rf if x<0)
 if tf=='middle':assert min(x for x in rf if x>0)>L+min(x for x in rg if x>0)
 key=tf+' / '+tg;counts[key]=counts.get(key,0)+1
 H=min([L]+[r for r in rf+rg if r>0])/4
 for step in [H/3,H/2,H]:
  assert evalp(f,step)>evalp(g,step)>0;ratio_checks+=1
 # Arbitrary higher-order shift h=alpha*eta^r+beta*eta^(r+1) +...
 # The first unequal normalized jet is at 2r. Verify coefficients directly.
 for r in [1,2,3,5]:
  h=[Q(0)]*r+[Q(2),Q(-1),Q(3)]
  def compose(p):
   out=[Q(0)]*(3*(len(h)-1)+1);power=[Q(1)]
   for c in p:
    for j,z in enumerate(power):out[j]+=c*z
    power=mul(power,h)
   return out
  df,dg=compose(f),compose(g)
  assert all(df[k]==dg[k] for k in range(r,2*r))
  assert df[2*r]-dg[2*r]==4*(A-B)>0; jetchecks+=1
# Four actual interior-owner banks, with offsets polynomial in eta.
real=[]
for tf,tg in itertools.product(['last','middle'],['first','middle']):
 F=t*(t+2) if tf=='last' else t*(2+t)*(5-t)
 G=t*(2-t) if tg=='first' else t*(5+t)*(2-t)
 P=[S.Integer(0),F,S.expand(F+G.subs(t,t-1))]
 for x in [S.Rational(-3),S.Rational(1,2),S.Rational(4)]:
  assert P[1].subs(t,x)>P[0].subs(t,x) and P[1].subs(t,x)>P[2].subs(t,x)
 for eta in [S.Rational(1,100),S.Rational(1,10**6)]:
  Q1=S.expand(F-F.subs(t,eta));Q2=S.expand(G.subs(t,t-1)-G.subs(t,eta))
  assert Q1.subs(t,eta)==0 and Q2.subs(t,1+eta)==0
  assert Q1.subs(t,1+eta)>0 and Q2.subs(t,eta)<0
  for q in [Q1,Q2]:
   roots=S.Poly(q,t,domain='QQ').intervals(eps=S.Rational(1,10**14))
   assert all(b<=eta or a>=1+eta for (a,b),m in roots)
  real.append([tf,tg,str(eta)])
# No positive universal lower margin: both middle profiles whose root distances
# differ by only 2, at increasing U, still have three physical owner runs.
margins=[]
for U in [10,100,10**6]:
 f=profile([-Q(U),Q(U+2)]);g=profile([-Q(U+2),Q(U)])
 gap=f[2]-g[2]
 assert gap>0
 assert evalp(f,Q(-U)-Q(1,2))>0 and evalp(g,Q(-U)-Q(3,2))<0
 assert evalp(f,Q(U)+Q(3,2))>0 and evalp(g,Q(U)+Q(1,2))<0
 margins.append(str(gap))
print(json.dumps({'root_type_controls':counts,'rejected_root_configurations':rejected,
'sign_cell_comparisons':comparisons,'strict_ratio_checks':ratio_checks,
'higher_order_jet_checks':jetchecks,'smallest_grid_gap':str(min_gap),
'actual_intermediate_owner_banks':real,'vanishing_positive_gap':margins},indent=2))
