import itertools, json, math
from fractions import Fraction as Q
import sympy as S
t=S.symbols('t')
def sgn(x):return (x>0)-(x<0)
def evalp(p,x):return sum(c*x**k for k,c in enumerate(p))
def prod(*ps):
 a=[Q(1)]
 for p in ps:
  b=[Q(0)]*(len(a)+len(p)-1)
  for i,u in enumerate(a):
   for j,v in enumerate(p):b[i+j]+=u*v
  a=b
 return a
def translate(p,a): # p(t-a)
 return [sum(p[j]*math.comb(j,k)*(-a)**(j-k) for j in range(k,len(p))) for k in range(len(p))]
# Direct sign-cell verification of all rational-root shapes.
profiles=[]
for n in (1,2,3):
 for others in itertools.combinations_with_replacement([Q(-7),Q(-3),Q(-1),Q(1),Q(3),Q(7)],n-1):
  p=prod(*([[-r,1] for r in (Q(0),)+others]))
  if p[1]<0:p=[-c for c in p]
  profiles.append((p,sorted(set((Q(0),)+others))))
for b,c in [(0,1),(1,1),(-1,1),(2,2),(-2,2),(3,3),(-3,3)]:
 profiles.append(([0,c,b,1],[Q(0)]))
cellchecks=0; cases={}; exposures={}
for p,rs in profiles:
 for L in [Q(1,8),Q(1,2),Q(1),Q(2),Q(4),Q(8)]:
  # Ensure strict signs required by actual old mark over all (a,b).
  cuts=sorted({-L,Q(0),L,*[r for r in rs if -L<r<L]})
  if any(evalp(p,x)==0 for x in cuts if x not in (-L,Q(0),L)):continue
  if any(sgn(evalp(p,(a+b)/2))!=sgn((a+b)/2) for a,b in zip(cuts,cuts[1:])):continue
  if evalp(p,L)<=0 or evalp(p,-L)>=0:continue
  left=all(evalp(p,x)<=0 for x in [min(rs)-1]+[(a+b)/2 for a,b in zip(rs,rs[1:]) if b<=0])
  right=all(evalp(p,x)>=0 for x in [max(rs)+1]+[(a+b)/2 for a,b in zip(rs,rs[1:]) if a>=0])
  cuts=sorted(set(rs)|{L+r for r in rs})
  probes=[cuts[0]-1]+[(a+b)/2 for a,b in zip(cuts,cuts[1:])]+[cuts[-1]+1]
  winners=[x for x in probes if evalp(p,x)>0 and evalp(p,x-L)<0]
  assert winners
  if left:assert all(x>0 for x in winners)
  if right:assert all(x<L for x in winners)
  if not left and not right:assert all(0<x<L for x in winners)
  case='both' if left and right else 'first' if left else 'last' if right else 'middle'
  cases[case]=cases.get(case,0)+1
  cellchecks+=len(probes)
  exposures[case]=exposures.get(case,0)+len(winners)
# Independent exact whole-bank root isolation checks on disjoint marked chains.
eps=S.Rational(1,10**18)
def intervals(poly):
 return [(a,b,m) for ((a,b),m) in S.Poly(poly,t,domain='QQ').intervals(eps=eps)]
def distinct_root_at(poly,reference,br):
 g=S.gcd(S.Poly(poly,t,domain='QQ'),S.Poly(reference,t,domain='QQ'))
 if g.degree()<=0:return False
 return any(max(a,br[0])<=min(b,br[1]) for a,b,_ in intervals(g.as_expr()))
def root_bracket(poly,left,right):
 rr=[(a,b) for a,b,_ in intervals(poly) if a>=left and b<=right]
 assert len(rr)==1
 return rr[0]
records=[]; root_signs=0; endpoint_gcd=0; total_comp=0
for N in range(3,14):
 U=10*N; V=20*N
 g=t*(t-U)*(t-V); a=[2*j for j in range(N-1)]
 p=[S.Integer(0)]
 for x in a:p.append(S.expand(p[-1]+g.subs(t,t-x)))
 marks=[j for j in range(1,N-1) if j%2==1]
 eta=S.Rational(1,10)
 shifts=[]
 for anchor in (0,V):
  lo,hi=root_bracket(g-eta,anchor,anchor+S.Rational(1,16))
  assert lo>anchor and hi<anchor+S.Rational(1,16)
  shifts.append((lo-anchor,hi-anchor))
 for old in (True,False):
  d=[0 if old else -j*eta for j in range(N)]
  pp=[p[j]+d[j] for j in range(N)]
  roots={}
  for i in range(N):
   for j in range(i):
    roots[i,j]=intervals(pp[i]-pp[j])
  for anchor in (0,V):
   for j in marks:
    left,right=a[j-1]+anchor,a[j]+anchor
    if old:
     A=(S.Rational(left),S.Rational(left)); B=(S.Rational(right),S.Rational(right))
     refA=t-left; refB=t-right
    else:
     shift=shifts[0 if anchor==0 else 1]
     A=(left+shift[0],left+shift[1]); B=(right+shift[0],right+shift[1])
     refA=g.subs(t,t-a[j-1])-eta;refB=g.subs(t,t-a[j])-eta
    probe=(A[1]+B[0])/2
    assert A[1]<probe<B[0]
    # Every physical winner difference positive inside, no hidden roots.
    for k in range(N):
     if k==j:continue
     q=S.expand(pp[j]-pp[k]);assert q.subs(t,probe)>0; total_comp+=1
     for x,y,m in roots[max(j,k),min(j,k)]:
      root_signs+=1
      if y<A[0] or x>B[1]:continue
      atA=max(x,A[0])<=min(y,A[1]) and distinct_root_at(q,refA,A)
      atB=max(x,B[0])<=min(y,B[1]) and distinct_root_at(q,refB,B)
      assert atA or atB,(N,old,anchor,j,k,(x,y),A,B)
      endpoint_gcd+=1
      assert m==1
     # Actual two donor ties strict, all other pair roots excluded.
     if k==j-1:assert distinct_root_at(q,refA,A)
     if k==j+1:assert distinct_root_at(q,refB,B)
  # Shifted runs have precisely the same width because the two endpoint references
  # are translations of one fixed polynomial; positive shift tiny and intervening runs > shift.
  assert 2*len(marks)==N-1 if N%2 else 2*len(marks)==N-2
 records.append({'N':N,'marks':2*len(marks)})
