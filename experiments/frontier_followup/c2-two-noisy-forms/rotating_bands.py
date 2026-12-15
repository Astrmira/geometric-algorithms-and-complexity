"""Check the identities used by rotating-bands.md using rational arithmetic."""
from fractions import Fraction as Q
from itertools import product


def ruled():
    count = 0
    for i, j, k in product(range(-16,17), range(-3,4), range(4)):
        u = Q(i,5)
        e = Q(j,257)
        a, d = ((u*u,u), (u*u+1,u*u-u), (u*u,0), (u+1,-u*(u+1)))[k]
        metric = (u+1)**2 + 1
        A = metric + a*a
        p = u*a+d
        b0 = -p/A
        b = b0 + e
        h = u*b
        t = -u - b*a
        L = t*t + metric*b*b
        assert L == u*u + 2*u*a*b+A*b*b
        row = (1,h,b,t,L)
        const = (A,-u*p,-p,-u*metric+a*d,u*u*metric+d*d)
        direction = (0,u,1,-a,-2*d)
        y = e*A
        for m in range(5):
            assert row[m]*A == const[m]+y*direction[m]+(m==4)*y*y
        count += 1
    print(f"ruled projection: {count} five-coordinate identities, exact discarded term y^2")


def ellipses():
    # c0=1, a0=3/4: V has eigenvalues 1/4 and -1. Use unnormalized
    # rational eigenvectors (2,-1) and (1,2), of equal norm.
    # q1(h,b)=h^2+3 b^2/4, q2(h,b)=h*b. Set the first equation to
    # zero with u rather than a quadratic radical. The resulting shift
    # in t is higher order and is included in every sign check.
    sigma = Q(1, 2**24)
    count = hits = 0
    for X, Y in product(range(-3,4), repeat=2):
        x, y = sigma*X, sigma*Y
        t0 = 2*x + y
        b = -x + 2*y
        u = -t0-b*(t0*t0+Q(3,4))
        t = -u-b*(u*u+Q(3,4))
        h = b*u
        L = t*t+h*h+b*b
        assert h+t*b+h*h+Q(3,4)*b*b == 0
        assert abs(t*h+L*b+h*b) < 10000*sigma**3
        assert t0*t0+b*b == 5*(x*x+y*y)
        assert -t0*b-Q(3,4)*b*b == 5*(x*x/Q(4)-y*y)
        for A,B,I,J in product((1,4,9), (1,2,5), (-2,3), (-3,2)):
            K = Q(-11,2)
            target = A*X*X+B*Y*Y+I*X+J*Y+K
            mu = Q(4*(A-B),25)
            lam = Q(4*A+B,25)
            assert lam > 0 and abs(mu) <= 4*lam
            assert lam*(t0*t0+b*b)+mu*(-t0*b-Q(3,4)*b*b) == A*x*x+B*y*y
            score = lam*L+mu*h+sigma*(I*(2*t-b)/5+J*(t+2*b)/5)+sigma**2*K
            assert score*target>0 and abs(score) > sigma**2/4
            # fixed pole t=h=0, b=1/8
            assert lam/64+sigma*(-I+2*J)/40+sigma**2*K > 0
            count += 1
            hits += score < 0
    print(f"non-diagonal ellipse lift: {count} strict signs, {hits} hits, fixed pole excluded")


if __name__ == "__main__":
    ruled()
    ellipses()
