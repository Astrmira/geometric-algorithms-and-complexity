"""复算 1491 的最优子空间、两种列费用与三角形独立性，以及 1492 的消元。"""
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations_with_replacement, product
from random import Random


def span(vectors):
    out = {0}
    for x in vectors:
        if x not in out:
            out |= {y ^ x for y in out}
    return frozenset(out)


def dimension(space):
    size = len(space)
    assert size > 0 and not size & (size-1)
    return size.bit_length() - 1


@lru_cache(maxsize=None)
def subspaces(width):
    # 用逐点添入直至闭包的办法枚举二元域上的全部子空间。
    root = span(())
    all_spaces = {root}
    pending = [root]
    while pending:
        old = pending.pop()
        for x in range(1, 1 << width):
            if x not in old:
                new = old | frozenset(y ^ x for y in old)
                if new not in all_spaces:
                    all_spaces.add(new)
                    pending.append(new)
    return tuple(all_spaces)


@lru_cache(maxsize=None)
def indices(c, d):
    # 按最大坐标分块，使旧坐标和仅用一次新坐标的部分排在最前。
    if d == 0:
        return (0,)
    if c == 0:
        return ()
    return indices(c-1, d) + tuple(m | (1 << (c-1)) for m in indices(c, d-1))


def val(x, c, d):
    return sum(1 << i for i, mask in enumerate(indices(c, d)) if x & mask == mask)


def bits(c, d):
    return (1 << len(indices(c, d))) - 1


def dense(columns, weights, c, d, lam):
    spaces = [span(val(x, c, d) for x in col) for col in columns]
    scale = sum(weights)
    # 将有理目标同乘正整数，所有最优性比较都精确。
    scores = {}
    for s in subspaces(len(indices(c, d))):
        gain = sum(w * dimension(s & b) for b, w in zip(spaces, weights))
        scores[s] = lam.numerator * gain - scale * lam.denominator * dimension(s)
    best = max(scores.values())
    maxima = [s for s in scores if scores[s] == best]
    common = frozenset().union(*maxima)
    assert scores[common] == best
    return common, len(maxima)


def check_table(rows, columns, weights, base):
    length = 3
    h = 2
    lam = [Q(base**d, 2) for d in range(h+1)]
    mass = sum(weights)
    target = {}
    ties = 0
    for d in range(h+1):
        for c in range(length+1):
            target[c, d], count = dense(columns, weights, c, d, lam[d])
            ties += count > 1
    out = [set() for _ in columns]
    kept = set()
    for j, col in enumerate(columns):
        if lam[-1] * weights[j] >= mass:
            kept.add(j)
            assert all(val(x, c, h) in target[c, h] for x in col for c in range(length+1))
        else:
            out[j].update(range(1, length+1))
    failures = 0
    jumps = 0
    for d in range(1, h+1):
        total = excess = 0
        for c in range(1, length+1):
            before, now = target[c-1, d], target[c, d]
            oldmask = bits(c-1, d)
            assert all((a & oldmask) in before for a in now)
            kernel = frozenset(a for a in now if a & oldmask == 0)
            last = len(indices(c-1, d))
            qmask = bits(c-1, d-1)
            projected = frozenset((a >> last) & qmask for a in kernel)
            total += dimension(kernel)
            choose = []
            cost = 0
            for j, col in enumerate(columns):
                for v in sorted(col):
                    w = val(v, c-1, d-1)
                    if w in target[c-1, d-1]:
                        if val(v, c, d-1) not in target[c, d-1]:
                            jumps += 1
                            out[j].add(c)
                    elif w in projected:
                        choose.append(w)
                        cost += weights[j]
                        out[j].add(c)
                        failures += 1
                        break
            assert lam[d-1] * cost <= mass * dimension(span(choose)) <= mass * dimension(kernel)
            excess += cost
        cap = sum(w * dimension(span(val(x, length, d) for x in col))
                  for col, w in zip(columns, weights))
        assert total * mass <= lam[d] * cap
        assert excess <= base * cap

    marked = 0
    tested = 0
    for row in rows:
        chosen = {}
        for j in sorted(kept):
            for u, v in product(sorted(row), sorted(columns[j])):
                if u == v:
                    continue
                c = ((u ^ v) & -(u ^ v)).bit_length()
                tested += 1
                if c in out[j] or c in chosen:
                    continue
                d = next(d for d in range(1, h+1) if val(v, c, d) in target[c, d])
                assert val(v, c-1, d-1) not in target[c-1, d-1]
                cut = len(indices(c-1, d)) + len(indices(c-1, d-1))
                polynomials = [
                    p for p in range(1, 1 << cut)
                    if all((p & t).bit_count() % 2 == 0 for t in target[c, d])
                    and (p & val(u, c, d)).bit_count() % 2
                ]
                chosen[c] = (d, polynomials[0], u)
                marked += 1
        for c, (d, poly, u) in chosen.items():
            assert (poly & val(u, c, d)).bit_count() % 2
            for later, (dt, _, ut) in chosen.items():
                if later > c and d == dt:
                    assert not (poly & val(ut, c, d)).bit_count() % 2
        for d in range(1, h+1):
            assert sum(dd == d for dd, _, _ in chosen.values()) <= dimension(
                span(val(u, length, d) for u in row))
    return tested, marked, failures, jumps, ties


