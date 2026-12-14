import random
from fractions import Fraction as F
rng=random.Random(512)
count=0
core=0
both=0
for B in range(8):
  for _ in range(420):
    fam=[[(rng.choice([-2,-1,0,1,2]),rng.randrange(-5,6))
          for i in range(rng.randrange(0,32))]
         for lev in range(2)]
    thresh=sorted(set(F(-b,a) for level in fam for a,b in level if a))
    sample=([-20,20]+thresh+
            [(a+b)/2 for a,b in zip(thresh,thresh[1:])] if thresh else [0])
    nums=lambda t,r: [sum(a*t+b>=0 for a,b in l) for l in r]
    pick=lambda l:(sorted([(a,b) for a,b in l if a>0],
                          key=lambda p:F(-p[1],p[0]))[:B+1]+
                   sorted([(a,b) for a,b in l if a<0],
                          key=lambda p:F(-p[1],p[0]),reverse=True)[:B+1]+
                   [(a,b) for a,b in l if a==0 and b>=0][:B+1])
    thin=list(map(pick,fam))
    assert all(len(l)<=3*(B+1) for l in thin)
    for t in sample:
      assert [n>B for n in nums(t,fam)]==[n>B for n in nums(t,thin)]
      core+=1
    C=sum(a==0 and b>=0 for l in fam for a,b in l)
    if C<=B and min(max(nums(t,fam)) for t in sample)>B:
      K=(B+2-C)//2
      t=next(t for t in thresh
             if sum(a>0 and a*t+b>=0 for l in fam for a,b in l)>=K)
      assert sum(a<0 and a*t+b>=0 for l in fam for a,b in l)>=K
      both+=1
    count+=1
print(count,'finite threshold tables;',core,'exact core decisions;',both,'two-sided witnesses')

O=(F(1),F(1),F(0))
radius2=2
tri=((0,0,0),(2,0,0),(0,2,0))
for t in (F(-11,3),F(0),F(2,7)):
  c=(1,1,t)
  assert all(sum((a-b)**2 for a,b in zip(v,c))==radius2+t*t for v in tri)
  for v in tri+((2,1,3),(3,2,-5),(-1,-1,F(4,7))):
    assert radius2+t*t-sum((a-b)**2 for a,b in zip(v,c))==(
           radius2-sum((a-b)**2 for a,b in zip(v,O))+2*t*v[2])
print('27 rational circum-elevation and strict power controls')
