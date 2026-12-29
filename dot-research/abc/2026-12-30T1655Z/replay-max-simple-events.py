from fractions import Fraction as F
from itertools import combinations
from math import isqrt
import random,json
from collections import Counter
C=Counter();R=random.Random(28913)
def dd(x,A,T):
 a,b,c=T
 return ((A[c]-A[b])/(x[c]-x[b])-(A[b]-A[a])/(x[b]-x[a]))/(x[c]-x[a])
def sign(x):return (x>0)-(x<0)
def algsign(a,b,D):
 # sign of a+b*sqrt(D), D>0 rational
 if not b:return sign(a)
 if not a:return sign(b)
 if sign(a)==sign(b):return sign(a)
 return sign(a)*sign(a*a-b*b*D)
def root_bracket(B,G,s,pw):
 D=B*B-4*G
 z=isqrt((D.numerator<<(2*pw))//D.denominator)
 lo=F(z,1<<pw);hi=lo+F(1,1<<pw)
 return ((-B+lo)/2,(-B+hi)/2) if s==1 else ((-B-hi)/2,(-B-lo)/2)
def lowerpair(x,A,B,i,j,t):
 h=[z*z*t*t+a*t+b for z,a,b in zip(x,A,B)]
 return all(h[c]>(h[i]*(x[j]-x[c])+h[j]*(x[c]-x[i]))/(x[j]-x[i]) for c in range(len(x)) if c not in [i,j])
def make(k):
 x=list(map(F,[16**i for i in range(k)]))
 A0=[-2*b**3 for b in x];B0=[b**4 for b in x]

 # Direct unperturbed closed-form certificate (no genericity assumption).
 base=[]
 for I in combinations(range(k),3):
  i,j,l=I
  a,b,c=[x[q] for q in I]
  D=(a+c)*b+a*c
  assert D>0
  assert dd(x,A0,I)==-2*(a+b+c)
  assert dd(x,B0,I)==(a+b+c)**2-D
  for s in [-1,1]:
   ok=True
   for q,d in enumerate(x):
    if q in I:continue
    # residual=(d-a)(d-c)(d-b)(d-a-b-c-2*s*sqrt(D))
    p=(d-a)*(d-c)*(d-b)
    v=algsign(p*(d-a-b-c),-2*s*p,D)
    assert v
    C['unperturbed_closed_form_outsider_signs']+=1
    if v<0:ok=False
   assert ok==(j==i+1)
   if ok:
    br=root_bracket(-2*(a+b+c),(a+b+c)**2-D,s,96)
    base.append((I,s,br))
 assert len(base)==(k-1)*(k-2)
 base.sort(key=lambda c:c[2][0])
 assert all(a[2][1]<b[2][0] for a,b in zip(base,base[1:]))
 C['unperturbed_exact_strict_events']+=len(base)
 C['unperturbed_disjoint_root_brackets']+=len(base)

 times={(i,j):x[i]+x[j]+2*isqrt(int(x[i]*x[j])) for i,j in combinations(range(k),2)}
 for i,j in times:assert lowerpair(x,A0,B0,i,j,times[i,j])
 for trial in range(30):
  eps=F(1,2**(40+trial))
  A=[a+eps*R.randint(-100,100) for a in A0]
  B=[b+eps*R.randint(-100,100) for b in B0]
  if not all(lowerpair(x,A,B,i,j,t) for (i,j),t in times.items()):continue
  tr=[(I,dd(x,A,I),dd(x,B,I)) for I in combinations(range(k),3)]
  if any(a*a-4*b==0 for I,a,b in tr):continue
  good=True
  for (I,a,b),(J,c,d) in combinations(tr,2):
   if a==c:
    if b==d:good=False;break
   else:
    v=-(b-d)/(a-c)
    if v*v+a*v+b==0:good=False;break
  if good:break
 else:raise AssertionError('genericity')
 C['strict_all_pair_exposure_witnesses']+=len(times)
 C['exact_distinct_quadratic_resultants']+=len(tr)*(len(tr)-1)//2
 ev=[]
 for I,Bc,Gc in tr:
  D=Bc*Bc-4*Gc
  if D<0:continue
  i,j,l=I
  for s in [-1,1]:
   ok=True
   for q in range(k):
    if q in I:continue
    w=(x[q]-x[i])/(x[l]-x[i])
    aa=x[q]**2-(1-w)*x[i]**2-w*x[l]**2
    bb=A[q]-(1-w)*A[i]-w*A[l]
    cc=B[q]-(1-w)*B[i]-w*B[l]
    # reduce quadratic residual mod v²+Bc v+Gc, then evaluate exactly
    r=bb-aa*Bc;t=cc-aa*Gc
    z=algsign(t-r*Bc/2,s*r/2,D)
    assert z!=0
    if z<0:ok=False
    C['exact_algebraic_outsider_signs']+=1
   if ok:ev.append((I,Bc,Gc,s))
 assert len(ev)==(k-1)*(k-2)
 C['actual_simple_lower_events']+=len(ev)
 C['rational_source_banks']+=1
 return x,A,B,ev
family=[]
for k in range(5,13):
 x,A,B,ev=make(k);family.append((x,A,B,ev));print(k,len(ev),flush=True)
print(json.dumps(dict(C),sort_keys=True))
