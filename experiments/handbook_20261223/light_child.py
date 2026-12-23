"""精确检查三个移位网格、重子路径、共同距离门槛与两次关联计数。"""
from collections import Counter, defaultdict
from functools import cache
from fractions import Fraction as F
from itertools import combinations, product


@cache
def box(x, a, j):
    p = x.numerator << max(-a, 0)
    q = x.denominator << max(a, 0)
    return (3*p - (-j if a % 2 else j)*q) // (3*q)


def sizes(xs):
    # 各坐标点的副本均参与父区间轻重比较。
    box.cache_clear()
    for x, a, j in product(xs[::20], (-127, -27, -1, 0, 1, 3), range(3)):
        assert box(x, a, j) == (x / (F(2)**a) - (-1 if a % 2 else 1)*F(j, 3)) // 1
    diffs = [y-x for x, y in zip(xs, xs[1:]) if x < y]
    bottom = 0
    while F(2)**bottom >= min(diffs):
        bottom -= 1
    counts = Counter()
    for a in range(bottom, 4):
        for j in range(3):
            counts.update((a, j, box(x, a, j)) for x in xs)
    heavy = {}
    choices = defaultdict(set)
    for a in range(3, bottom, -1):
        for j in range(3):
            for x in xs:
                p = box(x, a, j)
                left = 2*p+(-j if a % 2 else j)
                key = a, j, p
                lc, rc = counts[a-1, j, left], counts[a-1, j, left+1]
                assert lc+rc == counts[key]
                heavy[key] = left+int(rc > lc)
                pos = box(x, a-1, j)
                assert pos in (left, left+1)
                if pos != heavy[key]:
                    assert 2*counts[a-1, j, pos] <= counts[key]
                    choices[x].add(F(2)**a)
    assert all(2**len(row) <= (2*len(xs))**3 for row in choices.values())
    return heavy, choices


def split(row, width):
    groups = []
    for i in range(0, len(row), width):
        section = row[i:i+width]
        if len(section) < width:
            groups[-1] += section
        else:
            groups.append(section)
    assert all(width <= len(group) < 2*width for group in groups)
    return groups


def mark(group, t, heavy, choices):
    span = group[-1]-group[0]
    a = 3
    while F(2)**(a-1) > 3*span:
        a -= 1
    assert 3*span < F(2)**a <= 6*span
    j = next(j for j in range(3) if box(group[0], a, j) == box(group[-1], a, j))
    marks = {}
    active = group
    while len(active)*4*t >= len(group):
        dest = heavy[a, j, box(active[0], a, j)]
        rest = []
        for x in active:
            if box(x, a-1, j) == dest:
                rest.append(x)
            else:
                marks[x] = F(2)**a
                assert marks[x] in choices[x]
        active = rest
        a -= 1
    assert (len(group)-len(marks))*4*t < len(group)
    return marks


def windows(row, w, t, heavy, choices):
    flags = {}
    tests = 0
    for group in split(row, w):
        chosen = mark(group, t, heavy, choices)
        flags.update(chosen)
        for s in set(chosen.values()):
            small = [x for x in chosen if chosen[x] <= s]
            assert max(small)-min(small) < s
            tests += 1
    # 在相邻标记值之间，大标记组不变，只需取本段最右门槛。
    for s in set(flags.values()):
        large = [x for x in row if flags.get(x, 0) >= s]
        for i in range(len(large)-4*w):
            assert large[i+4*w]-large[i] >= s/8
            tests += 1
        P = max(F(2), 1/(160*s))
        assert P**15 >= 64/s
        assert 16*P*min(10*s, F(1, 100)) <= 1
    return flags, tests


def audit(cloud, widths):
    xs = sorted(x for i, x in enumerate(cloud) for _ in range(1+(i*13) % 3))
    heavy, choices = sizes(xs)
    hits, counts, trials = defaultdict(Counter), 0, 0
    for jump, phase in product((5, 7, 11, 13), range(7)):
        row = sorted(set(x for i, x in enumerate(cloud) if (i+phase) % jump != 0))
        used = []
        for w in widths:
            flags, cost = windows(row, w, len(widths), heavy, choices)
            counts += cost
            used.append(flags)
        common = set.intersection(*(set(col) for col in used))
        assert 4*len(common) >= 3*len(row)
        for x in common:
            hits[x][tuple(col[x] for col in used)] += 1
        trials += 1
    chosen = {x: freq.most_common(1)[0][0] for x, freq in hits.items()}
    t = len(widths)
    rank = (len(chosen)-1)//(3*t)
    cut = [sorted(data[j] for data in chosen.values())[rank] for j in range(t)]
    top = [x for x, d in chosen.items() if all(a >= b for a, b in zip(d, cut, strict=True))]
    assert 2*len(top) >= len(chosen)
    for j in range(t):
        assert sum(d[j] <= cut[j] for d in chosen.values()) >= rank+1
        assert max(cut[:j+1])/8 <= 1
    return trials, counts, max(len(v) for v in choices.values())


def powers():
    cnt = 0
    for i, j in combinations(range(1, 96), 2):
        a, v = F(i, 96), F(j, 96)
        # 分量中点指数、行指数和再删高重关联的总指数。
        X = 2+a
        D = max(2*X-3, X-1)
        assert D == 1+2*a
        assert 3+D-2*v == 4-2*(v-a) < 4
        assert F(11, 20)*(1+F(9, 11)) == 1
        cnt += 1
    return cnt


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    # 含平局、极近重簇与相距上百个二进档的阶梯。
    clouds = [
        [F(i, 159) for i in range(160)],
        [F(1, 2**i) for i in range(148)]+[F(0)],
        [F(i, 8)+F(j, 2**(21+13*i)) for i, j in product(range(8), range(21))],
        [F(1, 3)+F(i, 3**30) for i in range(-80, 81)],
    ]
    outputs = [audit(x, (13, 23, 41)) for x in clouds]
    print(f"三套移位网格，实数行的有理特例 {sum(a for a, _, _ in outputs)} 条，"
          f"窗口与标记检查 {sum(b for _, b, _ in outputs)} 次，"
          f"每个横坐标至多 {max(c for _, _, c in outputs)} 个候选长度。")
    print(f"横向、方向分量及标号束的严格指数余量共 {powers()} 组。")


if __name__ == "__main__":
    main()
