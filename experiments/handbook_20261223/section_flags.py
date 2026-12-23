"""笔记 930。用整数齐次坐标重建面格，核对退化切面和插入费用。"""
from functools import cache
from itertools import combinations, product
from math import factorial, gcd


if not __debug__:
    raise RuntimeError("请保留断言")


def dot(h, v):
    return sum(x * y for x, y in zip(h, v))


def canonical(v):
    g = gcd(*v)
    assert g and v[-1]
    return tuple(x // g if v[-1] > 0 else -x // g for x in v)


def unit(d, i):
    return tuple(int(t == i) for t in range(d))


def shapes(d):
    a = tuple(product((-1, 1), repeat=d))
    b = tuple(tuple(s * x for x in unit(d, i))
              for i in range(d) for s in (-1, 1))
    for vs, hs in ((a, b), (b, a)):
        yield frozenset(v + (1,) for v in vs), tuple(h + (-1,) for h in hs)
    c = ((0, 0), (2, 0), (0, 2))
    vs = frozenset(v + z + (1,) for v in c for z in product((-1, 1), repeat=d-2))
    hs = ((-1, 0) + (0,) * (d-1), (0, -1) + (0,) * (d-1),
          (1, 1) + (0,) * (d-2) + (-2,))
    yield vs, hs + tuple(h + (-1,) for h in b if not h[0] and not h[1])


@cache
def facets(vs, hs):
    # 各面都是若干紧约束的交，取极大真子面即可。
    sets = {frozenset(v for v in vs if not dot(h, v)) for h in hs}
    return tuple(a for a in sets if a and a != vs
                 and not any(a < b < vs for b in sets))


@cache
def flags(vs, hs):
    if len(vs) == 1:
        return 1
    fs = facets(vs, hs)
    assert fs and frozenset().union(*fs) == vs
    return sum(flags(f, hs) for f in fs)


@cache
def edges(vs, hs):
    if len(vs) == 2:
        return frozenset((tuple(sorted(vs)),))
    return frozenset().union(*(edges(f, hs) for f in facets(vs, hs)))


def clip(vs, hs, h):
    sides = {v: dot(h, v) for v in vs}
    if min(sides.values()) >= 0 or max(sides.values()) <= 0:
        return None
    sec = {v for v in vs if not sides[v]}
    for v, w in edges(vs, hs):
        if sides[v] * sides[w] < 0:
            sec.add(canonical(tuple(sides[v]*b-sides[w]*a for a, b in zip(v, w))))
    assert all(not dot(h, v) for v in sec)
    sec = frozenset(sec)
    return (sec, sec.union(v for v in vs if sides[v] < 0),
            sec.union(v for v in vs if sides[v] > 0))


def insert(root, cuts, d):
    cells = [root]
    sizes = []
    for h in cuts:
        nxt = []
        for vs, hs in cells:
            split = clip(vs, hs, h)
            if split is None:
                nxt.append((vs, hs))
                continue
            sec, left, right = split
            hh = hs + (h,)
            assert flags(left, hh)+flags(right, hh) <= flags(vs, hs)+2*d*flags(sec, hh)
            nxt.extend(((left, hh), (right, hh)))
        cells = nxt
        sizes.append(sum(flags(vs, hs) for vs, hs in cells))
    return sizes


def allowance(root, cuts, d):
    # 独立按标签子集枚举截面，不读取插入所得的室。
    counts = [0] * (d+1)
    for s in range(d+1):
        for subset in combinations(cuts, s):
            vs, hs = root
            for h in subset:
                split = clip(vs, hs, h)
                if split is None:
                    break
                vs, hs = split[0], hs + (h,)
            else:
                counts[s] += flags(vs, hs)
    return sum((2**s * factorial(d) // factorial(d-s)) * x
               for s, x in enumerate(counts))


def run(d):
    allcuts = through = tight = arr = 0
    for case, root in enumerate(shapes(d)):
        vs, hs = root
        if case < 2:
            assert flags(vs, hs) == 2**d * factorial(d)
        for normal in product((-1, 0, 1), repeat=d):
            if next((x for x in normal if x), 0) != 1:
                continue
            for c in (-1, 0, 1):
                h = normal + (c,)
                split = clip(vs, hs, h)
                if split is None:
                    continue
                sec, left, right = split
                hh = hs + (h,)
                lhs = flags(left, hh) + flags(right, hh)
                rhs = flags(vs, hs) + 2*d*flags(sec, hh)
                assert lhs <= rhs
                allcuts += 1
                through += bool(vs & sec)
                tight += lhs == rhs
        u = tuple(1 if i % 2 == 0 else -1 for i in range(d))
        cuts = (u + (0,), (1,) * d + (-1,), unit(d, 0)+(0,),
                unit(d, 1)+(0,), u + (0,), (1,) * d + (0,))
        for order in (cuts, cuts[::-1]):
            for j, size in enumerate(insert(root, order, d), 1):
                assert size <= allowance(root, order[:j], d)
                arr += 1
        for fn in (flags, facets, edges):
            fn.cache_clear()
    assert allcuts and tight and through
    print("维数、实切、通过旧顶点、等号及排列前缀数", d, allcuts, through, tight, arr)


if __name__ == "__main__":
    for dim in range(2, 5):
        run(dim)
