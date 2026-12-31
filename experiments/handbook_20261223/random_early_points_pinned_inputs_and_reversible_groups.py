"""核对带固定输入的单点选择、复制与指定读数，另查合组后的恢复树。"""
from fractions import Fraction as Q
from itertools import permutations, product
from collections import Counter
from random import Random


def pairs():
    rng = Random(2264)
    n, k = 13, 3
    y = [rng.randrange(1, 24) for _ in range(n)]
    extra = (2, 5)
    tests = 0
    bad = set()
    local = Counter()
    cap = 0
    for others in permutations(range(n), k-1):
        found = set()
        for a, b, c in product((-2, -1, 0, 1, 2), repeat=k):
            if not c:
                continue
            predicted = -Q(a*y[others[0]] + b*y[others[1]] + extra[0] - extra[1], c)
            for j in range(n):
                if y[j] == predicted and j not in others:
                    found.add(j)
                    for target in range(k):
                        sample = list(others)
                        sample.insert(target, j)
                        bad.add(tuple(sample))
            tests += 1
        local[others] = len(found)
        cap = max(cap, len(found))
    total = n*(n-1)*(n-2)
    assert len(bad) <= k*sum(local.values()) <= total*k*Q(cap, n-k+1)
    return tests


def recover():
    # 同一组中由任意一点反解中心，并从该点预测其余各点。
    rng = Random(2269)
    done = 0
    for _ in range(100):
        w = [Q(rng.randrange(-9, 10), 11) for _ in range(4)]
        scale = 8
        center = Q(rng.randrange(-40, 40), 27)
        rows = []
        for j in range(7):
            a = Q(rng.choice((-1, 1))*rng.randrange(1, 9), rng.randrange(1, 9))
            b = sum(x*rng.randrange(-7, 8) for x in w)
            y = a*center + b + Q(rng.randrange(-scale, scale+1), 1000)
            rows.append((a, b, y))
        for (a, b, y), (c, d, z) in product(rows, repeat=2):
            assert abs(c/a) <= scale**2
            assert abs(z-c*(y-b)/a-d) <= Q(2*scale**3, 1000)
            done += 1
    return done


def words():
    # 两条短读法共用一处置零的输入，其中第二个字母有两个相反的版本。
    p = 127
    q = p**3
    unit = p**2
    data = ((unit, 0), (0, unit), (0, 0), (9*unit + 4, 11*unit - 1),
            (8*unit + 5, 11*unit + 2), (9*unit, 7*unit), (9*unit, 7*unit))
    edges = ((3, 4, 0, 1), (3, 5, 1, 4), (6, 3, 1, -4))
    count = 0
    for a, b in product(range(p), repeat=2):
        col = [(x*a + y*b) % q for x, y in data]
        assert col[0] == a*unit and col[1] == b*unit and col[2] == 0 and col[5] == col[6]
        for left, right, i, gamma in edges:
            value = (col[left] - col[right]) % q
            ans = ((value + unit//2)//unit) * pow(gamma, -1, p) % p
            assert ans == (a, b)[i]
            count += 1
    return count


def intersections():
    # 人为加入一次组重合。去掉重交行对后，转移目标唯一确定中间组。
    rows = ((0, 1, 2), (0, 1, 3), (0, 3, 4), (2, 4, 5), (3, 5, 6), (1, 4, 6))
    total = 0
    for i, row in enumerate(rows):
        near = Counter()
        for group in row:
            for j, other in enumerate(rows):
                if j != i and group in other and len(set(row) & set(other)) < 2:
                    near[j] += 1
                    total += 1
        assert near and max(near.values()) == 1
    for i in range(1, 26):
        delta = Q(i, 100)
        omega = delta/5
        k = 1
        while k <= 40/delta:
            k *= 2
        assert (2+delta-omega)*(2-Q(2, k)) > 4+delta/2
    return total


if __name__ == "__main__":
    print("固定其他位置后反解关系的系数组数", pairs())
    print("单位阵、零位置、复制项及逐边恢复次数", words())
    print("组内从任一点出发的误差检查次数", recover())
    print("剔除重交后经过唯一共同组的换行数", intersections())
