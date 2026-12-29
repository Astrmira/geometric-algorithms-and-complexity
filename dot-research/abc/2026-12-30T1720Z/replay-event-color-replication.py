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

x=list(map(F,range(11)));A=list(map(F,[-103,1198,45,660,-60,-250,-109,928,-198,-346,443]));C=list(map(F,[44,687,-65,60,-202,801,-307,556,-204,-26,-540]))
ev,out=test(x,A,C)
from collections import Counter
stats=Counter()
gap=F(1,2**20)
assert all(a[-1][1]+gap<b[-1][0] for a,b in zip(ev,ev[1:]))
for m in [2,3,4,6]:
 xx=[];AA=[];CC=[]
 shifts=[gap*F(j,m+1) for j in range(m)]
 K=F(10**8)
 for j,h in enumerate(shifts):
  X=F(32*j)
  xx.extend(X+b for b in x)
  AA.extend(a-2*b*b*h for b,a in zip(x,A))
  CC.extend(c-a*h+b*b*h*h+K*(X*X+2*X*b) for b,a,c in zip(x,A,C))
 allbr=[]
 for j,h in enumerate(shifts):
  for I,B,G,s,br in ev:
   ii,jj,ll=(11*j+i for i in I)
   Bc=dd(xx,AA,(ii,jj,ll));Gc=dd(xx,CC,(ii,jj,ll))
   assert (Bc,Gc)==(B-2*h,G-B*h+h*h)
   D=Bc*Bc-4*Gc;assert D>0
   br2=bracket(Bc,Gc,s,320);allbr.append(br2)
   for q,d in enumerate(xx):
    if q in (ii,jj,ll):continue
    w=(d-xx[ii])/(xx[ll]-xx[ii])
    aa=d*d-(1-w)*xx[ii]**2-w*xx[ll]**2
    bb=AA[q]-(1-w)*AA[ii]-w*AA[ll]
    cc=CC[q]-(1-w)*CC[ii]-w*CC[ll]
    r=bb-aa*Bc;z=cc-aa*Gc
    assert algsign(z-r*Bc/2,s*r/2,D)>0
    stats['exact_outsider_signs']+=1
   stats['literal_replicated_strict_events']+=1
 allbr.sort()
 assert all(a[1]<b[0] for a,b in zip(allbr,allbr[1:]))
 stats['exact_disjoint_event_brackets']+=len(allbr)
 stats['rational_replicated_banks']+=1
 stats['replicated_labels_total']+=len(xx)
 print(m,len(xx),len(allbr),flush=True)
print(json.dumps(dict(stats),sort_keys=True))
