"""核对共末行计数、按目标次序切开和两次变化率的衔接。"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from random import Random


def grid(n):
    points, rows = defaultdict(list), defaultdict(list)
    for s in range(n):
        for b in range(n*n):
            j = s, b
            for x in range(n):
                p = x, s*x+b
                points[p].append(j)
                rows[j].append(p)
    return points, rows


def pair_count(n):
    points, rows = grid(n)
    paths, end = Counter(), defaultdict(list)
    for i, line in rows.items():
        for p in line:
            for j in points[p]:
                for q in rows[j]:
                    paths[i, q] += 1
                if i[0] < j[0] and (p[0]+i[1]+j[1]) % 4 != 2:
                    end[j, p[0] % 2].append((i, p))
    used = Counter()
    total_pairs = repeated = 0
    for twigs in end.values():
        total_pairs += len(twigs)**2
        repeated += sum(d*d for d in Counter(p for _, p in twigs).values())
        for i, p in twigs:
            for k, q in twigs:
                if p != q:
                    used[i, q, k] += 1
    assert sum(used.values()) == total_pairs-repeated > 0
    assert all(v <= paths[i, q] for (i, q, k), v in used.items())
    second = sum(v*v for v in used.values())
    assert second <= n*sum(w*w for w in paths.values())
    assert len(used)*second >= sum(used.values())**2
    return len(used), sum(used.values())


def cuts(n, seed):
    points, rows = grid(n)
    order = sorted(rows)
    if seed:
        Random(seed).shuffle(order)
    pos = {j:k for k, j in enumerate(order)}
    spans = [(0, len(order))]
    expected = sum(len(line)*(len(line)-1)//2 for line in points.values())
    levels = []
    incidence = sum(map(len, points.values()))
    best = 0
    while spans:
        pairs = 0
        data, new = [], []
        owner = {}
        for a, b in spans:
            if b-a < 2:
                continue
            k = (a+b)//2
            new.extend([(a, k), (k, b)])
            for t in range(a, b):
                owner[t] = (a, k, t < k)
        if not new:
            break
        for p, neighbors in points.items():
            counts = defaultdict(lambda:[0, 0])
            for j in neighbors:
                if pos[j] in owner:
                    a, k, side = owner[pos[j]]
                    counts[a, k][int(not side)] += 1
            for (a, k), (left, right) in counts.items():
                pairs += left*right
                data.append((p, k, left, right))
        levels.append(pairs)
        if pairs:
            threshold = F(pairs, 4*incidence)
            kept = [(p, k, x, y) for p, k, x, y in data if min(x, y) >= threshold]
            assert sum(x*y for _, _, x, y in kept)*4 >= 3*pairs
            best = max(best, max(Counter(k for _, k, _, _ in kept).values()))
            for p, k, x, y in kept:
                assert x <= sum(pos[j] < k for j in points[p])
                assert y <= sum(pos[j] >= k for j in points[p])
        spans = new
    assert sum(levels) == expected
    return best


def sensitivity(seed):
    rng = Random(seed)
    # 每个标号的分界值分布在数千个二进档内。
    data = [[F(1, 2**rng.randint(2, 4096)) for _ in range(9)] for _ in range(43)]
    data = sorted((sorted(v, reverse=True) for v in data), key=lambda v:-v[4])
    h = F(1, 2**8192)
    count = 0
    for cut in range(1, len(data)):
        b = data[cut-1][4]
        high = rng.choice(data[:cut])
        low = rng.choice(data[cut:])
        assert min(high[:5]) >= b >= max(low[4:])
        for first in high[:5]:
            for second in low[4:]:
                assert h/first <= h/b
                assert (h/first)*second <= h
                # 见证输入与读数可向相反方向偏移。
                assert (h+h/b)*second <= 2*h
                count += 1
    return count


def differential():
    total = 0
    for m in (11, 239, 1049):
        for sign in (-1, 1):
            z, a = F(sign, 3), F(-sign, 2)
            dx = F(sign, m)
            j11, j12 = F(1, 20*m), F(-sign, 2*m**10)
            j21, j22 = z-a, dx
            det = j11*j22-j12*j21
            assert abs(det) >= F(1, 40*m*m)
            # 固定后面一个自由坐标，把前两式的变化传给第三式。
            for direct in [F(3, 5), F(-4, 5)]:
                for rhs in (F(-1), F(2)):
                    dz = rhs*j11/det
                    assert abs(direct+j12*dz) > F(1, 2)
                    total += 1
    return total


if __name__ == "__main__":
    print("末行着色后的不同三元组与配对数", [pair_count(n) for n in (4, 5, 6)])
    print("两种标号次序中的共同切口中心数", [cuts(7, s) for s in (0, 1307)])
    print("灵敏度高低配对与三式消元核验数", sensitivity(981), differential())
    print("共末行配对、共同切口与相对精度传递核验通过。")
