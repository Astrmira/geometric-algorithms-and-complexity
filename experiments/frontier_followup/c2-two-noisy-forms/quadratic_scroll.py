"""Exact tests for quadratic-scroll.md."""
from fractions import Fraction as R
from itertools import product


def identities():
    n = 0
    for A, B, C, x, r in product(range(-2, 3), repeat=5):
        J = A+2*B*x+C*x*x
        K = A+B*(x+r)+C*x*r
        assert (B+C*r)*J-(B+C*x)*K == (B*B-A*C)*(x-r)
        n += 1
    print(f"polar curvature identities: {n}")


def four_roots():
    # l_i=1, l_j=x^2; D=q_j-x^2 q_i has four positive roots.
    signs = []
    for k in range(1, 10, 2):
        t = R(k, 2)
        qi, qj = -t*t+10*t-35, 24-50*t
        D = qj-t*t*qi
        assert D == (t-1)*(t-2)*(t-3)*(t-4)
        y = (-qi-qj/t**2)/2
        assert (qi+y)*(qj+t*t*y) < 0
        signs.append("i" if qi+y < 0 else "j")
        # f_i=x^2-10x+35; J=2x. Its weighted curvature
        # (J f_i')'=8x-20 changes sign inside the five rows.
    assert "".join(signs) == "ijiji"
    assert 8*R(1, 2)-20 < 0 < 8*R(9, 2)-20
    print("negative control: unmarked private rows ijiji, four crossings")


def guards():
    n = 0
    for i, j in ((1, 3), (1, 4), (2, 5)):
        def li(t):
            return t*t-i*i

        def lj(t):
            return t*t-j*j

        g = R(i+j, 2)
        for d in (3, 5, 7):
            # Negative at the poles, positive at the chosen guard.
            def qi(t):
                return d*(t-i)**2-1

            def qj(t):
                return d*(t-j)**2-1

            def D(t):
                return li(t)*qj(t)-lj(t)*qi(t)
            assert qi(g) > 0 and qj(g) > 0 and li(g) > 0 > lj(g)
            assert D(i) < 0 < D(g) and D(j) < 0
            n += 1
    print(f"guard/pole sign checks: {n}")


def transfer():
    s = R(1, 2**20)
    n = 0
    for X, Y, u, v, a in product(range(-3, 4), range(-3, 4), (-2, 0, 1),
                                 (-1, 0, 2), (-3, 1, 5)):
        x = s*X
        L, M = 1+u*x*x, x+v*x*x
        y = (X*X+s*Y)/L
        p = X*X-X+R(1, 2)
        target = Y-p-a*X**3
        score = -X*X-s*p+(L-a*M)*y
        assert score*target > 0 and abs(score) > s/4
        n += 1
    print(f"local cubic lift: {n} strict signs")


if __name__ == "__main__":
    identities()
    four_roots()
    guards()
    transfer()
