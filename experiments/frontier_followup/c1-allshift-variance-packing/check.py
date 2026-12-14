from fractions import Fraction as F
from itertools import combinations
import random

def norm(p):
    return sum(x*x for x in p)
x=(-1,0,0); y=(1,0,0); m=(0,1,0); u=(0,-1,F(1,2))
o=(0,-1,0)
def power(c,R2,p):
    return R2-norm(tuple(a-b for a,b in zip(c,p)))
assert all(power(o,F(9,4),p)>0 for p in [x,y,u])
assert power(o,F(9,4),m)<0
pairs=0
for B in range(24):
    for j in range(B+1):
        z=(F(j+1,1000*(B+2)),F(3,4),0)
        w=(0,0,F(j+1,1000*(B+2)))
        a=tuple(p+q for p,q in zip(z,w))
        b=tuple(p-q for p,q in zip(z,w))
        mu=((1-z[1]-z[0])/2,(1-z[1]+z[0])/2,z[1])
        assert all(t>0 for t in mu)
        assert tuple(sum(t*p[k] for t,p in zip(mu,[x,y,m]))
                     for k in range(3))==z
        assert norm(w)<1-norm(z)
        assert power(o,F(9,4),a)<0 and power(o,F(9,4),b)<0
        # Circumsphere center (0,0,2), radius²=5 pays one sign only.
        assert power((0,0,2),5,a)>0 and power((0,0,2),5,b)>0
        T=1000*(B+2)
        assert power((0,0,T),1+T*T,a)>0>power((0,0,T),1+T*T,b)
        pairs+=1
# Check the exact sunflower rule on random distinct petals and cores.
rng=random.Random(31)
kernels=0
for B in range(5):
    for _ in range(123):
        core=set(range(rng.randrange(4)))
        room=4-len(core)
        U=list(range(len(core),len(core)+(2*B+2)*room))
        rng.shuffle(U)
        petals=[set(U[j*room:(j+1)*room])|core for j in range(2*B+2)]
        for S in [set()]+[set(rng.sample(range(len(core)+len(U)),
                                       rng.randrange(min(2*B,len(core)+len(U))+1)))
                          for _ in range(40)]:
            assert all(S&E for E in petals)==all(S&E for E in petals[:-1])
            kernels+=1
print(pairs,'rational variance blockers with exact one-per-pair payment')
print(kernels,'finite sunflower deletion controls with shared two-budget cap')
