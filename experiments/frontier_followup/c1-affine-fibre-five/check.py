from fractions import Fraction as F
import random
rng=random.Random(103)
count=0
for _ in range(10000):
  rho=F(rng.randrange(100),200)
  a=F(rng.randrange(1,257),2**rng.randrange(12))
  z=F(rng.randrange(-50,51),17)
  pos={j:z+a*(j+rho*F(rng.randrange(-24,25),24))
       for j in (-1,0,1,2,3)}
  c={}
  for j in (0,2):
    lo=(pos[j-1]+pos[j])/2
    hi=(pos[j]+pos[j+1])/2
    c[j]=lo+F(rng.randrange(1,30),30)*(hi-lo)
    assert -a*(F(1,2)+rho)<c[j]-z-j*a<a*(F(1,2)+rho)
    assert abs(c[j]-pos[j]) < a*(F(1,2)+rho)
  assert a*(1-2*rho)<c[2]-c[0]<a*(3+2*rho)
  assert min(pos[0]-pos[-1],pos[1]-pos[0])>=a*(1-2*rho)
  count+=1
width=0
for _ in range(10000):
  gaps=[rng.randrange(1,500) for _ in range(4)]
  t=[0]
  for g in gaps:t.append(t[-1]+g)
  u,v=t[1],t[3]
  lo=v-u-F(gaps[2]+gaps[1],2)
  hi=v-u+F(gaps[3]+gaps[0],2)
  assert lo >= F(v-u,2)>0
  for _ in range(3):
    a=F(rng.randrange(1,500),rng.randrange(1,500))
    z=F(rng.randrange(-50,51),17)
    cu=z+u*a+a*(-F(gaps[0],2)+F(rng.randrange(1,30),60)*(gaps[0]+gaps[1]))
    cv=z+v*a+a*(-F(gaps[2],2)+F(rng.randrange(1,30),60)*(gaps[2]+gaps[3]))
    assert lo*a<cv-cu<hi*a
    width+=1
print(count,'perturbed affine timing controls;',width,'unsymmetric timing interval controls')
