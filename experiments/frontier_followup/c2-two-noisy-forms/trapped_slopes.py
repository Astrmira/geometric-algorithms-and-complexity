"""Finite exact controls for trapped-slopes.md. No third-party dependencies."""
from fractions import Fraction as Q
from itertools import product


def budgets():
    n = 0
    for z in [2, 4, 64, 2**16]:
        L = Q(1, z**128)
        d, l, w = z*L, L/z, L/z**64
        h0 = w*d
        J = z**512
        assert d*d < w and h0/l**2 == Q(1, z**61)
        assert J*l*l*d*d == 1 and d**4 < h0
        assert d*z*z*h0/l == L**2/z**59
        for H in (J, J**2, J**5):
            sqrtH = z**(256*({J: 1, J**2: 2, J**5: 5}[H]))
            assert sqrtH**2 == H
            target = sqrtH/d
            assert 1/(l*w) < target
            assert (z**33+sqrtH*L/z**27)*z**8/L**2 < target
            n += 1
    print(f"power budgets: {n} PASS")


def arms():
    # Thin strips with opposite arm x-slopes, small transverse y-slopes.
    # For both arms the score relative to i starts >= -h0, ends <= h0.
    n = 0
    for z in (2, 4, 64):
        L = Q(1, z**128)
        d, l, w = z*L, L/z, L/z**64
        h0 = w*d
        for gap, gap2, chord, sign in product((d, l), (d, l), (l, d), (-1, 1)):
            # Force the short arm to move outwards. The long arm moves
            # inwards and can change by more than h0.
            dx = sign*h0/(2*gap)
            for ax, ay in [(sign*gap, w/8), (-sign*gap2, -w/8)]:
                shift = ax*dx+ay*chord
                assert shift <= h0
                assert abs(dx/chord) <= h0/(l*l)
                assert abs(ax) >= l
                assert abs(shift) <= z**2*h0
                for theta in (Q(1, 4), Q(3, 4)):
                    for start in [-h0, h0-shift]:
                        assert abs(start+theta*shift) <= 2*z*z*h0
                        n += 1
    print(f"two-arm projections: {n} PASS")


def sums():
    n = inside = 0
    # At the crossing location 0 the designated i has score zero. The
    # sampled j has bounded error but can be above, tied, or hidden.
    for jgap, slope, far, near in product(
            (Q(-1), Q(-1, 2), Q(0), Q(1, 8), Q(1)),
            (-5, -1, 1, 7), range(3), (0, 1, 13, 65)):
        lines = [(Q(0), 0), (jgap, slope)]
        lines += [(Q(4+v), 2-v) for v in range(far)]
        lines += [(Q((v % 5)-2, 16), (3*v)%19-9) for v in range(near)]
        B = {i for i, (a, _) in enumerate(lines) if a > Q(1, 8)}
        inside += 1 in B
        U, V = (B, (B-{1}) | {0}) if 1 in B else (B | {0}, B | {1})
        k = len(U)
        assert k == len(V) and k > 0

        def top(x):
            return sum(sorted((a+b*x for a, b in lines), reverse=True)[:k])
        E, delta = Q(2), abs(slope)
        for group in [U, V]:
            assert top(0)-sum(lines[i][0] for i in group) <= E
        assert abs(sum(lines[i][1] for i in U)-sum(lines[i][1] for i in V)) == delta
        length = 4*E/delta
        assert top(length)+top(-length)-2*top(0) >= length*delta/2
        n += 1
    assert 0 < inside < n
    print(f"top-k cuts: {n} PASS ({inside} replacements, {n-inside} additions)")


if __name__ == "__main__":
    budgets()
    arms()
    sums()
