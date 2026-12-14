from fractions import Fraction as F
from itertools import product
def val(c,t):return sum(q*t**i for i,q in enumerate(c))
def diff(c,t):return sum(i*q*t**(i-1) for i,q in enumerate(c) if i)
def top(c,t):
    h=sorted((abs(q)*t**i,i) for i,q in enumerate(c))
    if h[-1][0] and h[-1][0]>K*h[-2][0]:return h[-1][1]
b=4;K=100*(b+1)**4
counts=[0,0]
for d,p in product(([1,2,-3,4,1],[1,0,2**100,0,1],[0,1,2,0,0]),repeat=2):
    for k in range(-128,129):
        t=F(2)**k
        j=top(d,t)
        if j is None:continue
        a=[q-F(p[j],d[j])*w for q,w in zip(p,d)]
        i=top(a,t)
        if i is None:continue
        assert i!=j
        rate=abs((diff(p,t)*val(d,t)-diff(d,t)*val(p,t))/val(d,t)**2)
        approx=abs(a[i]/d[j])*t**(i-j-1)*abs(i-j)
        assert approx/2<=rate<=2*approx
        counts[int(i<j)]+=1
assert min(counts)>0
print('Direct / reciprocal derivative controls:',counts)
n=0
for t,u,p,q,w,R in product([F(1,128),F(1),F(7)], [F(-5),F(0),F(1,2),F(1000)],[-1,0,5],[-2,0,3],[-3,0,1],[1,2,4]):
    for r,z in [(t,t),(1/t,t),(2+(1-t*t)/(1+t*t),2*t/(1+t*t))]:
        x,y=r*(1-u*u)/(1+u*u),2*r*u/(1+u*u)
        power=(x-p)**2+(y-q)**2+(z-w)**2-R*R
        sep=(r*r+(z-w)**2+p*p+q*q-R*R)/r-2*(p*(1-u*u)+2*q*u)/(1+u*u)
        assert power==r*sep
        d=x*x+y*y+z*z
        inv=(x/d-p)**2+(y/d-q)**2+(z/d-w)**2-R*R
        assert inv*d==1-2*(p*x+q*y+w*z)+d*(p*p+q*q+w*w-R*R)
        n+=1
print('Power and inversion controls:',n)
