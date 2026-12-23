"""复核第 1024–1031 篇中独立的有限计数，不代替一般证明。"""

from itertools import product, permutations, combinations
from fractions import Fraction as F
from math import factorial, prod


def probe_runs():
    # 在同一凸屋面上取倾斜探测面，逐格裁剪直线；相邻格底弦可不相同。
    h = 9
    roof = [(2*k+1-h, 1, k*(k+1)) for k in range(h)]
    count = changes = distinct = 0
    for a, b, c in product(range(-3, 4), range(-2, 3), range(2, 14, 2)):
        for shift in range(1, 6):
            prev = None
            for x in range(-6, 7):
                # 以 y 为横坐标，探测高度为 a x/3 + b y/2 + c + 1/17。
                q, v = F(a*x, 3) + c + F(1, 17), F(b, 2)
                # y 的可行开区间由所有上支撑和两岸的底弦约束共同给出。
                l, r = (F(0), -1), (F(h), -2)
                lo, hi = max(0, shift-2), min(h, 4+shift)
                floors = ((0, hi), (lo, h))
                constraints = [(k+v, t-q, i) for i, (k, _, t) in enumerate(roof)]
                for i, (s, t) in enumerate(floors):
                    constraints.append((h-s-t-v, q-s*t, -3-i))
                for u, d, name in constraints:
                    if u > 0:
                        r = min(r, (d/u, name))
                    elif u < 0:
                        l = max(l, (d/u, name))
                    elif d <= 0:
                        r = (F(-1), -2)
                if l[0] >= r[0]:
                    prev = None
                    continue
                y = (l[0]+r[0])/2
                assert all(u*y < d for u, d, _ in constraints)
                assert 0 < y < h
                # 用相邻结点插值独立核对所取高度和严格墙资格。
                k = int(y)
                top = k*(h-k)+(h-2*k-1)*(y-k)
                assert top > q+v*y > max(s*t+(h-s-t)*y for s, t in floors)
                cur = (l[1], r[1])
                if prev is not None and min(*prev, *cur) >= 0:
                    if prev != cur:
                        changes += 1
                    else:
                        assert l[1] != r[1]
                        distinct += 1
                prev = cur
                count += 1
    assert count and changes and distinct
    print(f"严格墙截段 {count} 个，连续同岸 {distinct} 次，换岸 {changes} 次。")


def first_letter():
    # 质量以半单位计，抽取率等于实际质量除以四。各词共享同一取样。
    masses = (1, 1, 3, 3)
    letters = tuple(range(4))
    words = [w for h in range(5) for w in permutations(letters, h)]
    samples = [(s, prod(m if use else 8-m for m, use in zip(masses, s)))
               for s in product((0, 1), repeat=4)]
    denom = 8**4
    assert sum(t for _, t in samples) == denom
    tables = {}
    for w in words:
        depth = {j: sum(masses[k] for k in w[:p]) for p, j in enumerate(w)}
        tables[w] = (depth, [next((j for j in w if s[j]), None) for s, _ in samples])
    cnt = inv = gone = late = 0
    for w1, w2 in product(words, repeat=2):
        d, x = tables[w1]
        e, y = tables[w2]
        delta = sum(t for (_, t), u, v in zip(samples, x, y) if u != v)
        assert (delta == 0) == (w1 == w2)
        for p, q, z, zz in ((d, e, x, y), (e, d, y, x)):
            lose = {i for i in p if p[i] <= 2 and i not in q}
            slow = {i for i in p if p[i] <= 2 and q.get(i, 0) > 4}
            evidence = sum(t for (_, t), u, v in zip(samples, z, zz)
                           if u in lose | slow and u != v)
            assert sum(masses[i] for i in lose | slow)*denom <= 64*evidence
            gone += len(lose)
            late += len(slow)
        flips = {frozenset((i, j)) for i, j in combinations(d.keys() & e.keys(), 2)
                 if max(d[i], d[j], e[i], e[j]) <= 2 and (d[i]-d[j])*(e[i]-e[j]) < 0}
        evidence = sum(t for (_, t), u, v in zip(samples, x, y)
                       if frozenset((u, v)) in flips)
        assert sum(prod(masses[i] for i in pair) for pair in flips)*denom <= 256*evidence
        inv += len(flips)
        cnt += 1
    assert min(inv, gone, late) > 0
    print(f"共用抽样的词对 {cnt} 组，浅层消失 {gone} 次，后移 {late} 次，倒序 {inv} 次。")


