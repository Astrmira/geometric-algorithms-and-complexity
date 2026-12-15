"""Exact arithmetic regressions for uniform-cubic.md. Standard library only."""
from fractions import Fraction as F
from itertools import combinations
from math import comb, prod


def det(rows):
    if not rows:
        return 1
    return sum((-1)**j * a * det([r[:j]+r[j+1:] for r in rows[1:]])
               for j, a in enumerate(rows[0]))


def jets():
    """Both the full falling-factorial jet and all deletion minors."""
    checks = 0
    for indices in combinations([-7, -3, -1, 1, 2, 3, 4, 8], 4):
        for denom in (1, 2, 7):
            powers = [F(0)] + [F(i, denom) for i in indices]
            for omit in (None, 0, 1, 2, 3, 4):
                xs = [x for j, x in enumerate(powers) if j != omit]
                a = [[prod(x-i for i in range(k)) for x in xs]
                     for k in range(len(xs))]
                assert det(a) == prod(y-x for x, y in combinations(xs, 2)) != 0
                checks += 1
    bad = [0, 1, 2, 2, 3]
    assert det([[prod(x-i for i in range(k)) for x in bad]
                for k in range(5)]) == 0
    print(f"nonsingular jets and deletion minors: {checks}; collision rejected")


def polynomial(roots):
    out = [1]
    for x in roots:
        old, out = out, [0]*(len(out)+1)
        for j, a in enumerate(old):
            out[j] -= x*a
            out[j+1] += a
    return out + [0]*(5-len(out))


def bins():
    # z_j=b_j*t^j, m is shortest. Use widths rounded UP to the
    # next power of two so every computation is rational.
    labels = ambiguous = biggest = control = 0
    for m in range(1, 5):
        b = [F(1)]*5
        b[m] = F(1, 2**40)
        gamma = b[m]/(2**12)
        tests = [([F(15, 8)]*k) for k in range(1, 5)]
        tests += [[1, 2, 4, 8], [2, 2, 8, 8], [3, 4, 5, 6], [-2, 1, 1, 3]]
        tests += [[F(31, 16)]*4, [F(33, 16)]*4]
        coeffs = [polynomial(r) for r in tests]
        hits = [set() for _ in tests]
        for i in range(4):
            u = 2**i
            n = 2**((12+m*i)//4)
            assert gamma/(b[m]*u**m) <= F(1, n**4) < 16*gamma/(b[m]*u**m)
            control += n
            for j in range(n):
                v = F(u*(n+j), n)
                # Taylor-annihilator: a*z = const*(t-v)^4 on the center.
                a = [F(comb(4,k)*(-v)**(4-k), b[k]) for k in range(5)]
                a = [x/a[m] for x in a]
                assert a[m] == 1 and max(map(abs, a)) == 1
                for offset in (0, F(1,2), F(15,16)):
                    t = v + F(u,n)*offset
                    s = [b[k]*t**k for k in range(5)]
                    assert min(s) == s[m]
                    eps = gamma/s[m]
                    signs = (0,)+tuple((-1)**(j+k) for k in range(1,5))
                    z = [(1+eps*signs[k])*s[k] for k in range(5)]
                    # A coordinate can have absolute error much larger
                    # than gamma; the *combined* slab error stays small.
                    assert max(abs(z[k]-s[k]) for k in range(5)) > 10**5*gamma
                    assert abs(sum(x*y for x,y in zip(a,z))) <= 64*gamma
                    labels += 1
                    for h, p in enumerate(coeffs):
                        c = [p[k]/b[k] for k in range(5)]
                        H = sum(x*y for x,y in zip(c,s))
                        D = sum(abs(x*y) for x,y in zip(c,s))
                        actual = sum(x*y for x,y in zip(c,z))
                        assert H == prod(t-r for r in tests[h])
                        assert abs(H-actual) <= eps*D
                        if abs(H) > eps*D:
                            assert H*actual > 0
                        else:
                            hits[h].add((i,j))
                            ambiguous += 1
        biggest = max(biggest, max(map(len,hits)))
    assert biggest <= 24 and ambiguous > 0
    print("dyadic meshes:", control, "bins;", labels, "labels;",
          ambiguous, "uncertain decisions; max uncertain bins per test:", biggest)


def orders():
    # gamma=h^n, l=h^i, r=h^k, sigma=h^j, h -> 0.
    # Compare twice the distance exponent with twice ord(gamma/l).
    count = 0
    for n in range(2,35):
        for i in range(1,n):
            assert 3*n-2*i > 2*(n-i)
            for k in range(2*i):
                for j in range(1,2*i-k+1):
                    # Twice ord(e/sigma), i.e. four times ord(distance).
                    assert 6*n-4*i-k-j >= 6*(n-i) > 4*(n-i)
                    count += 1
    print("normalized cubic contact exponent cases:", count)


if __name__ == "__main__":
    jets()
    bins()
    orders()
