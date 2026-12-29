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
def contract(w):
 q=[]
 for x in w:
  if not q or q[-1]!=x:q.append(x)
 return q
def audit(old,sharp=None):
 P=sorted(set(tuple(F(x) for x in p) for p in old));n=len(P)
 if n<2:return
 groups=[[i for i,p in enumerate(P) if p[0]==a] for a in sorted(set(p[0] for p in P))]
 g=len(groups);fac={};pair={}
 for i,j in combinations(range(n),2):
  pp=sp.Poly.from_list([sp.Rational(a.numerator,a.denominator) for a in (P[i][k]-P[j][k] for k in range(4))],T)
  assert not pp.is_zero
  fs=[]
  for q,e in pp.factor_list()[1]:
   f=q.monic();key=tuple(f.all_coeffs());fac[key]=f;fs.append(key)
  pair[i,j]=set(fs)
 def factors(i,j):return pair[min(i,j),max(i,j)]
 for e in range(5,180,5):
  roots=[]
  for k,f in fac.items():
   for (lohi,_) in f.intervals(eps=sp.Rational(1,2**e)):
    lo,hi=map(lambda x:F(int(x.p),int(x.q)),lohi);roots.append((lo,hi,k))
  roots.sort(key=lambda r:(r[0],r[1]))
  if all(a[1]<b[0] for a,b in zip(roots,roots[1:])):break
 else:raise AssertionError('root isolation')
 C['isolated_distinct_global_pair_roots']+=len(roots)
 probes=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1] if roots else [F(0)]
 vals=[[evaluate(p,t) for p in P] for t in probes]
 assert all(len(set(v))==n for v in vals)
 wins=[max(range(n),key=lambda j:v[j]) for v in vals]
 W=[wins[0]];L=1
 for k,r in enumerate(roots):
  a,b=wins[k:k+2]
  if a!=b:
   W.append(b);L+=1
  else:
   tied=[j for j in range(n) if j!=a and r[2] in factors(a,j)]
   if tied:
    W.extend([tied[0],a]);L+=1;C['actual_weak_tangent_insertions']+=1
    if len(tied)>=2:C['multiple_top_tangent_ties']+=1
 assert all(a!=b for a,b in zip(W,W[1:])) and L<=len(W)
 for i,j in combinations(range(n),2):
  z=contract([x for x in W if x in (i,j)])
  if P[i][0]==P[j][0]:
   assert len(z)<=3
  else:
   assert len(z)<=4
   if len(z)==4:
    low=i if P[i][0]<P[j][0] else j;high=j if low==i else i
    assert z==[low,high,low,high]
    C['directed_four_alternation_controls']+=1
  C['literal_pair_projection_controls']+=1
 extras=0;sumlen=0
 for G in groups:
  G=set(G);ix=[i for i,x in enumerate(W) if x in G];ww=contract([W[i] for i in ix]);assert len(ww)<=2*len(G)-1
  sumlen+=len(ww)
  charged=set();cnt=0
  for i,j in zip(ix,ix[1:]):
   a=W[i]
   if a!=W[j]:continue
   assert j>i+1
   b=W[i+1];assert b not in G and b not in charged
   if P[b][0]<P[a][0]:assert b not in W[j+1:];C['literal_last_endpoint_charges']+=1
   else:assert b not in W[:i];C['literal_first_endpoint_charges']+=1
   charged.add(b);cnt+=1
  assert cnt==len(ix)-len(ww) and cnt<=n-len(G)
  extras+=cnt
  C['literal_group_projection_controls']+=1
 assert len(W)==sumlen+extras and len(W)<=(g+1)*n-g
 if sharp is not None:
  assert g==2 and L==sharp
  C['exact_sharp_two_leading_word_controls']+=1
 C['strict_actual_global_runs']+=L;C['audited_banks']+=1;C['auxiliary_weak_winner_entries']+=len(W)
# Deliberate tangent and simultaneous top tie controls.
audit([(0,0,0,0),(0,-1,0,0),(0,-2,0,0)])
audit([(1,0,0,0),(0,-1,0,0),(0,-2,0,0),(0,0,0,0)])
audit([(-1,1,0,0),(1,-1,0,0),(0,0,0,0),(0,-1,0,0)])
for k in range(1,13):
 eps=F(1,1000*(k+1)**4);de=eps/(100*(k+1))
 P=[(0,0,0,0)]
 for i in range(1,k+1):
  s=1+de*i*i;P.append((eps,-s*s,6*i*s*s,F(1,4)-9*i*i*s*s))
 audit(P,3*(k+1)-2)
R=random.Random(22912)
for q in range(60):
 n=3+q%9;g=1+q%5
 P=[]
 for i in range(n):
  a=R.randrange(g);b=R.randrange(-4,5);c=R.randrange(-5,6);d=0 if q%3==0 else R.randrange(-6,7)
  P.append((a,b,c,d))
 audit(P)
print(json.dumps(C,separators=(',',':')),flush=True)