def physical():
    # 不预先给定延长量。按同一对位置上存在合格延长量的事件检查概率。
    tests = 0
    for d in range(1, 8):
        for left in range(8-d):
            n = d + 1 + left
            valid = {w: 0 for w in (1, 2, 4, 8)}
            for order in permutations(range(n)):
                # 位置 0 对应旧墙，1 对应新墙，2 到 d 为二者之间的分隔。
                if order[0] > order[1] or min(order[2:d+1], default=n) < order[1]:
                    continue
                lengths = {d} | {d+h for h in range(1, left+2)
                                 if min(order[d+1:d+h], default=n) > order[1]}
                for w in valid:
                    if any(w <= width < 2*w for width in lengths):
                        valid[w] += 1
            for w, k in valid.items():
                assert k*w*w <= 2*factorial(n)
                if k:
                    size = max(d+1, w)
                    assert k*size*(size-1) == factorial(n)
                tests += 1
    # 原边穿过凹上图与凹下图之间时，检测保留集合至多两段。
    trials = two = 0
    for n in range(2, 8):
        for cuts in product((0, 1), repeat=n-1):
            knots = [0] + [k+1 for k, selected in enumerate(cuts) if selected] + [n]
            for s, b in product(range(-3, 4), range(-2, 12)):
                previous = False
                runs = 0
                for j in range(1, 4*n):
                    l = max(k for k in knots if k*4 <= j)
                    r = min(k for k in knots if k*4 >= j)
                    k = j//4
                    top = k*(k+1)*4+(n-2*k-1)*j
                    bottom = l*r*4+(n-l-r)*j
                    z = s*j+4*b
                    assert bottom <= top
                    good = bottom < z < top
                    runs += int(good and not previous)
                    previous = good
                assert runs <= 2
                trials += 1
                two += runs == 2
    assert two > 0
    print(f"自适应档宽 {tests} 组，原边截层 {trials} 组，恰分两段 {two} 组。")


def assignments():
    # 四列各自任取连续分块。长列保留，单格列删除，用原配对跨到借用格。
    n = 4
    total = borrowed = removed = 0
    for codes in product(range(1 << (n-1)), repeat=n):
        def blue(x, y):
            return 0 <= x < n and 0 <= y < n-1 and not codes[x] & (1 << y)

        def alive(x, y):
            return blue(x, y-1) or blue(x, y)

        def row(x, y):
            if not alive(x, y):
                return (y, x, False)
            while x and alive(x-1, y):
                x -= 1
            return (y, x, True)

        assigned = {}
        for y in range(n-1):
            for x in range(n):
                if not blue(x, y) or blue(x-1, y):
                    continue
                r = x+1
                while blue(r, y):
                    r += 1
                values = {row(x, y), row(x, y+1)}
                for u in (x-1, r):
                    if 0 <= u < n:
                        values.update(row(u, j) for j in (y, y+1) if not alive(u, j))
                assert len(values) <= 6
                for item in values:
                    assigned[item] = max(assigned.get(item, 1), r-x)
        for x, r in combinations(range(n+1), 2):
            for a, b in combinations(range(n), 2):
                if not all(blue(k, j) for k in range(x, r) for j in range(a, b)):
                    continue
                for j in range(a, b+1):
                    for k in range(max(0, x-1), min(n, r+1)):
                        assert assigned[row(k, j)] >= r-x
                        total += 1
                        if k not in range(x, r):
                            borrowed += 1
                            removed += not alive(k, j)
    assert total > borrowed > removed > 0
    print(f"真面终点指派 {total} 项，含借用格 {borrowed} 项，其中删去单格 {removed} 项。")


if __name__ == "__main__":
    probe_runs()
    first_letter()
    physical()
    assignments()
