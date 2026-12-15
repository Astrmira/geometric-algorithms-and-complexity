"""Rational finite controls for algebraic-rate.md (standard library)."""
from fractions import Fraction as Q
from math import comb


def secants():
    count = 0
    for d in range(1, 21):
        for a in range(d+1):
            # h(z) = z^a (1-z)^(d-a), z in [0,1].
            def moment(k):
                return sum(Q((-1)**j*comb(d-a,j), a+j+k+1)
                           for j in range(d-a+1))
            mu = moment(1)/moment(0)
            assert mu == Q(a+1,d+2)
            assert min(mu,1-mu) >= Q(1,1024*d**6)
            count += 1
    print("nonnegative beta polynomials, both normalized moments:", count)


def patch():
    count = 0
    for i in (4,16,256,65536):
        eps = Q(1,i*i)
        for k in range(-50,51):
            # Work in Q[z]/(z^4-Z). No square roots are approximated.
            x = eps*k/7
            Z = x*x+eps*eps
            # y=z-i z^2, so y^2+i^2 Z = z^2(1-2i y).
            left = [2*i*i*Z,0,1,-2*i]
            right = [1,-2*i,2*i*i,0]
            def square(p):
                s = [0]*4
                for a,u in enumerate(p):
                    for b,v in enumerate(p):
                        s[(a+b)%4] += u*v*Z**((a+b)//4)
                return s
            assert square(left) == [Z*u for u in square(right)]
            if 2*eps**2 > x*x:
                assert (2*eps**2-x*x)**4 <= 16*eps**6*Z
            count += 1
    print("quartic extension identities and concavity guards:", count)


if __name__ == "__main__":
    assert __debug__
    secants()
    patch()
