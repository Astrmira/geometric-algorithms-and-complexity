"""Exact chamber, interpolation and Taylor controls."""
from fractions import Fraction as Q
from math import prod
import sympy as S
nodes=[Q(-7),Q(-2),Q(1),Q(4),Q(13)]
count=0
for k,j,ints in [(1,0,(2,3)),(2,2,(0,3))]:
    for t in [Q(0),Q(1,3),Q(1)]:
        for r in [Q(0),Q(2,3),Q(1)]:
            u,v=[nodes[i]*(1-z)+nodes[i+1]*z for i,z in zip(ints,[t,r])]
            weights=[(a-u)*(a-v)/prod(a-b for b in nodes if b!=a) for a in nodes]
            assert sum(weights)==sum(a*b for a,b in zip(nodes,weights))==0
            assert all(x*(-1 if i==k else 1)>=0 for i,x in enumerate(weights))
            assert sum(x*a*a for a,x in zip(nodes,weights))==1
            f=lambda x:-1/(x-nodes[j])
            for i,a in enumerate(nodes):
                if i==j:continue
                for s in [u,v]:
                    assert abs(a-s)/abs(nodes[j]-s)==abs(a-nodes[j])*abs(f(a)-f(s))
            count+=1
print('real simple spectral chambers incl. ties:',count)
x,y,h,t,p,m,z=S.symbols('x y h t p m z',positive=True)
zero=lambda f:S.simplify(f)==0
D=x-y
W=x+y
phi=S.sqrt((1+h*x)*(1-h*y))
assert zero(2*phi.diff(x,y)*W-phi.diff(x)-phi.diff(y))
assert zero((phi-1-h*D/2)*(phi+1+h*D/2)+h*h*W*W/4)
P=S.sqrt((1+z*x*y*y)*(1-z))
assert zero(P.diff(z).subs(z,0)+(1-x*y*y)/2)
assert zero(P.diff(z,2).subs(z,0)+(1+x*y*y)**2/4)
for Y in [S.sqrt(p+m*t*t),S.sqrt(t*t+1/p),S.sqrt(p*(1+t*t))]:
    G=S.sqrt(1-x)*S.sqrt(1+Y*Y)
    assert S.factor((1+x*Y*Y)*G.diff(x,t)-x*Y*Y.diff(t)*G.diff(x)-Y*Y/2*G.diff(t)+Y*Y.diff(t)/2*G)==0
print('radical PDE, two Taylor coefficients, three coordinate charts verified')
