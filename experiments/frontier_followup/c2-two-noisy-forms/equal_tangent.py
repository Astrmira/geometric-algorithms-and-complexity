"""Rational interval checks for equal-tangent.md. Python 3.9+, no packages."""
from fractions import Fraction as Q
from math import isqrt
from itertools import combinations, product


def p(n):
    return Q(2)**n


class I:
    """Closed intervals with rational endpoints."""
    def __init__(self, a, b=None):
        self.a = Q(a)
        self.b = self.a if b is None else Q(b)
        assert self.a <= self.b

    def __add__(self, x):
        x = box(x)
        return I(self.a+x.a, self.b+x.b)

    __radd__ = __add__

    def __neg__(self):
        return I(-self.b, -self.a)

    def __sub__(self, x):
        return self+(-x)

    def __rsub__(self, x):
        return (-self)+x

    def __mul__(self, x):
        x = box(x)
        t = [a*b for a, b in product((self.a, self.b), (x.a, x.b))]
        return I(min(t), max(t))

    __rmul__ = __mul__

    def __truediv__(self, x):
        x = box(x)
        assert x.a > 0
        return self*I(1/x.b, 1/x.a)

    def __rtruediv__(self, x):
        return box(x)/self

    def sqrt(self):
        def lower(v):
            return isqrt((v.numerator << 384)//v.denominator)*p(-192)
        a, b = lower(self.a), lower(self.b)+p(-192)
        assert a*a <= self.a and b*b > self.b
        return I(a, b)


def box(x):
    return x if isinstance(x, I) else I(x)


def S(w, r=Q(1)):
    return box(r*r-w*w).sqrt()


def losses():
    count = 0
    for A, D, L in product((p(-5), p(-9)), (p(-4), p(-10)), (p(-5), p(-12))):
        w = A/8
        eta = (w*D*L)**2/100
        # At projection zero the gap is -2 eta. The competing
        # center is transverse to the projected segment.
        offset = S(w)-1-2*eta
        for sign in (-1, 1):
            v = D*sign*L/box(1+(D*L)**2).sqrt()
            gap = S(v)-box(1-w*w-v*v).sqrt()+offset
            assert gap.a > 2*eta
            center_gap = 1-S(w)+offset
            assert center_gap.b < -eta
            tangential = D*w/S(w)
            assert (A*D*L**2*tangential).a > 4*eta
            count += 1
    print(f"wins at endpoints / losses at projected cuts: {count} PASS")


def crossings():
    total = close = far = 0
    for D, L in product((p(-6), p(-11)), (p(-5), p(-12))):
        A = D
        P = A*D
        u = P*L**2
        eta = P*(u/128)**2
        H, J = 1+P/eta, 1+P**2/eta
        assert H*u**2 >= 1 and J*L**2 >= 1
        # Normalized endpoints have transverse coordinate y. Place
        # label centers at its corresponding physical coordinate.
        data = []
        for bucket, j in product((0, 1, 32, 512), (1, 3, 5, 7)):
            y = u*(bucket+Q(j, 8))
            scale = box(1+D*D*(L*L+y*y)).sqrt()
            w = D*y/scale
            assert y < L and w.b < A/8
            data.append((bucket, y, scale, w))

        def deriv(w, y):
            k = box(1+(D*y)**2).sqrt()
            t = D*y/k
            return ((w-t)/S(w-t)+t/S(t))*D/(eta*k*k*k)+2*H*y

        for i, (bucket, y, scale, w) in enumerate(data):
            for sign in (-1, 1):
                v = sign*D*L/scale
                for j, (_, _, _, other) in enumerate(data):
                    if i == j:
                        continue
                    gap = S(v)-box(1-v*v-(w-other)*(w-other)).sqrt()
                    assert gap.a >= eta
                    total += 1
        for a, b in combinations(data, 2):
            i, x, _, wi = a
            j, y, _, wj = b
            if i == j:
                v = (i+Q(1, 2))*u
                assert (deriv(wj, v)-deriv(wi, v)).a > 1/u
                close += 1
            elif j-i >= 16:
                diff = deriv(wj, y)-deriv(wi, x)
                assert diff.a >= H*(y-x)/2
                assert (deriv(wj, (j+Q(1, 2))*u)-deriv(wi, (i+Q(1, 2))*u)).a > 0
                far += 1
    print(f"opposing labels: {total} unit gaps; {close} close and {far} distant derivative pairs PASS")


def narrow():
    matched = naive = 0
    for A, D, sign in product((p(-4), p(-8)), (p(-16), p(-25)), (-1, 1)):
        eta = (A*D)**2/64
        r = Q(3, 2)
        ri = r+eta/(D*D)
        v, w = sign*D/32, A/16
        target = S(w-v, ri)-S(w, ri)
        ws = w*r/ri
        error = S(ws-v, r)-S(ws, r)-target
        assert -eta/4 < error.a <= error.b < eta/4
        matched += 1
        uncorrected = S(w-v, r)-S(w, r)-target
        naive += (uncorrected.a > eta or uncorrected.b < -eta)
    assert naive > 0
    print(f"narrow interval: {matched} corrected PASS; {naive} uncorrected errors above clearance")


if __name__ == "__main__":
    losses()
    crossings()
    narrow()
