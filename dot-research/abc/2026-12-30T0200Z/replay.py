from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from math import prod
import random,json
R=random.Random(42620261229); C=Counter()
P=((0,2,3,4),(0,1,4),(0,3,4),(0,1,2,4))
def residual(x,H,i,j,k):
 return H[j]-(x[k]-x[j])*H[i]/(x[k]-x[i])-(x[j]-x[i])*H[k]/(x[k]-x[i])
def literal_hull(x,H):
 h=[]
 for i in range(5):
  while len(h)>=2 and residual(x,H,h[-2],h[-1],i)>=0:h.pop()
  h.append(i)
 return tuple(h)
edge=[set(zip(p,p[1:])) for p in P]
assert all(not any(len([e for e in E if e==pair]) and pair[1]-pair[0]>1 for E in edge[i+1:]) for i,E in enumerate(edge) for pair in E)
for trial in range(240):
 a,b,c,d=[F(R.randrange(1,99),R.randrange(1,99)) for _ in range(4)]
 if trial%4==0:c,d=b,a
 if trial%4==1:d=(b*(a+b)-c*c)/c if b*(a+b)>c*c else b
 x=[F(R.randrange(-10,10),R.randrange(1,10))]
 for g in (a,b,c,d):x.append(x[-1]+g)
 I=(0,1,3,4)
 w={i:1/prod(x[i]-x[j] for j in I if j!=i) for i in I}
 assert tuple(w[i]>0 for i in I)==(False,True,False,True)
 for j in range(3):
  assert sum(w[i]*x[i]**j for i in I)==0
  C['annihilation_checks']+=1
 L=lambda H:sum(w[i]*H[i] for i in I)
 D=b*(a+b)-c*(c+d)
 assert ((c+d)*(a+b+c)*(b+c)-c*(a+b+c+d)*(b+c+d))==d*D
 assert ((a+b)*(b+c)*(b+c+d)-b*(a+b+c)*(a+b+c+d))==-a*D
 C['exact_gap_identities']+=2
 C['equal_gap_product_cases']+=(D==0)
 C['left_larger_cases']+=(D>0)
 C['right_larger_cases']+=(D<0)
 for rep in range(5):
  u,v,z=[F(R.randrange(1,100),R.randrange(1,100)) for _ in range(3)]
  configs=[
   [0,u,0,v,(c+d)/c*v+z],
   [u,0,v,z,0],
   [0,u,v,0,z],
   [(a+b)/b*v+z,v,0,u,0]]
  for j,H in enumerate(configs):
   # Add arbitrary affine datum to independently test affine invariance and hull.
   q,r=[F(R.randrange(-20,21),R.randrange(1,15)) for _ in range(2)]
   HH=[h+q*xx+r for h,xx in zip(H,x)]
   assert literal_hull(x,HH)==P[j]
   assert L(H)==L(HH)
   for i,k in edge[j]:
    assert all(residual(x,HH,i,l,k)>0 for l in range(i+1,k))
   if j==1 or (j==3 and D<=0):assert L(HH)<0
   if j==2 or (j==0 and D>=0):assert L(HH)>0
   C['literal_strict_hull_and_sign_checks']+=1
 if D<0:
  K=w[3]+w[4]*(c+d)/c;assert K<0
  e=-K/(2*(w[1]+w[4]))
  H=[0,e,0,1,(c+d)/c+e]
  assert literal_hull(x,H)==P[0] and L(H)==K/2<0
  C['opposite_case_exact_witnesses']+=1
 if D>0:
  K=w[0]*(a+b)/b+w[1];assert K>0
  e=-K/(2*(w[0]+w[3]))
  H=[(a+b)/b+e,1,0,e,0]
  assert literal_hull(x,H)==P[3] and L(H)==K/2>0
  C['opposite_case_exact_witnesses']+=1
 T=[F(R.randrange(-20,21),R.randrange(1,15))]
 for j in range(3):T.append(T[-1]+F(R.randrange(1,40),R.randrange(1,40)))
 for i,j,k in combinations(range(5),3):
  positive=[z for z,E in enumerate(edge) if (i,k) in E]
  negative=[z for z,h in enumerate(P) if j in h]
  assert len(positive)<=1 and not set(positive)&set(negative)
  A=(x[j]-x[i])*(x[k]-x[j])
  if positive:
   t=T[positive[0]];r=min(abs(tt-t) for tt in T if tt!=t)/2
   Q=lambda v:A*(r*r-(v-t)**2)
  else:Q=lambda v:-A*(1+v*v)
  for z in positive:assert Q(T[z])>0;C['local_positive_controls']+=1
  for z in negative:assert Q(T[z])<0;C['local_negative_controls']+=1
  C['independent_local_quadratics']+=1
 C['rational_gap_banks']+=1
print(json.dumps(C,indent=2,sort_keys=True))