# Nonproportional quadratic-mark example with true three strict old runs of owner.
F=t*(1+t); G=t*(1-t)
P=[S.Integer(0),F,S.expand(F+G.subs(t,t-2))]
quad=[]
for eta in [S.Rational(1,10), S.Rational(1,100),S.Rational(1,10**8)]:
 d=[eta+eta**2,0,-eta+eta**2]
 qH=S.expand(P[1]+d[1]-P[0]-d[0]);qR=S.expand(P[2]+d[2]-P[1]-d[1])
 # Exact factorization and actual new mark ties, no hidden spoiler.
 assert S.expand(qH-(t-eta)*(t+1+eta))==0
 assert S.expand(qR-(t-2-eta)*(3-eta-t))==0
 assert qH.subs(t,eta)==0 and qR.subs(t,2+eta)==0
 assert qH.subs(t,2+eta)>0 and qR.subs(t,eta)<0
 for x in [-2,1,4]:
  assert P[1].subs(t,x)>P[0].subs(t,x) and P[1].subs(t,x)>P[2].subs(t,x)
 quad.append(str(eta))
# Degenerate positive-ray controls: duplicate, identical affine-combination tie,
# and triple old contact. Removing strictly redundant rows preserves maxima.
dg=t**3; base=[S.Integer(0),dg,dg+(t-2)**3]; lam=[2,1,0]
mid=(base[0]+base[1])/2; dup=base[1]
degenerate=[]
for eta in [S.Rational(1,10**3),S.Rational(1,10**6),S.Rational(1,10**12)]:
 # The real cube-root shifts are exact rational for these values.
 h=S.real_root(eta,3)
 bank=[base[i]+lam[i]*eta for i in range(3)]
 additions=[mid+S.Rational(3,2)*eta,dup+S.Rational(1,2)*eta]
 assert S.expand(additions[0]-(bank[0]+bank[1])/2)==0
 assert S.expand(additions[1]-bank[1])==-eta/2
 assert (bank[1]-bank[0]).subs(t,h)==0 and (bank[2]-bank[1]).subs(t,2+h)==0
 assert (bank[1]-bank[0]).subs(t,1+h)>0 and (bank[2]-bank[1]).subs(t,1+h)<0
 assert (bank[1]-bank[0]).diff(t).subs(t,h)>0
 for x in [h-1,h,h+1,2+h,3+h]:
  vv=[z.subs(t,x) for z in bank];ww=[z.subs(t,x) for z in additions]
  assert max(vv+ww)==max(vv)
  if len([v for v in vv if v==max(vv)])==1:assert max(ww)<max(vv)
 degenerate.append(str(eta))
# Isolated finite ray parameter: no persistent proportional profile.
L=S.Rational(1,3); F=t; G=t+t**2-4*t**3
eta=S.Rational(1,4); P=[S.Integer(0), F, F+G.subs(t,t-L)]
assert G.subs(t,eta)==eta and S.expand(G-F-t**2*(1-4*t))==0
assert G.subs(t,-L)<0 and G.diff(t).subs(t,eta)>0
# Both whole marked intervals: check independent root isolation and signs.
for z in [0,eta]:
 q1=P[1]-P[0]-z; q2=P[2]-P[1]-z
 a0,b0=z,L+z
 assert q1.subs(t,a0)==0 and q2.subs(t,b0)==0
 assert q1.subs(t,(a0+b0)/2)>0 and q2.subs(t,(a0+b0)/2)<0
 for q in [q1,q2]:
  assert not any(a0<x and y<b0 for x,y,_ in intervals(q))
print(json.dumps({'degenerate_positive_ray_shifts':degenerate,
'isolated_positive_ray_parameter':str(eta),'shape_cases':cases,'shape_positive_cells':exposures,
'shape_cell_checks':cellchecks,'chain_stocks':records,'root_interval_checks':root_signs,
'strict_owner_probe_checks':total_comp,'endpoint_exact_gcd_matches':endpoint_gcd,
'nonproportional_quadratic_shifts':quad},indent=2))
