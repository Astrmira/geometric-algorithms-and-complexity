"""用精确有理数复核三步口袋不必层流。直接用 Python 3 运行，保留断言。"""

from fractions import Fraction as F
from itertools import combinations


def value(col, x):
    s, b, d = col
    return -s * s * x**3 + b * x**2 - s * x + d


def singleton(points, x):
    # 在 Z=X² 上用左右割线斜率之间的支撑线单独选中目标点。
    s = F(7, 500) if x < 1 else F(3, 4 * (10**6 if x < 1000 else 10**30))
    assert 64 * s * x * x < 1
    scores = {w: z + s * w + s * s * w**3 for w, z in points.items()}
    slopes = {w: (t - scores[x]) / (w * w - x * x)
              for w, t in scores.items() if w != x}
    left = [t for w, t in slopes.items() if w < x]
    right = [t for w, t in slopes.items() if w > x]
    if left and right:
        assert max(left) < min(right)
        b = (max(left) + min(right)) / 2
    else:
        b = max(left) + 1 if left else min(right) - 1
    low = scores[x] - b * x**2
    high = min(t - b * w**2 for w, t in scores.items() if w != x)
    assert low < high
    return s, b, (low + high) / 2


def verify():
    s0 = F(1, 64)
    cols = {'D': (s0, F(0), F(0))}
    expected = {F(j, 16): {'D'} for j in range(1, 10)}
    centers = [F(9, 32), F(11, 32)]
    for i, c in enumerate(centers, 1):
        left, right = f'L{i}', f'R{i}'
        expected[c] = {left, right}
        for key, s in [(left, 9 * s0 / 10), (right, F(1, 10**(30 if i == 1 else 6)))]:
            b = -(s0 - s) / (2 * c) - F(3, 2) * (s0**2 - s**2) * c
            d = value(cols['D'], c) - value((s, b, 0), c)
            cols[key] = (s, b, d + F(1, 10**6) + (key == right) * F(1, 10**8))
        for sign in [1, -1]:
            for j in range(3):
                expected[c + sign * F(j + 2, 1024)] = {left}
                expected[c + sign * F(j + 1, 8192)] = {right}
        x0 = F(10**11 if i == 1 else 110)
        expected[x0], expected[x0 + 1] = {right}, {right}

    points = {}
    for x, want in sorted(expected.items()):
        low = max(value(col, x) for key, col in cols.items() if key not in want)
        high = min(value(cols[key], x) for key in want)
        assert low < high
        y = high - (high - low) / 10**50
        if want in ({'R1'}, {'R2'}) and x < 1:
            y = low + (high - low) / 10**10
        if x in (110, 10**11):
            y = high - (high - low) / 10**5
        points[x] = y
        assert {key for key, col in cols.items() if value(col, x) > y} == want

    # 让原表的每行内域度均为二，避免一次行度剥除时丢失守卫。
    for j, (x, want) in enumerate(expected.items()):
        if len(want) == 1:
            key = f'S{j}'
            cols[key] = singleton(points, x)
            want.add(key)
    assert len(cols) == 42 and len(points) == 39
    marks = {key: [] for key in cols}
    for x, y in points.items():
        hits = {key for key, col in cols.items() if value(col, x) > y}
        assert all(value(col, x) != y for col in cols.values())
        assert hits == expected[x] and len(hits) == 2
        for key in hits:
            assert 64 * cols[key][0] * x * x < 1
            marks[key].append(x)
    for a, b in combinations(marks, 2):
        assert len(set(marks[a]) & set(marks[b])) <= 1

    print("核验通过，共 39 行、42 列，全部内域行度为二，原表无四圈。")
    host = marks['D']
    pockets = []
    for i, p in enumerate(centers, 1):
        left, right = marks[f'L{i}'], marks[f'R{i}']
        assert left[-2] < host[-2] < right[-2]
        assert p in left[3:-3] and p in right[3:-3] and p not in host
        assert host[3] < p < host[-4]
        t = sum(x < p for x in host)
        a, b = host[t - 2], host[t + 1]
        pockets.append((a, b))
        print(f"假洞 {p}，口袋 [{a}, {b})")
    (a, b), (c, d) = pockets
    assert a < c < b < d
    print("两口袋相交且互不包含。")


if __name__ == '__main__':
    verify()
