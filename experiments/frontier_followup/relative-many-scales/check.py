"""Deterministic finite checks. No asymptotic or priority inference."""
from fractions import Fraction as F
from itertools import product


def scale_identities():
    # Examples with D integer and real a; avoid floating powers in price identities.
    for D, a in [(2, F(3, 2)), (3, F(2)), (4, F(5, 2)), (5, F(3))]:
        B = 2**60
        # Choose only exact dyadic powers for p**a.
        exponents = [j for j in range(a.denominator, 100, a.denominator)
                     if 30 <= j*a < 60]
        for j in exponents:
            p, pa = F(1, 2**j), F(1, 2**int(j*a))
            # delta^(2D), and hence f^(2D), exactly rational.
            d2D = (pa/p)**D * (1/(pa*B))**(D+1)
            f2D = d2D * p**(2*D)
            assert p**D / pa / f2D == B**(D+1)
            # M may not be integral; evaluate p^-a v^D / M directly.
            weight = (p**D/pa) / (len(exponents)*B**(D+1)*f2D)
            assert weight == F(1, len(exponents))
        print("D=%d a=%s bins=%d: each B=2^60; joint price^%d / B^%d = %d"
              % (D, a, len(exponents), D+1, D+1, len(exponents)))


def walk():
    # Four live variables, sum-zero constraint. Projection has trace 3.
    n = 8
    x = (F(1, 4), F(0), F(-1, 3), F(3, 4))
    moves = []
    for signs in product([-1, 1], repeat=4):
        step = [(F(v)-F(sum(signs), 4))/n**6 for v in signs]
        assert sum(step) == 0
        moves.append(step)
    for i, j in product(range(4), repeat=2):
        avg = sum(d[i]*d[j] for d in moves) / len(moves)
        assert avg == F(4*(i == j)-1, 4*n**12)
    count = 0
    for c in product(range(-2, 3), repeat=4):
        if not any(c):
            continue
        lam = F(1, 128)  # largest tilt used
        increments = []
        for d in moves:
            delta = sum(lam*u*v - 32*lam**2*u**2*(2*w*v+v**2)
                        for u, v, w in zip(c, d, x))
            assert abs(delta) < 1
            increments.append(delta)
        assert sum(delta + delta**2 for delta in increments) <= 0
        count += 1
    print("walk: %d paired directions x %d increments, rational mgf majorant OK"
          % (count, len(moves)))


def patches():
    # Toy two-scale construction: independent optional uniform source labels.
    # q=u^2, p=1/u; identity deletion patches here only test finite identities.
    ulist = [2, 3]
    domains = [list(range(u*u))+[None]*(u**3-u*u) for u in ulist]
    inputs = list(product(*domains))
    rows = []
    for i, u in enumerate(ulist):
        q = u*u
        patch = []
        mask = [int(z[i] is not None) for z in inputs]
        for h in range(q):
            comp = [int(z[i] is not None and z[i] != h) for z in inputs]
            row = [u*((1-F(1, q))*b-d) for b, d in zip(mask, comp)]
            assert sum(row) == 0
            for col, z in enumerate(inputs):
                assert row[col] == u*(int(z[i] == h)-F(mask[col], q))
            patch.append(row)
        for h, row in enumerate(patch):
            for l, other in enumerate(patch):
                assert sum(v*w for v, w in zip(row, other)) / len(inputs) == (
                    F(u, q)*(int(h == l)-F(1, q)))
            for other in rows:
                assert sum(v*w for v, w in zip(row, other)) == 0
        rows.extend(patch)
    print("normalized covariance: %d x %d, two exact blocks, zero cross terms"
          % (len(rows), len(inputs)))
    # Exhaust all restrictions and all upper cutoffs with repeated source labels.
    Y = [0, 0, 0, 1, 2, 3, 4, 4, 5, 6, 7, 8]
    checked = 0
    for bits in range(1, 1 << len(Y)):
        source = [v for i, v in enumerate(Y) if bits & (1 << i)]
        for k in range(1, len(source)+1):
            restrictions = {tuple(h != v for v in source) for h in range(10)}
            small = {r for r in restrictions if sum(r) <= k}
            assert len(small) <= 2*min(len(source), k)**2
            if len(set(source)) > 2*k:
                assert not small
            checked += 1
    print("clones: %d restriction/cutoff pairs OK" % checked)


if __name__ == "__main__":
    scale_identities()
    walk()
    patches()

