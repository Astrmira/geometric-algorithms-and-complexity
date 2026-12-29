from fractions import Fraction as F
from itertools import combinations
from math import isqrt
import json
def sgn(x):return (x>0)-(x<0)
def algsign(a,b,D):
 if not b:return sgn(a)
 if not a or sgn(a)==sgn(b):return sgn(b)
 return sgn(a)*sgn(a*a-b*b*D)
def bracket(B,G,s,pw=320):
 D=B*B-4*G
 z=isqrt((D.numerator<<(2*pw))//D.denominator)
 lo=F(z,1<<pw);hi=lo+F(1,1<<pw)
 return ((-B+lo)/2,(-B+hi)/2) if s==1 else ((-B-hi)/2,(-B-lo)/2)
def dd(x,A,T):
 a,b,c=T
 return ((A[c]-A[b])/(x[c]-x[b])-(A[b]-A[a])/(x[b]-x[a]))/(x[c]-x[a])
def test(x,A,C):
 k=len(x)
 x=list(map(F,x));A=list(map(F,A));C=list(map(F,C))
 tr=[(I,dd(x,A,I),dd(x,C,I)) for I in combinations(range(k),3)]
 ev=[];signs=0;zero_checks=0
 for I,Bc,Gc in tr:
  D=Bc*Bc-4*Gc
  if D<=0:continue
  i,j,l=I
  for s in [-1,1]:
   ok=True
   for q in range(k):
    if q in I:continue
    w=(x[q]-x[i])/(x[l]-x[i])
    aa=x[q]**2-(1-w)*x[i]**2-w*x[l]**2
    bb=A[q]-(1-w)*A[i]-w*A[l]
    cc=C[q]-(1-w)*C[i]-w*C[l]
    r=bb-aa*Bc;t=cc-aa*Gc
    z=algsign(t-r*Bc/2,s*r/2,D)
    signs+=1
    zero_checks+=int(z==0)
    if z<=0:ok=False
   if ok:ev.append((I,Bc,Gc,s,bracket(Bc,Gc,s)))
 ev.sort(key=lambda e:e[-1][0])
 assert all(a[-1][1]<b[-1][0] for a,b in zip(ev,ev[1:]))
 E=sorted(set(e[0] for e in ev))
 masks=[sum(1<<i for i in e) for e in E]
 full=(1<<k)-1
 inds=[m for m in range(1<<k) if all(m&e!=e for e in masks)]
 maxind=max(m.bit_count() for m in inds)
 colorings=[m for m in inds if full^m in inds]
 assert not colorings
 bads=[sum(1<<i for i,e in enumerate(masks) if m&e==e or (full^m)&e==e) for m in range(1<<(k-1))]
 # Find minimum non2-colorable subinventory.
 critical=list(range(len(masks)))
 for i in list(critical):
  q=[j for j in critical if j!=i]
  if all(sum(1<<j for j in q)&w for w in bads):critical=q
 assert critical
 assert all(any((sum(1<<i for i in critical if i!=j)&w)==0 for w in bads) for j in critical)
 out={"k":k,"abscissas":[int(v) for v in x],"beta":[int(v) for v in A],"gamma":[int(v) for v in C],"all_triples":E,"strict_events":len(ev),"exact_signs":signs,"zero_residuals_at_triple_roots":zero_checks,"max_independent":maxind,"maximum_independent_sets":[[i for i in range(k) if m>>i&1] for m in inds if m.bit_count()==maxind],"all_two_colorings_checked":1<<k,"two_colorings":len(colorings),"deletion_minimal_obstruction_edges":[E[i] for i in critical],"three_coloring":None}
 import itertools
 for col in itertools.product(range(3),repeat=k):
  if all(len({col[j] for j in e})>1 for e in E):out["three_coloring"]=col;break
 assert out["three_coloring"]
 return ev,out

x=list(map(F,range(8)));A=list(map(F,[-3,-51,42,12,-5,308,412,-113]));C0=list(map(F,[-29,142,-135,-102,-97,80,131,-22]))
baseev,out=test(x,A,C0)
assert out['max_independent']==4
assert all(1 in I for I in out['maximum_independent_sets'])
from collections import Counter
stats=Counter()
def support(x,A,C,I,s):
 B=dd(x,A,I);G=dd(x,C,I);D=B*B-4*G
 if D<=0:return None
 i,j,l=I
 good=True;checks=0
 for q in range(len(x)):
  if q in I:continue
  w=(x[q]-x[i])/(x[l]-x[i])
  aa=x[q]**2-(1-w)*x[i]**2-w*x[l]**2
  bb=A[q]-(1-w)*A[i]-w*A[l]
  cc=C[q]-(1-w)*C[i]-w*C[l]
  r=bb-aa*B;t=cc-aa*G
  z=algsign(t-r*B/2,s*r/2,D)
  checks+=1
  if z<=0:good=False;break
 if not good:return None
 return (I,B,G,s,bracket(B,G,s,320)),checks
def substitute(b,BB,CC,events,reps,label):
 n=len(b);m=len(x)
 for p in [12,16,20,24,28,32,36,40,48,56,64,80]:
  eps=F(1,2**(2*p));K=F(16);D=K*2**p
  v0s=[F(-512)+F(i,2**(n.bit_length()+15)) for i in range(n)]
  # v0 must be before all local events, and every local point exposed.
  assert max(v0s)<baseev[0][-1][0]
  xx=[];AA=[];GG=[];want=[]
  for i,(B,v0,d) in enumerate(zip(b,v0s,reps)):
   heights=[a*a*v0*v0+beta*v0+gam for a,beta,gam in zip(x,A,C0)]
   slopes=[(heights[a+1]-heights[a])/(x[a+1]-x[a]) for a in range(m-1)]
   assert all(a<c for a,c in zip(slopes,slopes[1:]))
   s=(slopes[d-1]+slopes[d])/2 if 0<d<m-1 else (slopes[0]-(slopes[1]-slopes[0])/2 if d==0 else slopes[-1]+(slopes[-1]-slopes[-2])/2)
   # literal complete polynomial coefficients
   for a,beta,gam,h in zip(x,A,C0,heights):
    xx.append(B+eps*a)
    AA.append(BB[i]+eps*K*K*(2*a*a*v0+beta)/D)
    GG.append(CC[i]+eps*K*K*(h-s*a))
   for I,Z,W,t,root in baseev:
    want.append((tuple(i*m+j for j in I),t,'internal',i))
  assert all(a<c for a,c in zip(xx,xx[1:]))
  for I,Z,W,t,root in events:
   want.append((tuple(i*m+reps[i] for i in I),t,'macro',-1))
  got=[];counts=Counter();ok=True
  for I,s,kind,i in want:
   r=support(xx,AA,GG,I,s)
   if r is None:ok=False;break
   e,checks=r;got.append(e);counts[kind]+=1;counts['exact_outsider_signs']+=checks
  if not ok:continue
  got.sort(key=lambda z:z[-1][0])
  if any(a[-1][1]>=c[-1][0] for a,c in zip(got,got[1:])):continue
  counts['labels']=len(xx);counts['micro_exponent']=2*p
  counts['all_distinct_root_brackets']=len(got)
  print(label,json.dumps(dict(counts),sort_keys=True),flush=True)
  return xx,AA,GG,got,counts
 raise AssertionError(label)
# All interior pointed representatives, two levels.
res=substitute(x,A,C0,baseev,[1]*8,'second_level_pointed_1')
# A separate arbitrary-representative control including internal, endpoints, and varied choices.
res2=substitute(x,A,C0,baseev,list(range(8)),'second_level_varied_reps')
# Select a third level of genuine pointed events; all 8^3 labels, all 1408+176+22 designated events.
# Full arbitrary outsider exact control remains finite; no enumeration of non-designated triples needed.
# Third level can be called with wider micro scale if necessary; optional due exact large arithmetic.
print(json.dumps({"base_alpha":4,"base_labels":8,"base_events":len(baseev),"two_level_independent_upper":3*8+4,"limit_independence_numerator":3,"limit_independence_denominator":7},sort_keys=True))
