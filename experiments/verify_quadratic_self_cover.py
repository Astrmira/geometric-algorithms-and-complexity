"""Exact finite checks for note 40. Uses only the Python standard library."""

from itertools import combinations, product


def check(ok, message):
    if not ok:
        raise ValueError(message)


def codewords(k, count):
    """Greedy search. An odd step permutes all 16k-bit strings."""
    length = 16*k
    mask = (1 << length) - 1
    words = []
    for i in range(mask + 1):
        x = (i * 0x9E3779B97F4A7C15) & mask
        if all(2*(x ^ y).bit_count() >= 9*k for y in words):
            words.append(x)
            if len(words) == count:
                return [tuple(1 if (w >> i) & 1 else -1 for i in range(length))
                        for w in words]
    raise ValueError("insufficient codewords")


def axis(x):
    """Read the binary digits of x in base four."""
    return sum(((x >> j) & 1) << (2*j) for j in range(x.bit_length()))


def blocks(k):
    return [(i, a, b) for i in range(k + 1)
            for a in range(0, 1 << (k-i), 2) for b in range(0, 1 << i, 2)]


def membership(k, label, cell):
    i, a, b = label
    x, y = cell
    return ((x >> i), (y >> (k-i))) == (a, b)


def row_vector(k, block, label):
    i, a, b = label
    x, y = axis(a << i), axis(b << (k-i))
    u, v = 9 * 16**(k-i), 9 * 16**i
    coeffs = [0] * (1 + 4*k)
    coeffs[0] = 3 * 16**k - u*x*x - v*y*y
    j = 1 + 4*block
    coeffs[j:j+4] = [2*u*x, -u, 2*v*y, -v]
    return tuple(coeffs)


def column_vector(cells):
    vec = [1]
    for a, b in cells:
        x, y = axis(a), axis(b)
        vec.extend((x, x*x, y, y*y))
    return tuple(vec)


def dot(a, b):
    return sum(x*y for x, y in zip(a, b, strict=True))


def squared(a, b):
    return sum((x-y)**2 for x, y in zip(a, b, strict=True))


def one_block(k):
    n = 1 << k
    labels = blocks(k)
    check(4*len(labels) == (k+3)*n, "incorrect number of labels")
    rows = [row_vector(k, 0, label) for label in labels]
    traces = {}
    for cell in product(range(n), repeat=2):
        vector = column_vector([cell] + [(0, 0)]*(k-1))
        mask = 0
        for j, label in enumerate(labels):
            score = dot(rows[j], vector)
            hit = membership(k, label, cell)
            check(score > 16**k if hit else score < -(16**k), "score margin")
            mask |= int(hit) << j
        traces[cell] = mask
    if k <= 3:
        idx = {s: j for j, s in enumerate(labels)}
        for chosen in range(1 << len(labels)):
            seen = 0
            for start in range(0, n, 2):
                x = start + ((chosen >> idx[0, start, 0]) & 1)
                y = 0
                for i in range(1, k+1):
                    a = x >> i
                    y *= 2
                    y += (a & 1) ^ ((chosen >> idx[i, a & ~1, y]) & 1)
                hit = traces[x, y]
                check(not (hit & (chosen | seen)), "bad routing")
                seen |= hit
            check((seen | chosen) == (1 << len(labels))-1, "missing label")
    return labels, traces


def finite_instance(k):
    n = 1 << k
    labels, traces = one_block(k)
    rows = [row_vector(k, j, label) for j in range(k) for label in labels]
    m = len(rows)
    heavy = []
    for cells in product(traces, repeat=k):
        edge = sum(traces[c] << (j*len(labels)) for j, c in enumerate(cells))
        if n * edge.bit_count() >= m:
            column = column_vector(cells)
            for i, row in enumerate(rows):
                value = dot(row, column)
                check(value != 0 and (value > 0) == bool(edge & (1 << i)), "sign factor")
            heavy.append((edge, column))
    check(heavy, "no heavy queries")
    tau = min(s.bit_count() for s in range(1 << m) if all(s & e for e, _ in heavy))
    check(2*tau >= m, "integral lower bound")
    check(all(n * e.bit_count() >= m for e, _ in heavy), "fractional solution")

    length = 16*k
    codes = codewords(k, m)
    check(all(dot(x, y) <= 7*k for x, y in combinations(codes, 2)), "code angle")
    b = 1 + 2 * max(sum(map(abs, r)) for r in rows)
    originals = [(b, *row) for row in rows]
    normals = [(0, *(b*b*x for x in col)) for _, col in heavy]
    scale = 4 * (1 + max(sum(map(abs, p)) for p in originals + normals))
    points = [p + (0,)*length for p in originals]
    points += [v + tuple(scale*x for x in code) for code in codes for v in normals]
    check(len(set(points)) == len(points), "duplicate point")
    check(all(len(p) == 20*k + 2 for p in points), "dimension")

    def expected(i, j):
        if j < m:
            return i < m
        gj, which = divmod(j-m, len(heavy))
        if i < m:
            return bool(heavy[which][0] & (1 << i))
        return (i-m)//len(heavy) == gj

    # Calculate all source-to-target comparisons directly. For copied sources
    # in the last three axes, every right hand side gains an equal squared norm.
    norms = [sum(x*x for x in p) for p in points]
    side = 5
    by_radius = {}
    for p in product(range(1, side+1), repeat=3):
        by_radius.setdefault(dot(p, p), []).append(p)
    sources = max(by_radius.values(), key=len)
    check(len(sources) >= 2, "need distinct sources")
    offset = dot(sources[0], sources[0])
    for i, u in enumerate(points):
        for j, v in enumerate(points):
            delta = norms[j] - squared(u, v)
            check(delta != 0 and (delta > 0) == expected(i, j), "local comparison")
            check(((2*side)**2*delta + offset > 0) == expected(i, j), "copied comparison")
    for u, v in combinations(sources, 2):
        check(dot(u, u) == dot(v, v), "a source can cover an external target")
    print(f"k={k}, rows={m}, heavy={len(heavy)}, core={len(points)}, "
          f"comparisons={len(points)**2}, integer optimum={tau}, LP <= {n}")


if __name__ == "__main__":
    for k in (1, 2):
        finite_instance(k)
    for k in (3, 4, 5, 6):
        labels, traces = one_block(k)
        words = codewords(k, k*len(labels))
        check(all(dot(x, y) <= 7*k for x, y in combinations(words, 2)), "code")
        print(f"k={k}, one-block incidences={len(labels)*len(traces)}, codewords={len(words)}")
