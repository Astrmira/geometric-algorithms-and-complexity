"""38gw 和 38gx 的有理核验。请保留断言运行。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import prod
from random import Random

from verify_affine_envelope_deletions import band, make_case


def value(poly, x):
    a, b, c, d = poly
    return ((a * x + b) * x + c) * x + d


def roots_right(poly, x):
    # 在全部根都实的前提下，平移后去零的符号变化数恰为右方严格根数。
    a, b, c, _ = poly
    terms = [a, 3*a*x + b, (3*a*x + 2*b)*x + c, value(poly, x)]
    signs = [v > 0 for v in terms if v]
    return sum(u != v for u, v in zip(signs, signs[1:]))


def directed(poly):
    a, b, c, d = poly
    disc = 18*a*b*c*d - 4*b**3*d + b*b*c*c - 4*a*c**3 - 27*a*a*d*d
    return a < 0 and disc > 0 and roots_right(poly, 0) == 3


def private_windows(traces, i, j, masks):
    left = (traces[i] - traces[j]) & masks[i]
    right = (traces[j] - traces[i]) & masks[j]
    if not left or not right:
        return
    a, d = min(left), max(right)
    for b in right:
        if a < b and any(b < c < d for c in left):
            yield b, d


def check_intervals(polys, points, stats):
    xs = [x for x, _ in points]
    assert xs == sorted(set(xs)) and xs[0] > 0
    n, m = len(points), len(polys)
    s = [-p[2] for p in polys]
    a = [-p[0] for p in polys]
    traces = [{h for h, (x, y) in enumerate(points) if y < value(p, x)} for p in polys]
    assert all(len(u & v) <= 1 for u, v in combinations(traces, 2))
    low = [set(range(n)) for _ in polys]
    high = [set(range(n)) for _ in polys]
    old = [{j for j in range(m) if s[j] < F(2)**(band(si)-1)} for si in s]
    diffs = {}
    for i, j in product(range(m), repeat=2):
        diff = tuple(x-y for x, y in zip(polys[i], polys[j]))
        if directed(diff):
            stats['三正根对'] += 1
            diffs[i, j] = diff
            low[i] = {h for h in low[i] if roots_right(diff, 16*xs[h]) >= 1}
            high[j] = {h for h in high[j] if roots_right(diff, xs[h]) <= 1}
            if j not in old[i]:
                low[j] = {h for h in low[j] if roots_right(diff, xs[h]) >= 1}
                stats['近批截取'] += 1
        if j in old[i] and a[j] > a[i]:
            low[i] = {h for h in low[i]
                      if (a[j]-a[i])*xs[h]**2 < 5*s[i]/8-s[j]}
            stats['逆向修正'] += 1
    for i, j in product(range(m), repeat=2):
        if j in old[i]:
            assert all(s[i]-s[j]+(a[i]-a[j])*xs[h]**2 >= 3*s[i]/8 for h in low[i])
        assert not list(private_windows(traces, i, j, high))
        for b, d in private_windows(traces, i, j, low):
            assert j in old[i] and xs[d] > 16*xs[b]
            assert roots_right(diffs[i, j], xs[b]) == 2
            assert s[i]-s[j]+(a[i]-a[j])*xs[b]**2 < 2*s[i]
            stats['左段交替见证'] += 1
    left = sum(len(u & v) for u, v in zip(traces, low))
    right = sum(len(u & v) for u, v in zip(traces, high))
    rest = sum(len(u-v-w) for u, v, w in zip(traces, low, high))
    assert left <= 4*n+71*m and right <= 2*n+3*m
    assert sum(map(len, traces)) <= left + right + rest
    stats['左段关联'] += left
    stats['右段关联'] += right
    stats['剩余关联'] += rest
    stats['无四圈表'] += 1


def compress(polys, rows, h, tol):
    # 原始多项式按三次到常数项存储，压缩后同时保留所有比较。
    moved = []
    for a, b, c, d in polys:
        moved.append((h*a-F(1, 36), h*(-3*a+h*b),
                      h*(3*a-2*h*b+h*h*c)-F(1, 6),
                      h*(-a+h*b-h*h*c+h**3*d)))
    for i, p in enumerate(moved):
        a, s = -p[0], -p[2]
        delta = min(abs(s+q[2]) for j, q in enumerate(moved) if j != i)
        assert abs(a-F(1, 36)) < tol and abs(s-F(1, 6)) < tol
        assert delta and abs(a-s*s) <= tol*delta
        for q in moved:
            if p != q:
                assert abs((p[2]-q[2])/(p[0]-q[0])-3) < tol
    shifted = []
    for u, y in rows:
        x = 1+h*u
        assert abs(x-1) < tol
        height = -x/6-x**3/36+h**4*y
        for p, q in zip(polys, moved):
            assert value(q, x)-height == h**4*(value(p, u)-y)
        shifted.append((x, height))
    return moved, shifted


def check_free():
    stats = Counter()
    for count in range(1, 5):
        for share in ('无', '左', '右'):
            cols, rows = make_case(2, count, share)
            polys = [(-s*s, b, -s, d) for s, b, d in cols]
            check_intervals(polys, rows, stats)
    rng = Random(3812)
    for _ in range(24):
        polys = [(F(-i), F(rng.randrange(-20, 21)), F(-rng.randrange(1, 50)),
                  F(rng.randrange(-30, 30))) for i in rng.sample(range(-5, 7), 7)]
        rows = []
        for h in range(1, 25):
            x = F(h, 5)
            heights = sorted([value(p, x) for p in polys])
            if heights[-1] != heights[-2]:
                rows.append((x, (heights[-1]+heights[-2])/2))
        check_intervals(polys, rows, stats)
        check_intervals(*compress(polys, rows, F(1, 10**7), F(1, 1000)), stats)
    # 根为 1、2、3 的严格例子，额外检查截点等号及三根合并后的残区。
    polys = [tuple(map(F, p)) for p in ((-2, 6, -12, 6), (-1, 0, -1, 0))]
    rows = [(x, sum(value(p, x) for p in polys)/2)
            for x in map(F, (F(3, 16), F(3, 2), F(5, 2), 4))]
    check_intervals(polys, rows, stats)
    check_intervals(*compress(polys, rows, F(1, 10**6), F(1, 1000)), stats)
    for name in ('左段交替见证', '近批截取', '逆向修正', '剩余关联'):
        assert stats[name] > 0, name
    print('自由三次截取与保迹压缩通过', dict(stats))


def check_bands():
    count = 0
    for j in range(1, 161):
        lam = 1+F(j, 960)
        sa, sb = lam**2, F(1)
        for ea, eb in product((-1, 0, 1), repeat=2):
            aa = sa*sa+ea*(sa-sb)**2/100
            ab = sb*sb+eb*(sa-sb)**2/100
            ratio = 6*sa*(sa-sb)/(aa-ab)
            assert 1+2*lam < ratio < lam**2+2*lam
            count += 1
        for w in (F(5, 11), F(11, 20), F(9, 20)):
            ratio = 3*lam**2/(1+w*(lam**2-1))
            assert 1+2*lam < ratio < lam**2+2*lam
            count += 1
    print('割线两端与独立偏移通过，参数组数', count)


def generator(j, base):
    b = 4*j+2
    return tuple(base**j * z for z in (1, -3*b, 3*b*b-1, b-b**3))


def check_windows():
    lines, pairs = 0, 0
    for n, d in ((3, 4), (5, 3)):
        gs = [generator(j, n) for j in range(d)]
        ps = {v: tuple(sum(t*c for t, c in zip(v, col)) for col in zip(*gs))
              for v in product(range(n), repeat=d)}
        assert len({p[0] for p in ps.values()}) == n**d
        for j in range(d):
            for w in product(range(n), repeat=d-1):
                line = [ps[w[:j]+(digit,)+w[j:]] for digit in range(n)]
                lines += 1
                for a, b in combinations(line, 2):
                    signs = []
                    for r in range(4):
                        x = 4*j+F(2*r+1, 2)
                        z = value(a, x)-value(b, x)
                        assert z
                        signs.append(z > 0)
                    assert signs == [True, False, True, False]
                    pairs += 1
    print('直积窗内四私点通过，坐标线数', lines, '列对数', pairs)


def dot(u, v):
    return sum(a*b for a, b in zip(u, v))


def determinant(mat):
    if not mat:
        return 1
    return sum((-1)**i * v * determinant([r[:i]+r[i+1:] for r in mat[1:]])
               for i, v in enumerate(mat[0]) if v)


def volume2(gs, ids):
    return determinant([[dot(gs[i], gs[j]) for j in ids] for i in ids])


def bases(gs, t):
    rest = set(range(len(gs)))
    groups = []
    for _ in range(t):
        if not rest:
            break
        for r in range(min(4, len(rest)), 0, -1):
            vol, chosen = max((volume2(gs, c), c) for c in combinations(sorted(rest), r))
            if vol:
                break
        assert vol > 0
        rest.difference_update(chosen)
        for new in rest:
            for j in chosen:
                assert volume2(gs, tuple((set(chosen)-{j}) | {new})) <= vol
        groups.append(chosen)
    return groups, sorted(rest)


def signs(v):
    return tuple(1 if a >= 0 else -1 for a in v)


def check_product(gs, alphabets, t, k, xs, stats):
    m = prod(map(len, alphabets))
    # 指数级数的有限下界给出 exp(t/8) >= m/k，避免浮点对数。
    partial, term = F(1), F(1)
    for i in range(1, 90):
        term *= F(t, 8*i)
        partial += term
    assert partial*k >= m
    groups, rest = bases(gs, t)
    fixed = [i for group in groups for i in group]
    directions = [tuple(value(p, x) for p in gs) for x in xs]
    head, net = set(), []
    for z in directions:
        # 测试仅需对给定有理横标取得有限方向覆盖。
        tail = [z[i] for i in rest]
        norm = sum(map(abs, tail))
        if norm:
            unit = tuple(F(v, norm) for v in tail)
            if all(sum(abs(a-b) for a, b in zip(unit, v)) > F(1, 2) for v in net):
                net.append(unit)
    for x, z in zip(xs, directions):
        h = F(1, 10**6)
        left = signs(value(gs[i], x+h) for i in fixed)
        assert dot(left, [z[i] for i in fixed]) == sum(abs(z[i]) for i in fixed)
        head.add(left)
    tail_choices = set(map(signs, net)) or {(1,)*len(rest)}
    assert len(head) <= 1+3*len(fixed) and len(tail_choices) <= 5**4
    selected = []
    for h, r in product(head, tail_choices):
        choice = dict(zip(fixed+rest, h+r))
        v = tuple(choice[i] for i in range(len(gs)))
        assert all(a in alphabet for a, alphabet in zip(v, alphabets))
        selected.append(v)
    for z in directions:
        w = tuple(map(abs, z))
        big = max((w[i] for i in rest), default=0)
        assert all(sum(min(w[i], big) for i in group) >= big for group in groups)
        score = max(dot(z, v) for v in selected)
        boundary = sum(w[i] for i in fixed)+F(sum(w[i] for i in rest), 2)
        assert score >= boundary
        clipped = tuple(min(u, big) for u in w)
        cutoff = sum(clipped[i] for i in fixed)+F(sum(w[i] for i in rest), 2)
        above = 0
        for v in product(*alphabets):
            total = dot(z, v)
            if total > boundary:
                assert dot(clipped, [u*s for u, s in zip(v, signs(z))]) > cutoff
                stats['截断后仍严格超出'] += 1
            above += total > score
        assert above < k
        stats['有限方向'] += 1
        stats['计重排名比较'] += m
        stats['非零剩余'] += big > 0
        stats['零剩余'] += big == 0
        stats['未取最高仍命中'] += above > 0
    stats['直积实例'] += 1


def check_ranks():
    stats = Counter()
    xs = list(range(-3, 18))
    gs = [(1, -3, 2, 0), (0, 1, 0, -2), (0, 0, -2, 1), (0, 0, 0, 3),
          (0, 1, -2, 0), (1, -3, 2, 0), (1, -3, 3, -1), (0, 0, 1, -2)]
    for t, k in ((0, 256), (1, 226), (6, 128), (45, 1)):
        check_product(gs, [(-1, 1)]*len(gs), t, k, xs, stats)
    gs = [(1, 0, -1, 0)]*9
    check_product(gs, [(-1, 1)]*9, 6, 256, xs, stats)
    gs = [(0, 0, 0, 1), (0, 0, 2, -1), (0, 1, -1, 0), (0, 0, 1, -2),
          (0, 0, 0, -1), (0, 0, 3, -3), (0, 0, 1, 0), (0, 0, 0, 5)]
    check_product(gs, [(-1, 0, 1)]*8, 1, 6000, xs, stats)
    for name in ('非零剩余', '零剩余', '截断后仍严格超出', '未取最高仍命中'):
        assert stats[name] > 0, name
    print('直积选列与计重排名通过', dict(stats))


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('请勿禁用断言')
    check_free()
    check_bands()
    check_windows()
    check_ranks()
