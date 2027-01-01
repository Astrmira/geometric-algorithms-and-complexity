from fractions import Fraction as Q
from itertools import product
from math import comb
from random import Random
import json

def area():
 n=0
 for i in range(1001):
  u=Q(i,1000);m=u*u
  if u<Q(1,2):A=m;B=Q(0)
  else:B=(2*u-1)**2/2;A=m-B
  assert A+B==m and 0<=B<=A<=1;n+=1
 return n
def family():
 n=0
 for j in range(401):
  b=Q(1,4)+Q(j,400)*(Q(1,3)-Q(1,4));a=1-3*b
  def f(vals):return max(sum(vals),1-max(vals))
  E=sum(Q(1,8)*f(v)for v in product((a,b),repeat=3))
  assert E==Q(3,4)
  H=a/8+5*b/8-b*b/2-a*b/4
  assert H==Q(1,8)+b*b/4>=Q(9,64)
  n+=1
 return n

def expansion():
 n=0
 for ef in (Q(1,10),Q(1,100),Q(1,1000),Q(1,10000)):
  z=Q(1,4)+7*ef/64;A=3*z-3*ef*z*z+ef*ef*z**3;B=1-z+ef*z
  linear=Q(3,4)+Q(9,64)*ef
  assert abs(A-linear)<=ef*ef and abs(B-linear)<=ef*ef;n+=2
 return n

def finite():
 rng=Random(96234);n=0;conv=0
 for d in range(2,6):
  for h in range(24):
   N=rng.randrange(2,6);r=rng.randrange(2,5);M=N*r
   q=sorted(Q(rng.randrange(101),100)for _ in range(M))
   # Exact expectation difference in common refinement: sample enumeration may use fewer cells at larger d.
   step=[q[(j//r)*r]for j in range(M)]
   err=sum(a-b for a,b in zip(q,step))/M;assert 0<=err<=Q(1,N)
   for _ in range(200):
    I=[rng.randrange(M)for x in range(d)]
    def f(z):return max(sum(z[i]for i in I),1-max(z[i]for i in I))
    assert abs(f(q)-f(step))<=sum(abs(q[i]-step[i])for i in I);n+=1
    q2=sorted(Q(rng.randrange(101),100)for _ in range(M))
    t=Q(rng.randrange(11),10);m=[t*a+(1-t)*b for a,b in zip(q,q2)]
    assert f(m)<=t*f(q)+(1-t)*f(q2);conv+=1
 return dict(quantile_coupling_controls=n,convexity_controls=conv)
if __name__=='__main__':print(json.dumps(dict(conditional_area_checks=area(),optimal_two_point_laws=family(),second_order_checks=expansion(),finite=finite()),sort_keys=True))
