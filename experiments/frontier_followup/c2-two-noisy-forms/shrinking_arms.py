"""Rational controls for shrinking-arms.md, not a proof of the net bound."""
from fractions import Fraction as Q
from itertools import product


def budgets():
    # Work in logarithms base J throughout. All inequalities are exact.
    count = 0
    for eps in (Q(1, 1000), Q(1, 100), Q(49, 1000)):
        for h in [Q(i, 40) for i in range(40, 201)] + [3+10*eps]:
            for w in [Q(i, 40) for i in range(21)]:
                d = min(-w/2, (h-3)/10-eps)
                l = -Q(1, 2)-d
                lam = (1-h)/2
                alpha = d+lam+2*eps
                assert -Q(1, 4) <= d <= 0 and -h/2 <= l <= d
                assert w+2*d <= 0
                assert w-h <= min(2*l, d+lam)
                assert 1-h+2*d <= alpha
                assert alpha <= -Q(1, 5)+2*eps
                assert alpha+d-l <= -Q(1, 10)+2*eps
                assert d+alpha/2-l <= -3*eps/2
                assert d-(h+alpha)/2-2*l <= -7*eps/2
                # Group endpoints (u,U); verify the width used on a cut.
                for lo in (l, (l+d)/2, d):
                    hi = min(d, lo+2*eps)
                    delta = -Q(1, 2)-hi
                    assert l <= delta <= d
                    assert w+2*delta <= 0
                    assert d-h/2-lo <= alpha+delta
                count += 1
    print(f"logarithmic budget tuples: {count} PASS")


def circle(t):
    """Exact (s, S(s), p(s)) from stereographic t."""
    s = 2*t/(1+t*t)
    cap = (1-t*t)/(1+t*t)
    assert cap > 0 and cap*cap+s*s == 1
    return s, cap, s/cap


def chart():
    count = misses = 0
    r = Q(3, 2)
    for t, dx, dt, B in product(
            (Q(-1, 128), Q(1, 512), Q(0)),
            (Q(1, 4096), Q(-1, 2048)),
            (Q(1, 2**20), Q(-1, 2**36), Q(1, 128)),
            (Q(0), Q(1, 2**48), Q(1, 2**16))):
        s, cap, p = circle(t)
        sy, capy, py = circle(t+dx)
        sj, capj, pj = circle(t+dt)
        u, R = r*(s-sy), r+B
        # Target square: the single radical in the j-score increment.
        square = R*R-(R*sj-u)**2
        base = R*capj+r*(capy-cap)
        predicted = (pj-p)*r*cap**3*(p-py)
        bound = 8*((sj-s)**2+B)*u*u

        def matches(increment):
            low, high = base+increment-bound, base+increment+bound
            return low > 0 and low*low <= square <= high*high
        assert matches(predicted)
        misses += not matches((pj-p)*u)
        count += 1
    assert 0 < misses < count
    print(f"exact chart intervals: {count} PASS; raw tangent outside: {misses}")


def remote():
    count = 0
    for power, short, long, direction in product(
            (14, 24, 40), (1, 4), (4, 16), (-1, 1)):
        T = Q(1, 256)
        L = T/2**power
        alpha = Q(1, 32)
        w = alpha*L
        threshold = alpha*L*L
        b, a = Q(short, 256), Q(long, 256)
        assert b <= a
        bz = 16*L*L/(T*T)
        beta = [(1-bz)/2, (1-bz)/2, bz]
        h = [threshold/4, threshold/4, threshold/(4*bz)]
        assert sum(c*u for c, u in zip(beta, h)) <= threshold
        assert h[2] > 10**5*threshold
        # Construct a chord with both opposite arms bounded from above.
        # Remote penetration is large; the contributed term must be weighted.
        def arm(gap, transverse):
            vals = [-h[0]]
            for k, dist in [(1, L), (2, T)]:
                shift = direction*h[k]/(2*a)
                vals.append(-h[0]+gap*shift+transverse*dist/16)
                assert vals[-1] <= h[k]
            return vals
        near = arm(b, w)
        arm(-a, -w)
        assert abs(near[-1]) > 1000*threshold
        assert sum(c*abs(v) for c, v in zip(beta, near)) <= 2*threshold
        count += 1
    print(f"two arms and remote depths: {count} PASS")


def slopes():
    # Strongly convex quadratic scores on a cut. Vary whether j is ahead
    # of i. The tangent argument also works when curvatures disagree.
    count = 0
    for jgap, gap, n, curvature in product(
            (Q(-1), Q(-1, 4), Q(0), Q(1, 4), Q(1)),
            (-9, -1, 1, 6), range(5), (1, 2, 3)):
        entries = [(Q(0), 0, 1), (jgap, gap, curvature)]
        entries += [(Q(k, 4), (-1)**k*k, 1) for k in range(1, n+1)]
        entries += [(Q(-1, 16), 3, 2)]*8
        ahead = {k for k, (a, _, _) in enumerate(entries) if a > 0}
        if jgap > 0:
            X, Y = ahead, (ahead-{1}) | {0}
        else:
            X, Y = ahead | {0}, ahead | {1}
        k = len(X)
        assert k == len(Y) and 0 < k <= n+1

        def top(v):
            return sum(sorted((a+b*v+c*v*v for a, b, c in entries),
                              reverse=True)[:k])
        for I in (X, Y):
            assert top(0)-sum(entries[i][0] for i in I) <= 1
        step = Q(4, abs(gap))
        assert top(-step)+top(step)-2*top(0) >= step*abs(gap)/2
        count += 1
    print(f"convex cut sums: {count} PASS")


if __name__ == "__main__":
    budgets()
    chart()
    remote()
    slopes()
