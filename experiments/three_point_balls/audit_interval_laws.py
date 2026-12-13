"""Independent finite checks for 108-111. No path or geometry routines imported."""
from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import ceil, comb, prod


def sparse_law(weights):
    # Digit 0 changes first. States 0, 1, 2 are empty, good, blocked.
    # At output 1, the event "score >= 1" has initial values 0 at low 0,
    # [0,1,0] at low 1 and [1,0,1] at low 2 (if the start is good).
    # Score arriving at low output 1 is read directly from its three starts.
    a, g, b = weights
    total = a + g + b
    usable = Q(a + g, total)
    law = Counter()
    for s in product(range(3), repeat=9):
        if not (mass := prod(weights[i] for i in s)):
            continue
        row = s[1::3]
        for i in range(3):
            if row[i] == 2:
                continue
            z = 3*i
            high = ((s[z] == 1 and row[i] == 1) or
                    (s[z+1] == 1 and i == 1) or (s[z+2] == 1 and i != 1))
            if high:
                law[i] += mass
                for y in range(3):
                    if y == i or row[y] == 2:
                        continue
                    part = row[i+1:y+1]
                    if 2 not in part:
                        law[i, y, sum(part)] += mass
    count = 0
    for i, y in product(range(3), repeat=2):
        if i == y:
            continue
        length = max(0, y-i)
        for q in range(length+1):
            factor = (Q(comb(length, q)*g**q*a**(length-q), total**length)
                      if length else usable)
            assert law[i, y, q] == law[i]*factor
            count += 1
    return count


def rows(mask):
    # Two independent binary letters. Compute the ellipse with its true
    # endpoints; separately specify which input/output pairs visit the row.
    words = list(product(range(2), repeat=2))
    base = 2**384
    x0, x1 = 8*2**64, 8*2**128
    y0, y1 = Q(1, 2**24), Q(1, 2**72)
    xs = [x0, x1]
    ys = [y0, y1]
    scale = 2**520
    pts = {(a, t): (1, Q(x := xs[a[0]] + base*xs[a[1]], scale), Q(x*x, scale**2),
                    y := ys[t[0]] + ys[t[1]]/base, y*y) for a, t in product(words, repeat=2)}
    coeff = []
    for i, fixed, h in product(range(2), repeat=3):
        swap = mask >> (2*i+fixed) & 1
        cx = base*xs[fixed] if not i else 0
        cy = ys[fixed] if i else 0
        radius = base**i * xs[h]//8
        cx += radius
        cy += ys[h ^ swap]/base**i
        c = (base**i*radius)**2
        coeff.append((radius**2-cx**2-c*cy**2, 2*scale*cx, -scale**2, 2*c*cy, -c))
    assert len(set(coeff)) == 8
    hits = {}
    for (a, t), col in pts.items():
        mark = 0
        for i, row in enumerate(coeff):
            f = sum(x*y for x, y in zip(col, row))
            assert f
            if f > 0:
                mark |= 1 << i
        hits[a, t] = mark
    return pts, coeff, hits


def reset(mask, hits):
    # The word boundary discards the old identifier, even if it was blocked.
    words = list(product(range(2), repeat=2))
    for chosen in range(256):
        f = {a: -max(hits[a, t].bit_count() for t in words if not chosen & hits[a, t])
             for a in words}
        value = f.copy()
        paths = {(a, a): 0 for a in words}
        for j in range(2):
            nxt, ext = {}, {}
            for z in words:
                fixed = z[1-j]
                line = 2*j + fixed
                swap = mask >> line & 1
                full = not chosen & (3 << (2*line))
                for b in range(2):
                    if b != z[j] and (swap or not full):
                        continue
                    y = list(z)
                    y[j] = b ^ swap
                    out = tuple(y)
                    inc = int(z[j] < b)
                    nxt[out] = max(nxt.get(out, -10), value[z]+inc)
                    for (a, w), prev in paths.items():
                        if z == w:
                            ext[a, out] = prev + inc
            value, paths = nxt, ext
        for key, gain in paths.items():
            assert not hits[key] & chosen and hits[key].bit_count() == gain
        assert value == {t: max(f[a]+v for (a, w), v in paths.items() if w == t)
                         for t in words}
        assert max(value.values()) <= 0 and sum(value.values()) >= sum(f.values())


def navigation():
    # Two opposite directions in one 3-dimensional block. Test all queries,
    # including light ones. Use the actual squared-distance comparison.
    labels, targets = {}, {}
    eta, rho = Q(1, 64), Q(1, 16)
    layouts = {1: rows(6), -1: rows(9)}
    scale = 1 << max(ceil(abs(v)).bit_length() for _, rr, _ in layouts.values()
                     for row in rr for v in row)
    den = scale * max(Q(v).denominator for _, rr, _ in layouts.values()
                      for row in rr for v in row)
    den *= max(Q(v).denominator for cc, _, _ in layouts.values()
               for col in cc.values() for v in col)
    for direction, (cols, coeff, hits) in layouts.items():
        for i, row in enumerate(coeff):
            h, j, k, l, r = [Q(v, scale) for v in row]
            assert max(abs(v) for v in (h, j, k, l, r)) <= 1
            labels[direction, i] = ((-1+eta**2*h)/rho, eta**2*j/rho, eta**2*k/rho,
                                    direction, eta*l, eta*r)
        for key, (_, x, xx, y, yy) in cols.items():
            raw = (rho, rho*x, rho*xx, direction, eta*y, eta*yy)
            targets[direction, key, hits[key]] = tuple(2**24 * den * v for v in raw)
    p = list(labels.values()) + list(targets.values())
    assert len(set(p)) == len(p)
    mult = max(Q(v).denominator for pt in p for v in pt)
    core = [tuple(int(v*mult)*18 for v in pt)+(0, 0, 0) for pt in p]
    assert all(v*mult == int(v*mult) for pt in p for v in pt)
    n, q = len(labels), list(targets)
    count = 0
    for source in ((0, 0, 0), (1, 2, 3), (3, 1, 2)):
        s = (0,)*6 + source
        for j, t in enumerate(core):
            dist = sum((x-y)**2 for x, y in zip(s, t))
            for i, u in enumerate(core):
                if j < n:
                    want = i < n
                elif i < n:
                    sign, k = list(labels)[i]
                    want = sign == q[j-n][0] and (q[j-n][2] >> k & 1)
                else:
                    want = q[i-n][0] == q[j-n][0]
                diff = dist - sum((x-y)**2 for x, y in zip(u, t))
                assert diff > 0 if want else diff < 0
                count += 1
    return count


if __name__ == "__main__":
    laws = sum(sparse_law(w) for w in ((0, 3, 1), (2, 3, 5), (4, 1, 0)))
    for mask in range(16):
        reset(mask, rows(mask)[2])
    print(f"{laws} exact predecessor identities, {16*256} reset states, "
          f"{navigation()} navigation signs")
