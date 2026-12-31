"""复核私表整数展开、逐组权重、频繁差及含重复项的加权碰撞估计。"""
from collections import Counter, defaultdict, deque
from fractions import Fraction as Q
from itertools import combinations, product
from math import log2
from random import Random


def pivot_add(basis, v):
    w = list(map(Q, v))
    for j in sorted(basis):
        if w[j]:
            a = w[j]
            w = [s-a*t for s, t in zip(w, basis[j])]
    for j, x in enumerate(w):
        if x:
            basis[j] = tuple(t/x for t in w)
            return True
    return False


def private_test():
    # 在两个私有表项间任意改变局部整数行，所有点在同一条直线上。
    n = 9
    xs = [i*i+2*i for i in range(n)]
    pts = [(x, 3*x+8, 1) for x in xs]
    vectors = [tuple(a*t for t in p) for i, p in enumerate(pts) for a in (i+2, 1)]
    rows, singles = [], []
    for index, (i, j, k) in enumerate(combinations(range(n), 3)):
        val = Q(xs[j]-xs[i], xs[k]-xs[i])
        raw = [1-val, -1, val]
        row = [0]*(2*n)
        assert 0 < val < 1
        for p, w in zip((i, j, k), raw):
            z = (index+3*p) % 11 - 5
            row[2*p] = z
            row[2*p+1] = int(w*(xs[k]-xs[i]))-z*(p+2)
            singles.append([x if a//2 == p else 0 for a, x in enumerate(row)])
        assert all(sum(x*v[h] for x, v in zip(row, vectors)) == 0 for h in range(3))
        for skip in range(3):
            a, b = [t for t in range(3) if t != skip]
            assert -1-raw[a]/raw[skip] == raw[b]/raw[skip]
        rows.append(row)
    basis = {}
    for v in rows:
        pivot_add(basis, v)
    old = len(basis)
    for v in singles:
        pivot_add(basis, v)
    assert len(basis) == 2*n and old == 2*n-2
    print(f"私表平衡方程 {len(rows)} 条，整行秩 {old}，补 {len(basis)-old} 条单块行即可。")


def check_matching(values, sign):
    u = sorted({a+sign*b for a in values for b in values})
    owner = {v:v for v in u}
    road = defaultdict(set)
    selected = []
    for a in values:
        d = a-values[0]
        pairs = [(x, x+d) for x in u if x+d in owner]
        assert len(pairs) >= len(values)
        if any(owner[x] == owner[y] for x, y in pairs):
            continue
        selected.append(d)
        used = set()
        for x, y in pairs:
            if x in used or y in used:
                continue
            used.update((x, y))
            road[x].add(y)
            road[y].add(x)
            before, after = owner[y], owner[x]
            owner = {v:(after if t == before else t) for v, t in owner.items()}
        assert 3*len(used) >= 2*len(values)
    assert len(selected) <= 3*len(u)*log2(2*len(u))/len(values)
    for a in values:
        d = a-values[0]
        x, y = next((v, v+d) for v in u if owner.get(v+d) == owner[v])
        queue = deque([(x, [])])
        seen = {x}
        while queue:
            v, word = queue.popleft()
            if v == y:
                assert sum(word) == d and len(word) < len(u)
                assert all(z in selected or -z in selected for z in word)
                break
            for t in road[v]-seen:
                queue.append((t, word+[t-v]))
                seen.add(t)
        else:
            raise AssertionError("频繁差未由匹配连通")


def energy(seq, tol=0):
    count = Counter(i-j for i in seq for j in seq)
    return sum(n*count[x+offset] for x, n in count.items() for offset in range(-tol, tol+1))


def main():
    private_test()
    rng = Random(341128)
    for _ in range(35):
        sample = sorted(rng.sample(range(-120, 121), rng.randrange(2, 23)))
        for sign in (1, -1):
            check_matching(sample, sign)
    print("和集及差集共 70 组，逐条路径和整数系数长度通过。")
    checked = 0
    for _ in range(20):
        lists, costs = [], []
        for _ in range(4):
            cells = sorted(rng.sample(range(30), rng.randrange(4, 10)))
            rate = rng.randrange(1, 4)
            values = [10*c+rng.randrange(10) for c in cells for _ in range(rng.randrange(rate, 2*rate))]
            assert energy(values, 10) <= 7*(2*rate)**4*energy(cells)
            lists.append(values)
            costs.append(energy(values))
        for coeff in ((1, -1, 1, -1), (7, 4, -13, 19), (-5, 1, 3, -2)):
            a, b, c, d = ([k*x for x in row] for k, row in zip(coeff, lists))
            first = Counter(x+y for x in a for y in b)
            second = Counter(x+y for x in c for y in d)
            for offset in (0, 100, 300):
                value = sum(n*second[offset-z] for z, n in first.items())
                assert value**4 <= costs[0]*costs[1]*costs[2]*costs[3]
                checked += 1
    print(f"含重分比的格差与四项加权碰撞计数通过，加权比较 {checked} 次。")


if __name__ == "__main__":
    main()
