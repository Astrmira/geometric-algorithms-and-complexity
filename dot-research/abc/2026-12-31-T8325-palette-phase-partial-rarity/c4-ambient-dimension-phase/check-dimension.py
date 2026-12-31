# Exact rational physical checks: eigenframe box and genuine SPD projection lift.
from fractions import Fraction as F
from random import Random
from itertools import product
rng=Random(20261231)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def matvec(A,v): return tuple(dot(r,v) for r in A)
def transpose(A): return tuple(zip(*A))
def matmul(A,B): return tuple(tuple(dot(row,col) for col in transpose(B)) for row in A)
def I(d): return tuple(tuple(F(i==j) for j in range(d)) for i in range(d))
def house(w):
    den=dot(w,w)
    return tuple(tuple(F(i==j)-2*w[i]*w[j]/den for j in range(len(w))) for i in range(len(w)))
def diag(v): return tuple(tuple(v[i] if i==j else F(0) for j in range(len(v))) for i in range(len(v)))
checks=0; banks=0
for d in range(3,8):
    for z in range(15):
        O=matmul(house(tuple(F(rng.randint(1,9)) for _ in range(d))),
                  house(tuple(F(rng.randint(1,9)) for _ in range(d))))
        assert matmul(transpose(O),O)==I(d)
        lam=tuple(F(10)**rng.randint(-4,4) for _ in range(d))
        Q=matmul(matmul(O,diag(lam)),transpose(O))
        v0=tuple(F(rng.choice([-1,1])*rng.randint(1,8),100*d) for _ in range(d))
        ell0=list(F(rng.randint(-4,4)) for _ in range(d))
        ell0[-1]=-dot(ell0[:-1],v0[:-1])/v0[-1]
        assert dot(ell0,v0)==0
        v,ell=matvec(O,v0),matvec(O,ell0)
        c=dot(v,matvec(Q,v))
        b=tuple(abs(t)/(2*d) for t in v0)
        assert c==sum(L*t*t for L,t in zip(lam,v0))
        for mask in product((0,1),repeat=d):
            x0=tuple((-1 if a>0 else 1)*t*off for a,t,off in zip(ell0,b,mask))
            x=matvec(O,x0)
            assert dot(x,matvec(Q,x))+dot(ell,x)-c<0
            assert dot(x,x)<=dot(v,v)
            checks+=1
        banks+=1

# Projection-to-SPD lift through actual nonaxis-aligned frames.
lifts=0
for d in range(3,7):
    for z in range(20):
        O=house(tuple(F(rng.randint(1,9)) for _ in range(d)))
        stock=[(F(-1,2),F(0),*(F(rng.randint(-10,10),10) for _ in range(d-2))),
               (F(1,2),F(0),*(F(rng.randint(-10,10),10) for _ in range(d-2)))]
        for k in range(8):
            stock.append((F(rng.randint(-10,10),10),F(rng.choice([-1,1])*rng.randint(2,10),10),
                          *(F(rng.randint(-10,10),10) for _ in range(d-2))))
        # Ellipse x^2+100y^2<=1/3 strictly selects the endpoints in projection.
        r2=F(1,3)
        margin=min(r2-v[0]**2-100*v[1]**2 for v in stock[:2]); assert margin>0
        eta=margin/(2*(1+max(dot(v[2:],v[2:]) for v in stock)))
        Q=matmul(matmul(O,diag((F(1),F(100),*(eta for _ in range(d-2))))),transpose(O))
        for i,y in enumerate(stock):
            x=matvec(O,y)
            assert (dot(x,matvec(Q,x))<r2)==(i<2)
        lifts+=1
print("Rational nonaxis-aligned SPD eigenbox banks:",banks,"strict vertex checks:",checks)
print("Genuine lifted SPD projections:",lifts)
