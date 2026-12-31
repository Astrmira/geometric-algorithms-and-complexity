"""三列计数的局部核对。直接枚举两段路径的可达状态，不依赖求解器。"""
from collections import Counter, defaultdict
from itertools import combinations, permutations, product
from math import comb
from random import Random
from verify_shortcuts import require

BASIC = "完整"
MISSING = "竖列缺步"
TURN = "提前转弯"
JUMPS = ("跳过偶数", "跳过奇数")


def cells(u):
    return [(x, y) for x in range(u+1) for y in range(x+1)]


def admissible(H, B, require_transitive):
    for p, q in combinations(H, 2):
        i = 0 if (p, q) in B else 1
        if p[i] >= q[i]:
            return False
    return not require_transitive or all(
        (p, r) in B for p, q, r in combinations(H, 3)
        if (p, q) in B and (q, r) in B)


def small(g):
    """遍历二阶三角形的每个子集、合法顺序与边分类。"""
    full = cells(2)
    for n in range(7):
        for H in permutations(full, n):
            if any(p[0] >= q[0] and p[1] >= q[1] for p, q in combinations(H, 2)):
                continue
            forced = {(p, q) for p, q in combinations(H, 2) if p[1] >= q[1]}
            both = [(p, q) for p, q in combinations(H, 2) if p[0] < q[0] and p[1] < q[1]]
            for w in product((0, 1), repeat=len(both)):
                B = forced | {e for e, bit in zip(both, w) if bit}
                if admissible(H, B, g == 2):
                    yield H, B


def random_grid(rng, u, g):
    """顺序扩充逐坐标包含关系。先放必须的边，再视需要闭合传递性。"""
    a = rng.uniform(0.1, 0.9)
    density = rng.choice((0.4, 0.65, 0.8, 0.95, 1.0))
    W = [p for p in cells(u) if rng.random() < density]
    H = sorted(W, key=lambda p: p[0]*a+p[1]*(1-a)+rng.random()*min(a, 1-a)*0.95)
    B = {(p, q) for p, q in combinations(H, 2)
         if p[1] >= q[1] or p[0] < q[0] and rng.random() < 0.3}
    if g == 2:
        for q in H:
            prior = [p for p in H if (p, q) in B]
            after = [r for r in H if (q, r) in B]
            B.update(product(prior, after))
    return H, B


def reach(H, B, g):
    """对每点分别存全部完整竖向起点，以及横向阶段可能的起点、偏移和损失类别。"""
    A, F = {}, {}
    occupied = set(H)
    for i, p in enumerate(H):
        x, y = p
        A[p] = {x} if y == 0 else set()
        for q in H[:i]:
            if (q, p) not in B and q[1]+1 == y and abs(x-q[0]) <= g:
                A[p].update(A[q])
        F[p] = set()
        if y == x:
            F[p].update((s, 0, BASIC) for s in A[p])
            if g == 2:
                holes = [r for r in range(x) if (x, r) not in occupied]
                if not holes and x > 0 or holes == [0]:
                    F[p].add((x, 1, MISSING))
                if not holes and x > 1 or len(holes) == 1 and holes[0] > 0:
                    F[p].add((x, 0, MISSING))
        if g == 2 and y == x-1:
            F[p].update((s, 0, TURN) for s in A[p])
        for q in H[:i]:
            if (q, p) not in B or abs(y-q[1]) > 1:
                continue
            if q[0] == x-1:
                F[p].update(F[q])
            if g == 2 and q[0] == x-2:
                F[p].update((s, L, JUMPS[(x-1) % 2])
                            for s, L, kind in F[q] if kind == BASIC)
    return A, F


def recode(u, H, B, g):
    A, F = reach(H, B, g)
    coding = {}
    for p in H:
        x, y = p
        def horizontal(r):
            return max([x-g]+[x-(kind != BASIC) for s, L, kind in F[p] if s >= r])
        def vertical(r):
            return y if any(s >= r for s in A[p]) else y-1
        fixed = [(a, b) for a in range(x-g, x+1) for b in (y-1, y)
                 if a == horizontal(b) and b == vertical(a)]
        X, Y = max(fixed)
        require(0 <= Y and Y <= y and X <= x)
        if X < Y:
            require(g == 2 and x == y)
            require(sum((x, z) not in F for z in range(y)) >= 2)
        coding[p] = X, Y
    require(len(set(coding.values())) == len(H))
    # 为各个末点纵坐标计算阻止合格路径所必需的最小外部空位数。
    extra = [0]*(u+1)
    for (x, y), W in F.items():
        h = sum(b == y and a > x for a, b in H)
        for s, L, kind in W:
            if s >= y-1:
                extra[y] = max(extra[y], x-(kind != BASIC)+h+g-u)
    for y, budget in enumerate(extra):
        require(sum(p[1] == y and X > u-g for p, (X, Y) in coding.items()) <= budget)
    holes = comb(u+2, 2)-len(H)
    require(len(H) <= comb(u-g+2, 2)+(g-1)*holes//2+sum(extra))
    return F, coding


def swaps(F, g):
    """任取逆序配对，直接在整张可达表内查找交换的结果。"""
    layers = defaultdict(set)
    for (x, y), W in F.items():
        for s, L, kind in W:
            if s >= y-1:
                layers[x, L, kind].add((s, y))
    counts = Counter()
    for (x, L, kind), W in list(layers.items()):
        for (a, b), (c, d) in combinations(sorted(W), 2):
            if a == c or b <= d:
                continue
            counts[kind] += 1
            P, Q = (a, d), (c, b)
            if P in W and Q in W:
                continue
            require(g == 2 and kind in (*JUMPS, TURN))
            zero = layers[x, 0, BASIC]
            require(any(e in zero for e in (P, Q, (a, b), (c, d))))
            counts["改接后有完整路径"] += 1
    return counts


def verify():
    rng = Random(20261231)
    total = Counter()
    for g in (1, 2):
        count = inversions = 0
        def many():
            for H, B in small(g):
                yield 2, H, B
            for u in range(3, 10):
                for _ in range(100):
                    yield u, *random_grid(rng, u, g)
        for u, H, B in many():
            require(admissible(H, B, g == 2))
            F, code = recode(u, H, B, g)
            total.update(swaps(F, g))
            inversions += sum(x < y for x, y in code.values())
            count += 1
        print("总长超额", g, "三角截面", count, "倒置编码", inversions)
    require(all(total[t] for t in (BASIC, TURN, MISSING, *JUMPS)))
    print("逆序配对的核对次数", dict(total))


if __name__ == "__main__":
    verify()
