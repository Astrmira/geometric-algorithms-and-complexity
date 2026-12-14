from fractions import Fraction as Q
import sympy as s
u,a,c,d=s.symbols("u a c d")
for p in range(7):
    G=sum((j+3)*u**j for j in range(-p,11))
    T=s.expand(u**(p+1)*G.diff(u))
    assert T.coeff(u,p)==0
checks=0
for e in range(1,13):
    for h in map(Q,range(1,16)):
        for start in map(Q,range(1,31)):
            for direction in [-1,1]:
                end=start+direction*h
                if end<=0:continue
                v=abs(end**e-start**e)
                w=h*(start+h)**(e-1)
                assert w/2**(e-1)<=v<=e*w
                checks+=1
print("residue cancellation through pole order 6; oriented increments",checks)
for R,Z,order in [(u,u**2,0),(1/u,1/u**2,2),(u**2,u**3,0),(1/u,u,1)]:
    G=(a+c*Z+d*(R**2+Z**2))/R
    assert s.cancel(G*R-a-c*Z-d*(R**2+Z**2))==0
    B=[s.limit(u**(2*order)*entry,u,0,dir='+') for entry in [1,R,Z,R**2+Z**2]]
    assert all(x.is_finite for x in B) and max(B)>0
print("four meromorphic chart controls verified")
