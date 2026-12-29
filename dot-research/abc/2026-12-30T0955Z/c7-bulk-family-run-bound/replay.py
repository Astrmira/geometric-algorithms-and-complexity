import sympy as sp
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
import random,json
T=sp.symbols('t');C=Counter()
def sg(x):return int(x>0)-int(x<0)
def evaluate(p,x):
 y=F(0)
 for a in p:y=y*x+a
 return y
def audit(old):
 P=sorted(set(tuple(F(x) for x in p) for p in old));n=len(P)
 if n<2:return
 gkeys=sorted(set(p[:2] for p in P));g=len(gkeys)
 groups=[[i for i,p in enumerate(P) if p[:2]==k] for k in gkeys]
 if g<2:return
 fac={};pair={}
 for i,j in combinations(range(n),2):
  pp=sp.Poly.from_list([sp.Rational(a.numerator,a.denominator) for a in (P[i][k]-P[j][k] for k in range(4))],T)
  assert not pp.is_zero
  fs=[]
  for q,e in pp.factor_list()[1]:
   f=q.monic();key=tuple(f.all_coeffs());fac[key]=f;fs.append(key)
  pair[i,j]=set(fs)
 def factors(i,j):return pair[min(i,j),max(i,j)]
 # Exact real root isolation. Include every cubic pair inflection as a separator
 # during refinement, but not as a root event unless it is an actual root.
 inflections=set()
 for a,b in combinations(gkeys,2):
  cc=a[0]-b[0];bb=a[1]-b[1]
  if cc:inflections.add(-bb/(3*cc))
 for e in range(5,150,5):
  roots=[]
  for k,f in fac.items():
   for (lohi,_) in f.intervals(eps=sp.Rational(1,2**e)):
    lo,hi=map(lambda x:F(int(x.p),int(x.q)),lohi);roots.append((lo,hi,k))
  roots.sort(key=lambda r:(r[0],r[1]))
  if all(a[1]<b[0] for a,b in zip(roots,roots[1:])) and all(not(lo<=z<=hi) or lo==hi==z for lo,hi,k in roots for z in inflections):break
 else:raise AssertionError('root isolation')
 C['isolated_distinct_global_pair_roots']+=len(roots)
 probes=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1] if roots else [F(0)]
 vals=[[evaluate(p,t) for p in P] for t in probes]
 assert all(len(set(v))==n for v in vals)
 winners=[max(range(n),key=lambda j:v[j]) for v in vals]
 W=[[max(G,key=lambda j:v[j]) for G in groups] for v in vals]
 L=1
 for k,root in enumerate(roots):
  a,b=winners[k],winners[k+1]
  if a!=b or any(root[2] in factors(a,c) for c in range(n) if c!=a):
   L+=1
   if a==b:C['strict_tangential_top_interruptions']+=1
 C['strict_actual_global_runs']+=L
 breaks=[{k for k in range(len(roots)) if W[k][u]!=W[k+1][u]} for u in range(g)]
 m=sum(map(len,breaks));assert m<=n-g
 visible=0;inactive=0
 for u,B in enumerate(breaks):
  for k in B:
   a=W[k][u]
   # Unique top group at the break exactly when it leads on the left and
   # no other group's active score difference vanishes at the root.
   if all(vals[k][a]>vals[k][W[k][v]] and roots[k][2] not in factors(a,W[k][v]) for v in range(g) if v!=u):visible+=1
   else:inactive+=1
 assert m==visible+inactive
 total_r=0;total_i=0
 for u,v in combinations(range(g),2):
  S=[sg(V[w[u]]-V[w[v]]) for V,w in zip(vals,W)]
  assert all(S)
  Z=[k for k,root in enumerate(roots) if root[2] in factors(W[k][u],W[k][v])]
  Zset=set(Z)
  Iu={k for k in breaks[u] if k in Zset or S[k]<0}
  Iv={k for k in breaks[v] if k in Zset or S[k]>0}
  I=len(Iu)+len(Iv);total_i+=I;total_r+=len(Z)
  assert all((S[k]!=S[k+1])<=int(k in Zset) for k in range(len(roots)))
  c=gkeys[u][0]-gkeys[v][0];b=gkeys[u][1]-gkeys[v][1]
  inf=-b/(3*c) if c else None
  def side(k):
   lo,hi,_=roots[k]
   if inf is None:return 1
   if lo>inf:return 1
   if hi<inf:return -1
   assert lo==hi==inf;return 0
  def curv(s):return sg(c)*s if c else sg(b)
  charges=set()
  for k,l in zip(Z,Z[1:]):
   s1,s2=side(k),side(l)
   if s1*s2<0:continue
   s=s1 or s2;assert s
   if S[k+1]!=curv(s):continue
   u0=v if curv(s)>0 else u
   I0=Iv if u0==v else Iu
   w=next((j for j in sorted(I0) if k<j<l),None)
   assert w is not None and (u0,w) not in charges
   charges.add((u0,w));C['wrong_curvature_interval_charges']+=1
  for k in Z:
   s=side(k)
   if s==0:
    C['cubic_inflection_equalities']+=1;continue
   if S[k]==S[k+1]==-curv(s):
    u0=v if curv(s)>0 else u;I0=Iv if u0==v else Iu
    assert k in I0 and (u0,k) not in charges
    charges.add((u0,k));C['good_good_tangency_charges']+=1
  assert len(charges)<=I and len(Z)<=2*I+(3 if c else 2)
  C['exact_bulk_pair_zero_bounds']+=1
  C['literal_group_pair_zeros']+=len(Z)
  C['literal_pair_inactive_breaks']+=I
 assert total_i<=(g-1)*inactive
 assert L<=visible+total_r+1
 z=2 if len({a for a,b in gkeys})==1 else 3
 assert L<=(2*g-2)*(n-g)+z*g*(g-1)//2+1
 if g==2:assert L<=2*n-(1 if z==2 else 0)
 C['audited_score_banks']+=1;C['audited_two_family_banks']+=int(g==2)
 return L