def dot(u, v):
    return sum(x*y for x, y in zip(u, v))


def resolve(basis, target):
    # 非零主元逐列消去。若目标不在现有张成空间则返回空标记。
    width = len(basis)
    mat = [list(map(Q, line)) for line in zip(*basis, target)]
    for i in range(width):
        j = next(j for j in range(i, len(mat)) if mat[j][i])
        mat[i], mat[j] = mat[j], mat[i]
        mat[i] = [x / mat[i][i] for x in mat[i]]
        for j in range(len(mat)):
            if j != i and mat[j][i]:
                mat[j] = [x-mat[j][i]*y for x, y in zip(mat[j], mat[i])]
    if any(line[-1] for line in mat[width:]):
        return None
    return [mat[i][-1] for i in range(width)]


def real_table(rng):
    m, n = 6, 12
    x = [Q(rng.randrange(-9, 10), 2**rng.randrange(4)) + Q(1, 2**rng.randrange(200, 951))
         for _ in range(2*m)]
    remainders = []
    fallback = 0
    for _ in range(n):
        y = [rng.choice(x), Q(rng.randrange(-5, 6), 2**rng.randrange(4))]
        table = []
        for i in range(m):
            p = [Q(0)]*(2*m)
            p[2*i:2*i+2] = [Q(rng.randint(-3, 3), rng.randint(1, 3)) for _ in range(2)]
            q = [Q(rng.randint(-3, 3), rng.randint(1, 3)) for _ in range(2)]
            table.append((dot(x, p)+dot(y, q), p, q))
        anchors = []
        for entry in sorted(table, key=lambda r: abs(r[0])):
            d, p, q = entry
            coef = resolve([t[2] for t in anchors], q)
            if coef is None:
                anchors.append(entry)
                continue
            w = [p[i]-sum(z*t[1][i] for z, t in zip(coef, anchors)) for i in range(2*m)]
            residual = dot(w, x)
            assert residual == d-sum(z*t[0] for z, t in zip(coef, anchors))
            if d and abs(residual) < abs(d)/2:
                assert 2*max(abs(t[0]) for t in anchors)*sum(map(abs, coef)) > abs(d)
                fallback += 1
            elif d:
                remainders.append((residual, w))
    basis = []
    for d, w in sorted(remainders, key=lambda p: abs(p[0])):
        c = resolve([a[1] for a in basis], w)
        if c is None:
            basis.append((d, w))
            continue
        k = max(i for i, z in enumerate(c) if z)
        assert dot(c, [a[0] for a in basis]) == d
        assert abs(basis[k][0]) <= abs(d) <= abs(basis[k][0]) * sum(map(abs, c))
    return len(remainders), fallback


def main():
    rng = Random(1491)
    planes = list(subspaces(3))
    assert len(planes) == 16 and len(subspaces(6)) == 2825
    values = []
    for _ in range(44):
        cols = rng.sample(planes, 4)
        values.append(check_table(planes, cols, [rng.randint(1, 3) for _ in cols], rng.choice((3, 4, 5))))
    summary = [sum(u) for u in zip(*values)]
    assert all(summary)
    print("二元域前缀核验，向量对、行记录、列核费用、商维跳跃和并列最优次数", *summary)
    real = [real_table(rng) for _ in range(26)]
    print("有理数消元，余项和改用列主项的次数", *(sum(u) for u in zip(*real)))


if __name__ == "__main__":
    main()
