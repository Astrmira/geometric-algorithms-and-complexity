from fractions import Fraction as F
from itertools import product
def u(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(v,w):return sum(x*y for x,y in zip(v,w))
def add(v,w):return tuple(x+y for x,y in zip(v,w))
def det(v,w):return v[0]*w[1]-v[1]*w[0]
def norm(v):return dot(v,v)
def run(m,a,b):
    U=[u(F(1,2**j)) for j in range(1,m+1)]+[u(F(0))]
    assert all(det(v,w)<0 and dot(v,w)>0 for v,w in zip(U,U[1:]))
    allowed=U[:-1]+[u(F(1,2**(m+4)))]
    # All actual allowed axes not explicitly indexed are between u(0) and u(2^-m).
    # Every direction in this tail arc lies within half of that angle of one endpoint.
    bis=add(U[-2],U[-1]); tail=dot(bis,U[-1])**2/norm(bis)
    L=1/(a+(b-a)*tail)
    worst=max(dot(v,w)**2 for i,v in enumerate(allowed) for j,w in enumerate(U) if i!=j)
    H=1/(a+(b-a)*worst); assert L<H
    # rational radius, find dyadic whose exact square is strictly between L,H.
    lo,hi=F(0),F(4)
    for _ in range(10000):
        rho=(lo+hi)/2
        if rho*rho<=L:lo=rho
        elif rho*rho>=H:hi=rho
        else:break
    else:raise AssertionError("no radius")
    p=rho*rho
    assert p*(a+(b-a)*tail)>1
    fail=m+1
    for v in U[:-1]:assert p*b>1
    fits=0
    for i,v in enumerate(allowed):
        for j,w in enumerate(U):
            if i==j:continue
            # Test both antipodes, explicitly with rational radius and rational unit axes.
            for s in (1,-1):
                x=tuple(s*rho*z for z in w)
                assert a*norm(x)+(b-a)*dot(v,x)**2<1;fits+=1
    return fail,fits
out=[0,0,0]
for m,(a,b) in product((1,2,3,5,10,20,40,80),((F(1,4),F(1)),(F(99,100),F(1)),(F(1,1024),F(1)))):
    f,g=run(m,a,b);out[0]+=1;out[1]+=f;out[2]+=g
print(*out)
