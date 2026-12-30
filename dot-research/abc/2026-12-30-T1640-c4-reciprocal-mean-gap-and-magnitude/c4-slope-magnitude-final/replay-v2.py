from magnitude import *
from itertools import product
import random
rng=random.Random(728);RL=F(15811,5000);RH=F(8101,2500)
assert RL*RL<10<F(21,2)<RH*RH
tests=0;directions=0
# Rational unit direction via rational circle parametrization; rotate diag(r,1/r).
for n in range(42):
 r=RL+(RH-RL)*F(rng.randrange(101),100);k=F(rng.randrange(-50,51),rng.randrange(1,50));X=(1-k*k)/(1+k*k);Y=2*k/(1+k*k)
 a=r*X*X+Y*Y/r;c=r*Y*Y+X*X/r;b=(r-1/r)*X*Y
 assert a*c-b*b==1 and a+c==r+1/r
 for m in map(F,[-20,-3,-1,0,1,3,20]):
    p=c*m+b;q=a*m-b;assert p+q==(r+1/r)*m;directions+=1
    for sg in (-1,1):
       # Generate threshold triple on the forbidden side, with one actual
       # literal slope inequality forced to fail by the trace identity.
       for _ in range(8):
          z=m+F(rng.randrange(-20,21),10);P=p+F(rng.randrange(-30,31),10);Q=q+F(rng.randrange(-30,31),10)
          A,B=RL+1/RL,RH+1/RH
          if sg==1:
             if P+Q>=min(A*z,B*z):Q=min(A*z,B*z)-P-F(1,50)
          else:
             if P+Q<=max(A*z,B*z):Q=max(A*z,B*z)-P+F(1,50)
          rows=slope_rows(1,sg,z,P,Q,RL,RH)
          # Literal slope test independent of row construction.
          assert not ((m>z and p<P and q<Q) if sg==1 else (m<z and p>P and q>Q))
          I={1:angle(m),29:angle(p),57:angle(q),87:(F(1),F(1))}
          upper=[]
          for row in rows:upper.append(sum(w*(I[i][1] if w>=0 else I[i][0]) for i,w in row))
          # Some exact row may be equality and interval ambiguity; conservative grid
          # outward rounding and generic values normally give a strict enclosure.
          if min(upper)>0:
             assert min(upper)<F(1,10**20)
          tests+=1
# Earlier sign-only one-direction rule holds, but trace magnitude is wrong.
m=F(1);p=F(1);q=F(1)
assert p+q>0 and p>=m and q>=m
assert p+q<(RL+1/RL)*m
rows=slope_rows(1,1,F(9,10),F(11,10),F(11,10),RL,RH)
print('actual reciprocal directions',directions,'exact slope angular disjunction controls',tests,'sign-only failure',m,p,q)

# Independent nonreciprocal triangular maps with positive slopes.
m=F(1);p=F(1);q=F(1,2)
assert p+q>0 and p>=m
assert p+q<2*m
r=slope_rows(1,1,F(9,10),F(21,20),F(11,20),F(1),RH)
print("nonreciprocal sign-only failure",m,p,q)
