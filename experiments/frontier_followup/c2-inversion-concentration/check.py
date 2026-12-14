"""Exact controls for the projection argument. Standard library only."""
from fractions import Fraction as Q
from itertools import combinations, product
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def norm(a): return dot(a,a)
def div(a,d): return tuple(Q(x,d) for x in a)
def invert(x,p):
    a=sub(x,p)
    return div(a,norm(a))
def test(x,p,c,r2,F):
    m=max(map(abs,c))
    D=norm(sub(p,c))-r2
    e=r2-norm(sub(x,c))
    assert D>=1+m and 0<e<(1+m)*Q(1,F**6)
    y=invert(x,p)
    h=div(sub(c,p),D)
    assert norm(h)<=16 and norm(y)<=Q(1,9)
    assert r2/D**2-norm(sub(y,h))==e/(D*norm(sub(x,p)))
    return y
F=256
R=2**80
p=(0,0,-4)
c=(0,0,R)
xs=[]
for i in range(-12,13):
    t=Q(i,64*R)
    xs.append((2*R*t/(1+t*t),0,2*R*t*t/(1+t*t)))
ys=[test(x,p,c,R**2+Q(1,F**8),F) for x in xs]
assert all(x[1]==0 and x[2]<Q(1,R) for x in xs)
for i,j in combinations(range(len(ys)),2):
    d=norm(sub(xs[i],xs[j]))
    assert d>=Q(1,4*F*F)
    assert norm(sub(ys[i],ys[j]))==d/(norm(sub(xs[i],p))*norm(sub(xs[j],p)))
def proj(y): return y[0],y[1]-y[2]/2
def area(a,b,c):
    x,y=sub(proj(b),proj(a))
    u,v=sub(proj(c),proj(a))
    return abs(x*v-y*u)
vals=[area(*t) for t in combinations(ys,3)]
assert min(vals)>Q(32,F**12)
print('flat xy triangle area=0; after inversion,',len(vals),'triples all above threshold; min double area =',min(vals))
cnt=0
for c in product((-10,0,10),repeat=3):
    p=min([tuple(4*s*(i==j) for i in range(3)) for j in range(3) for s in (-1,1)],key=lambda z:dot(z,c))
    for x in product((Q(-1,2),Q(0),Q(1,2)),repeat=3):
        test(x,p,c,norm(sub(x,c))+Q(1,F**8),F)
        cnt+=1
print('cube identity and bounds:',cnt)
