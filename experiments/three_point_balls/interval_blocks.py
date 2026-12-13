"""Checks of the reset tables (109), sparse paths and group choice (110)."""

from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from interval_switches import all_queries, table


def short_rows():
    # Two ternary words.  The low word sees the high input, and conversely.
    rng = Random(109)
    words = list(product(range(3), repeat=2))
    w = [F(1, 256 ** (4 * (1 + 3**i))) for i in range(3)]
    u = [8 / a for a in w]
    v = [F(1, 256 ** (3 * 3**i)) for i in range(3)]
    base = 2**1024
    ans = 0
    for layer in range(2):
        scale = base**layer
        for address in range(3):
            inp, out, gates = table([3], rng, False)
            traces = {(a, out[t][0]): hit for a, t, hit, _ in all_queries(inp, out, gates)}
            x0 = base * u[address] if layer == 0 else 0
            y0 = v[address] if layer == 1 else 0
            for h in inp:
                # Coefficients normalized so the x^2 term is one.
                radius = scale / w[h]
                xx = x0 + radius
                yy = y0 + v[out[h][0]] / scale
                b = (scale * radius)**2
                row = (xx**2 + b * yy**2 - radius**2, -2*xx, -2*b*yy, b)
                for a, t in product(words, repeat=2):
                    x, y = u[a[0]] + base*u[a[1]], v[t[0]] + v[t[1]] / base
                    eval_row = x*x + sum(k*z for k, z in zip(row, (1, x, y, y*y)))
                    address_ok = (a[1] if not layer else t[0]) == address
                    hit = address_ok and (traces[a[layer], t[layer]] >> h & 1)
                    assert eval_row * (-1 if hit else 1) > 0
                    ans += 1
    return ans


def sparse():
    # 0 empty, 1 unselected, 2 selected. Check all possible starts/endpoints.
    ans = 0
    for seed in (1, 4, 11):
        inp, out, gates = table([2, 2, 2], Random(seed), False)
        queries = list(all_queries(inp, out, gates))
        for status in product(range(3), repeat=len(inp)):
            good = sum(1 << k for k, z in enumerate(status) if z == 1)
            bad = sum(1 << k for k, z in enumerate(status) if z == 2)
            costs = [0] * len(inp)
            for a, _, hit, _ in queries:
                if not hit & bad:
                    costs[a] = min(costs[a], -(hit & good).bit_count())
            f = {i: costs[i] for i in inp if status[i] == 1}
            for layer in gates:
                new = f.copy()
                for line, pi in layer.values():
                    lo, hi = line
                    if pi != [0, 1]:
                        continue
                    if hi in f and status[lo] != 2:
                        new[lo] = max(new.get(lo, -100), f[hi])
                    if lo in f and status[hi] != 2:
                        new[hi] = max(new.get(hi, -100), f[lo] + status[hi])
                f = new
            brute = {}
            for a, b, hit, need in queries:
                if status[a] == 1 and need is not None and not need & bad:
                    val = costs[a] + (good & hit).bit_count()
                    brute[b] = max(brute.get(b, -100), val)
            assert f == brute and all(v <= 0 for v in f.values())
            ans += 1
    return ans


def product_angles(seed):
    # Work with pairs representing complex numbers of norm one.
    def mul(z, w):
        return z[0]*w[0] - z[1]*w[1], z[0]*w[1] + z[1]*w[0]

    def unit(t):
        return (1 - t*t) / (1 + t*t), 2*t / (1 + t*t)

    b = 2
    groups = range(4)
    base = 2**16
    inp, out, gates = table([3], Random(seed), False)
    traces = {(a, out[t][0]): hit for a, t, hit, _ in all_queries(inp, out, gates)}
    w = [F(1, base ** (4 * (1 + 3**i))) for i in range(3)]
    angles = {(j, i): mul(unit(F(j + 1, 160)), unit(F(1, base ** (3 * 3**i))))
              for j in groups for i in range(3)}
    ans = 0
    for pair in combinations(groups, b):
        for t in product(range(3), repeat=b):
            p, q = (angles[j, i] for j, i in zip(pair, t))
            c0 = 1 + (p[0]*q[0] + p[1]*q[1])/2
            # Z/sqrt(2) from the product of two linear cosine factors.
            z = tuple(r / c0 for r in (p[0]+q[0], p[1]+q[1])) + tuple(
                -r / (2*c0) for r in mul(p, q))
            norm_sq = 2 * sum(r*r for r in z)
            for a in inp:
                u = w[a]/16
                axis = 2*u / (1 + norm_sq*u*u)
                rho = u*axis
                assert axis*axis + rho*rho*norm_sq == 2*rho < 1
                for j, h in product(groups, inp):
                    v = angles[j, out[h][0]]
                    dist_sq = (w[h]-axis)**2 + sum(
                        (r-2*rho*s)**2 for r, s in zip(v + mul(v, v), z))/2
                    hit = j in pair and (traces[a, t[pair.index(j)]] >> h & 1)
                    assert (dist_sq - 1) * (-1 if hit else 1) > 0
                    ans += 1
    return ans


if __name__ == "__main__":
    print(f"{short_rows():,} dyadic rows, {sparse():,} sparse states, "
          f"{sum(map(product_angles, (0, 2))):,} exact sphere signs OK")
