"""Finite rational regression tests for flat-contact.md. No dependencies."""
from fractions import Fraction as R
from itertools import product


def chart(t, y, h):
    L = t*t + y*y + h*h
    H, B, C, D = (v/(1+L) for v in (2*h, 2*y, 1-L, 2*t))
    assert H*H+B*B+C*C+D*D == 1
    F, G = 2*H-(1-C)*B, H*(H+B)
    assert F == 4*(h*(1+L)-y*L)/(1+L)**2
    assert G == 4*h*(h+y)/(1+L)**2
    return L, F, G


def horn():
    n = 0
    for d in range(8, 22):
        s = R(1, 2**d)
        for k, j in product(range(1, d-2), range(-4, 5)):
            t = s*2**k
            y = R(j, 4)*s**2/t
            h = y*(t*t+y*y)/(1+t*t+y*y)
            L, F, G = chart(t, y, h)
            assert abs(F) <= 4*s**4 and abs(G) <= 16*s**4
            assert y*y*L <= 2*s**4
            assert abs(h-y*t*t/(1+t*t)) <= s**3
            assert abs(L-t*t-y*y) <= s**4
            v = t+s
            assert abs(y*(v*v/(1+v*v)-t*t/(1+t*t))) <= 3*s**3
            n += 1
    print("horn and mesh estimates:", n)
    # Dropping the y^2 term is not a valid common approximation.
    s = R(1, 2**30)
    t = 32*s
    y = s*s/t
    q = -y*y/2
    assert q < -s**3 and q+y*y > s**3
    print("negative control: deleting y^2 reverses a separated sign")


def lifts():
    s, eta = R(1, 2**50), R(1, 2**15)
    n = neg = 0
    for X, Y in product(range(-3, 4), repeat=2):
        t, y = s*eta*X, s*(1+eta*Y)
        # Rational truncation gives smaller residual than required.
        h = y*(t*t+y*y)/(1+t*t+y*y)
        L, F, G = chart(t, y, h)
        assert abs(F) < s**4 and abs(G) < 16*s**4
        for I, J, U, V, W in product((1, 2), (3, 7), (-2, 1), (-1, 3),
                                     (R(-5, 2), R(-13, 2))):
            lam, mu = R(3*I-J, 2), R(J-I, 2)
            target = I*X*X+J*Y*Y+U*X+V*Y+W

            def score(t, y, h, L):
                return (lam*s*(L-2*s*y+s*s)+mu*(h-3*s*s*y+2*s**3)
                        + s*s*eta*(U*t+V*(y-s))+s**3*eta**2*W)
            val = score(t, y, h, L)/(s**3*eta**2)
            assert abs(val-target-mu*eta*Y*(X*X+Y*Y)) < R(1, 10000)
            assert val*target > 0 and abs(val) > R(1, 4)
            assert score(0, 0, 1, 1) > 0
            n += 1
            neg += val < 0
    print("displaced cubic, two residuals, pole:", n, "signs;", neg, "negative")


def cutoff():
    # Scale-normalized quadratics Q(t) with max coefficient one at T=1.
    n = 0
    for a, b, c in product((0, R(1, 1024), R(-1, 16), R(1), R(-1)), repeat=3):
        if max(map(abs, (a, b, c))) != 1 or not c:
            continue
        # On [S/2,S] require one term to dominate both others AND 2/t.
        for d in range(10, 40):
            S = 2**d
            vals = [abs(a), abs(b)*S, abs(c)*S*S]
            if any(R(v, 4) > sum(vals)-v+R(4, S) for v in vals):
                break
        else:
            raise AssertionError("missing cutoff")
        assert max(vals) >= S*R(1, S)  # before division by B(S)=1/S
        assert max(vals)*S >= 1024
        n += 1
    print("partial-free cutoff bands:", n)
    # Lagrange coefficient norm bound for the continuing test.
    m = 0
    for a, b, c in product((-4, 4), repeat=3):
        q2 = 8*(a-2*b+c)
        q1 = 2*(c-a)-R(3, 2)*q2
        q0 = c-q1-q2
        assert [q0+q1*x+q2*x*x for x in (R(1, 2), R(3, 4), 1)] == [a, b, c]
        m = max(m, abs(q0), abs(q1), abs(q2))
    assert m == 192
    print("continuing quadratic: sharp max coefficient at node cap 4:", m)


def clipping_trap():
    # Five alternating private rows can be produced by arbitrary clipping,
    # even with positive vertical derivatives on the sampled strip.
    word = ""
    for n in (1, 3, 5, 7, 9):
        t = R(n, 2)
        fi = t-6
        lj = 1-t*t/100
        # lj*fi+qj = -(t-1)(t-2)(t-3)/100.
        qj = 6-t+(6-11*t)/100
        assert lj*fi+qj == -(t-1)*(t-2)*(t-3)/100
        y = (fi-qj/lj)/2 if t < 4 else fi-1
        small = (t*t+y*y)/10**7
        i = y-fi+small < 0
        j = lj*y+qj+small < 0
        assert lj > R(3, 4)
        if t > 4:
            assert i and j
            j = False
        assert i != j
        word += "i" if i else "j"
    assert word == "ijiji"
    print("negative control: arbitrary clipping gives", word)


if __name__ == "__main__":
    horn()
    lifts()
    cutoff()
    clipping_trap()