# Smooth tangencies B=0 vs max shifted concave quadratics with bumps of zero height.
audit([(0,0,0,0)]+[(0,-1,2*a,-a*a) for a in (1,4,7,10)])
# Convex difference D=t²-|t|, negative on both sides of the tied inactive B jump.
audit([(0,1,0,0),(0,0,1,0),(0,0,-1,0)])
# An inflection equality and group breakpoint at t=0; both tail signs and tangent cases.
for p in [(1,0,0,0),(-1,0,0,0),(1,0,-1,0),(-1,0,1,0)]:
 audit([p,(0,0,1,0),(0,0,-1,0)])
# Exact sharp old-run counts for two families, with positive quadratic bumps at separated centers.
for k in range(1,9):
 for cubic in (0,1):
  eps=F(cubic,1000*(k+1)**3);P=[(0,0,0,0)]+[(eps,-1,2*a,F(1,4)-a*a) for a in range(3,3*k+1,3)]
  L=audit(P);assert L==2*(k+1)-(1 if not cubic else 0)
  C['sharp_old_run_controls']+=1
# Both common-cubic and differing-cubic banks, and batches with simultaneous line ties.
R=random.Random(5151229)
for q in range(55):
 g=2+q%4;keys=[]
 while len(keys)<g:
  ab=(0 if q%3==0 else R.randrange(-2,3),R.randrange(-3,4))
  if ab not in keys:keys.append(ab)
 P=[]
 for a,b in keys:
  for j in range(R.randrange(1,4)):
   c=R.randrange(-5,6);d=R.randrange(-5,6) if q%5 else 0
   P.append((a,b,c,d))
 audit(P)
print(json.dumps(C,separators=(',',':')),flush=True)
