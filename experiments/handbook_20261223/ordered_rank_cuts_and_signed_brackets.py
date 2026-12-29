"""核验 2083 至 2086 的切口选择、分母两端和弦高。"""
from functools import lru_cache
from itertools import combinations, combinations_with_replacement
from fractions import Fraction as F
from random import Random


@lru_cache(None)
def trees(lo, hi):
    # 每份路径给出一个整数集合，元素为切口位置的两倍。
    if lo == hi:
        return ((frozenset(),),)
    result = []
    for i in range(lo, hi):
        for a in trees(lo, i):
            for b in trees(i + 1, hi):
                result.append(tuple(x | {2 * i + 1} for x in a + b))
    return tuple(result)


def verify_paths():
    total = 0
    for n in range(3, 9):
        for system in trees(0, n - 1):
            for i, j in combinations(range(n), 2):
                assert any(2 * i < x < 2 * j for x in system[i] & system[j])
            for low in range(1, n // 4 + 1):
                for high in range(4 * low, n + 1):
                    for sign in (-1, 1):
                        for start in range(0, n, high):
                            # 直接检查最后一项的切口可以负责之前所有远项。
                            group = range(start, min(start + high, n))
                            items = [i for i in group if not any(
                                2 * low <= sign * (x - 2 * i) <= 2 * high
                                for x in system[i])]
                            if sign == -1:
                                items.reverse()
                            if not items:
                                continue
                            v = items[-1]
                            options = [x for x in system[v] if
                                       2 * low <= sign * (2 * v - x) <= 2 * high]
                            assert len(items) <= 2 * low + 1 + low * len(options)
                            for u in items:
                                if abs(v - u) > 2 * low:
                                    assert any(x in system[u] and
                                               0 < sign * (x - 2 * u) < 2 * low
                                               for x in options)
                            total += 1
    return total


def verify_brackets():
    choices = [0, 0]
    for a, u, x, y, v, b in combinations_with_replacement(range(1, 17), 6):
        far = x * y >= a * b
        denom = v if far else u
        assert a * denom <= x * y <= b * denom
        choices[int(far)] += 1
        assert a * y <= x * y <= b * x
    # 刻意构造两种只能用单侧分母的情形。
    assert 3 * 3 < 2 * 8 and 2 * 2 <= 3 * 3 <= 8 * 2
    assert 7 * 7 > 2 * 8 and 2 * 8 <= 7 * 7 <= 8 * 8
    return choices


def make_path(keys, p, tree, sign):
    # 键中包含其他行的标号，故路径上的阈值可切在任意两项之间。
    row_rank = [i for i, x in enumerate(keys) if x[1] is not None]
    i = row_rank[p]
    if sign < 0:
        i = row_rank[-1-p]
    cuts = {}
    for s in tree[i]:
        j = s // 2
        g = sum(k <= j for k in row_rank)
        if g == 0 or g == len(row_rank):
            continue
        if sign < 0:
            g = len(row_rank) - g
        c = 2 * g - 1
        w = abs(2 * keys[i][0] - keys[j][0] - keys[j+1][0])
        cuts[c] = w
    return cuts


def balanced(lo, hi, path=()):
    if lo == hi:
        return [path]
    mid = (lo + hi) // 2
    new = path + (2 * mid + 1,)
    return balanced(lo, mid, new) + balanced(mid+1, hi, new)


def columns(ts, rng):
    out = []
    for j in range(4):
        speed = rng.randrange(1, 5)
        sign = rng.choice((-1, 1))
        row = [rng.randrange(-20, 21)]
        for t, u in zip(ts, ts[1:]):
            row.append(row[-1] + sign * speed * (u-t) * rng.randrange(1, 4))
        full = [(x, i) for i, x in enumerate(row)]
        for t in range(2 * len(ts)):
            full.append((rng.randrange(min(row), max(row)+1), None))
        full.sort(key=lambda k: k[0])
        paths = balanced(0, len(full)-1)
        out.append((speed, sign, full, paths))
    return out


def signed_readings():
    rng = Random(1292085)
    checked = [0, 0, 0]
    for trial in range(32):
        ts = [0]
        for i in range(63):
            gap = rng.choice((1, 3, 1 << rng.randrange(1, 155)))
            ts.append(ts[-1] + gap)
        data = columns(ts, rng)
        for p in range(14, 50, 3):
            entries = []
            for speed, sign, full, paths in data:
                row = []
                for c, twice_w in make_path(full, p, paths, sign).items():
                    u = c // 2
                    ds = sorted((abs(ts[p]-ts[u]), abs(ts[p]-ts[u+1])))
                    w = F(twice_w, 2*speed)
                    assert ds[0] <= w <= 3*ds[1]
                    if abs(2*p-c) >= 8:
                        s = F(min(w, ds[1]))
                        assert 0 < s <= w <= 3*s
                        row.append((c, s, w))
                entries.append(row)
            for sign in (-1, 1):
                # 左右各一因子。第三份正项和前两份中的一份共用一侧。
                group = [[(abs(c-2*p), s, w) for c, s, w in row
                          if sign*(c-2*p)*(1 if k != 2 else -1) > 0]
                         for k, row in enumerate(entries)]
                for d1, x, wx in group[0]:
                    for d2, y, wy in group[1]:
                        middle = [i for i in group[3] if min(d1, d2) < i[0] < max(d1, d2)]
                        near = [i for i in group[3] if i[0] < min(d1, d2)]
                        far = [i for i in group[3] if i[0] > max(d1, d2)]
                        for d3, z, wz in group[2]:
                            plans = [(u, u, False) for u in middle]
                            if near and far:
                                plans.append((near[0], far[0], True))
                            for u, v, bracket in plans:
                                depth = min(d1, d2, d3, u[0], v[0]) // 4
                                a = abs(ts[p+sign*depth] - ts[p])
                                b = abs(ts[-1 if sign == 1 else 0] - ts[p])
                                outer = (ts[p]-ts[0])*(ts[-1]-ts[p])
                                inner = (ts[p]-ts[p-depth])*(ts[p+depth]-ts[p])
                                use_far = x*y >= a*b
                                dn, val, wn = v if use_far else u
                                assert inner <= x*y*z/val <= outer, (p, sign, depth, d1, d2, d3, dn, a, b, inner, x*y*z/val, outer)
                                assert F(inner, 3) <= wx*wy*wz/wn <= outer*27
                                checked[0 if not bracket else 1+int(use_far)] += 1
    assert all(checked)
    return checked


def midpoint_chord():
    rng = Random(1292086)
    for i in range(800):
        a, b, c, z = (F(rng.randrange(1, 9)) for _ in range(4))
        x0, y0 = rng.randrange(-8, 8), rng.randrange(-8, 8)
        rho = F(1, 2**50)
        left, t, right = sorted(rng.sample(range(-9999999, 9999999), 3))
        s0, w0 = a+b+c, a*a-c*c
        q1, q2 = -z, -(a-b-c)*z
        det = s0*q2-w0*q1
        assert det == (2*b*c+b*b)*z
        x = lambda u: x0 + s0*u + rho*q1*u*u
        y = lambda u: y0 + w0*u + rho*q2*u*u
        direct = y(left)-y(t)+(x(t)-x(left))*(y(right)-y(left))/(x(right)-x(left))
        expected = rho*det*(t-left)*(right-t)/(s0+rho*q1*(left+right))
        assert direct == expected and expected > 0
    return 800


if __name__ == "__main__":
    print("切口路径分段", verify_paths())
    print("负号两端计数", *verify_brackets())
    print("中间、较近、较远分母的弦高区间", *signed_readings())
    print("二次投影的中点弦高", midpoint_chord())
