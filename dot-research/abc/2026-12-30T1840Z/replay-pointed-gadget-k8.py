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
if __name__=="__main__":
 x=list(range(8));A=[-3,-51,42,12,-5,308,412,-113];C=[-29,142,-135,-102,-97,80,131,-22]
 ev,out=test(x,A,C)
 out['mandatory_intersection']=sorted(set.intersection(*(set(z) for z in out['maximum_independent_sets'])))
 print(json.dumps(out,sort_keys=True))
