from fractions import Fraction as F
from itertools import product
# Exact small identity-digit table and three clones. Powers chosen before δ.
C=2**16
K=8
delta=F(C)**(-100)
sites=[]
for h in range(3):
    X=F(C)**(-4*(1+3**h))
    Y=F(C)**(-3*3**h)
    for f in (1,36,1296):
        sites.append((X*f,Y))
sites.sort(reverse=True)
dist=lambda x,y:x*x+(delta*y)**2+(delta*y)**4
assert all(dist(*s)>K*K*dist(*z) for s,z in zip(sites,sites[1:]))
tests=hits=0
for a,t in product(range(3),repeat=2):
    u=F(C)**(-4*(1+3**a))/16
    B=2*u/(1+u*u)
    T=F(C)**(-3*3**t)
    for j,(x,y) in enumerate(sites):
        h=j//3
        hsp=-2*B*x+B*B*(y-T)**2
        power=dist(x,y)+hsp
        assert all(z!=0 for z in (hsp,power,x-B,x*x+hsp))
        assert (power<0)==(hsp<0 and x<B)==(x*x+hsp<0)==(a<h<=t)
        tests+=1;hits+=int(power<0)
print('exact comparisons',tests,'hits',hits,'norm gaps',len(sites)-1)
