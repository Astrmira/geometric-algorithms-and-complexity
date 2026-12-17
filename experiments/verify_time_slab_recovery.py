"""精确复核笔记 428–431 中的叶位节省、时间清单和满子树计数。"""

from fractions import Fraction as Q
from itertools import product


A = Q(1, 4)
ZERO = Q(0)
ONE = Q(1)


def drop(x):
    return min(A, max(x*A/(1+A), (x+2*A-1)/2))


def twice(x):
    y = x-drop(x)
    return y-drop(y)


def original(v, mask):
    """由两次单步转移和支撑约束计算，不用正文的五类公式。"""
    if not any(mask):
        return ZERO, ZERO
    if len(mask) == 1:
        c = min(v, A+drop(v))
        return c, v-c
    h = len(mask)//2
    left, right = mask[:h], mask[h:]
    c1, z1 = original(v, left)
    c2, z2 = original(v, right)
    s = v if all(mask) else max(z1, z2)
    pay = s-twice(s)
    if all(left) or all(right):
        pay = max(pay, v-1+A)
    return c1+c2+pay, max(ZERO, s-pay)


def by_type(v, mask):
    """按一层子树含几个叶位分类，独立计算根的五种费用。"""
    x, y = sorted((sum(mask[:2]), sum(mask[2:])))
    z = max(ZERO, min(Q(4, 5)*v-A, v/2))
    p = min(16*z/25, z-max(ZERO, v-3*A))
    f = max(9*v/25, 3*v/5-Q(1, 5))
    cp = A-p
    cb = 2*(A-z)+f
    g = max(9*(v-f)/25, v-3*A)
    return {(0, 1): A-16*p/25, (1, 1): 2*A-41*p/25,
            (0, 2): cb+g, (1, 2): cp+cb+g, (2, 2): 2*cb+f}[(x, y)]


def four():
    # 分段点包括近远切换、直接支撑开始生效、两种内部节省相等的点。
    knots = {ZERO, ONE, Q(5, 16), 3*A, Q(5, 6), Q(75, 82)}
    for l, r in zip(sorted(knots), sorted(knots)[1:]):
        def gap(v):
            return v-3*A-9*twice(v)/25
        if gap(l)*gap(r) < 0:
            knots.add((r*gap(l)-l*gap(r))/(gap(l)-gap(r)))
    cases = [mask for mask in product((0, 1), repeat=4) if any(mask)]
    best = {}
    checks = 0
    for mask in cases:
        for l, r in zip(sorted(knots), sorted(knots)[1:]):
            for t in (ZERO, Q(1, 3), Q(1, 2), Q(2, 3), ONE):
                v = l+t*(r-l)
                cost = original(v, mask)[0]+sum(mask)*(A-v)
                assert cost == by_type(v, mask)
                assert cost == (1-t)*by_type(l, mask)+t*by_type(r, mask)
                kind = tuple(sorted((sum(mask[:2]), sum(mask[2:]))))
                best[kind] = min((cost, v), best.get(kind, (cost, v)))
                checks += 1
    assert min(best.values()) == (Q(1, 50), Q(75, 82))
    assert len(cases) == 15 and len(best) == 5
    print("四叶非空指定数", len(cases), "原式与分类公式对照数", checks)
    for kind in sorted(best):
        print("两子树指定叶数", kind, "最小余量及所在参数", *(str(z) for z in best[kind]))


def count_internal():
    """在所有非空指定上按原规则计费，核对支撑界恰好使用几次。"""
    table = {(0, 0): 1, (1, 0): 1}
    for h in range(1, 9):
        half = 1 << (h-1)
        nxt = {}
        for (i, x), (j, y) in product(table, repeat=2):
            pair = i+j, x+y+int(i == half or j == half)
            nxt[pair] = nxt.get(pair, 0)+table[i, x]*table[j, y]
        assert all(cost == k-int(k == 2*half) for k, cost in nxt)
        assert sum(nxt.values()) == 1 << (2*half)
        table = nxt
    print("满内部结点和非满父结点的合并计数核对到叶数", 2*half)


def chronological():
    """逐个核对有空段、并列时刻及末段未取尽时的清单约束。"""
    checks = 0
    for counts in product(range(5), repeat=5):
        times = [i for i, count in enumerate(counts) for _ in range(count)]
        for d in range(1, 8):
            early = times[:d]
            rest = [i for i in times[d:] if i > early[-1]]
            if rest:
                assert len(early) == d and min(rest) > max(early)
            assert len(times)-len(rest) <= d+max(counts)
            checks += 1
    print("时间清单逐项核对数", checks)


if __name__ == "__main__":
    four()
    count_internal()
    chronological()
