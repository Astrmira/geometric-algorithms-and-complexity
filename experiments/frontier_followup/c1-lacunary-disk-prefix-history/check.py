"""Exact finite checks for the lift, history charge and long-history family."""
from fractions import Fraction as F
from itertools import product, combinations
def dist(a,b):return sum((x-y)**2 for x,y in zip(a,b))
P=[(i,i**2) for i in (1,3,4,7,2,6,5,8)]
N=len(P)
delta=F(1,10**8)
zz=[delta**(N-i) for i in range(N)]
lift=0
for a in product(range(-2,4),repeat=2):
    for r in range(1,25):
        power=[dist(a,x)-r-F(1,2) for x in P]
        for j in range(1,N+1):
            lam=0 if j==N else F(1,10**4)/zz[j-1]
            assert [i for i,v in enumerate(power) if v<0 and i<j]==[i for i,(v,z) in enumerate(zip(power,zz)) if v+z*z+lam*z<0]
            lift+=1
# Circumcenter records under all choices of retained labels (label 1 forced).
records=0
for g in combinations(range(N),3):
    a,b,c=(P[i] for i in g)
    def row(b):
        return (2*(b[0]-a[0]),2*(b[1]-a[1]),dist(b,(0,0))-dist(a,(0,0)))
    x,y,z=row(b);u,v,w=row(c)
    o=F(z*v-w*y,x*v-u*y),F(x*w-u*z,x*v-u*y)
    r=dist(a,o)
    assert tuple(i for i in range(N) if dist(P[i],o)==r)==g
    bad=[i for i in range(N) if dist(P[i],o)<r]
    if 0 in bad:continue
    d=len(set(g)-{0});l=sum(i<=max(g) for i in bad)
    for q in (F(1,5),F(1,2),F(3,4)):
        total=0
        for bits in product((0,1),repeat=N-1):
            S=[0]+[i+1 for i,b in enumerate(bits) if b]
            if all(i in S for i in g) and all(i not in S for i in bad if i<=max(g)):
                total+=q**sum(bits)*(1-q)**(N-1-sum(bits))
        assert total==q**d*(1-q)**l
        records+=1
m=24
A=[(x,1-x*x/2) for x in (F(i,4*(m+1)) for i in range(1,m+1))]
B=[(0,F(i,4*(m+1))-F(1,2)) for i in range(1,m+1)]
for X in A:
    for j,Y in enumerate(B):
        x=X[0];b=-Y[1]
        t=(1-3*x**4/4-b*b)/(2*(1+x*x/2+b))
        a=x**3/2+t*x
        center=a,t
        r=dist(X,center)
        assert dist(Y,center)==r and all(dist(pt,center)>r for pt in A+B[:j] if pt!=X)
print('PASS: lift tests',lift,'Bernoulli triple identities',records,'quadratic strict cross-pairs',m*m)
