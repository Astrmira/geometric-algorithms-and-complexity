"""Rational controls for the interpolation input, and mixed normal contacts."""
from fractions import Fraction as F
from itertools import product
from math import prod
def mult(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            c[i+j]+=x*y
    return c
def evaluate(a,x):return sum(v*x**j for j,v in enumerate(a))
b=4
nodes=[F(i,b) for i in range(b+1)]
lag=[]
for u in nodes:
    p=[1]
    for v in nodes:
        if v!=u:p=mult(p,[-v/(u-v),1/(u-v)])
    lag.append(p)
bound=max(sum(abs(p[i]) for p in lag) for i in range(b+1))
jets=0
# Implicit boundary x + (1+y)x^2 = y + (1+y)y^2 on [0,1]^2.
for o in nodes:
    for end in nodes:
        if o==end:continue
        d=end-o
        x=o
        def Q(y):return (x-y)*(1+(1+y)*(x+y))
        vals=[Q(o+d*u) for u in nodes]
        coeff=[sum(v*p[i] for v,p in zip(vals,lag)) for i in range(b+1)]
        assert coeff[0]==0 and max(map(abs,coeff))<=5*bound*abs(d)
        for j in range(33):
            t=F(j,32)
            assert evaluate(coeff,t)==Q(o+d*t)
            assert abs(d*t)<=abs(Q(o+d*t))<=5*abs(d*t)
            jets+=1
contacts=0
for x,y,k in product(nodes,nodes,range(-3,4)):
    c=(x-k*y,y-k*x,x*y+k)
    r2=k*k*(1+x*x+y*y)
    def power(a,b):return (a-c[0])**2+(b-c[1])**2+(a*b-c[2])**2-r2
    assert power(x,y)==0
    assert power(x+1,y)==power(x-1,y) and power(x,y+1)==power(x,y-1)
    contacts+=1
print('mixed increment tests',jets,'saddle stationary contacts',contacts)
