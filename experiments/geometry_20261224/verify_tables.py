"""共同次序表的独立有限核验。穷举真实并集，再用逐槽贪心和分离预算交叉核对。"""
from itertools import product
from functools import lru_cache


def pieces(n, cuts):
    start = 0
    for right in range(1, n+1):
        if right == n or cuts & (1 << (right-1)):
            yield start, right
            start = right


@lru_cache(None)
def intervals(n, cuts):
    return tuple(((1 << j) - (1 << i))
                 for a, b in pieces(n, cuts)
                 for i in range(a, b) for j in range(i+1, b+1))


def greedy(mask_list):
    # 结束位置相同的区间都包含该位置，次序不影响结果。
    chosen = 0
    for mask in sorted(mask_list, key=int.bit_length):
        if not mask & chosen:
            chosen |= 1 << (mask.bit_length()-1)
    return chosen.bit_count()


def check(n, cuts):
    slots = [intervals(n, x) for x in cuts]
    k = len(slots)
    unions = {0}
    for family in slots:
        unions.update({a | b for a in unions for b in family})
    # 大小为 r 的重并集存在性等同于至少有 r 个可同时留下的标签。
    missed = [0] * (1 << n)
    for m in unions:
        missed[m] = m.bit_count()
    for i in range(n):
        for mask in range(1 << n):
            if mask & (1 << i):
                missed[mask] = max(missed[mask], missed[mask ^ (1 << i)])
    cost = [n] * (n+1)
    separate = [n] * (n+1)
    via_marks = [n] * (n+1)
    for mask in range(1 << n):
        left = (1 << n)-1-mask
        size = mask.bit_count()
        if missed[left] < n:
            i = missed[left]+1
            cost[i] = min(cost[i], size)
        # 第二份算法直接计所有未刺区间的最大长度。
        height = sum(max((m.bit_count() for m in row if not m & mask), default=0)
                     for row in slots)
        if height < n:
            via_marks[height+1] = min(via_marks[height+1], size)
    for budgets in product(*(range(1+max(map(int.bit_count, s))) for s in slots)):
        i = sum(budgets)+1
        if i <= n:
            chosen = greedy(m for s, cap in zip(slots, budgets)
                            for m in s if m.bit_count() > cap)
            separate[i] = min(separate[i], chosen)
    for i in range(1, n+1):
        for seq in [cost, separate, via_marks]:
            seq[i] = min(seq[i], seq[i-1])
        assert via_marks[i] == separate[i]
        assert cost[i] <= separate[i] <= cost[i]+k*(k-1)
    return n, len(unions), sum(a < b for a, b in zip(cost, separate)), max(
        b-a for a, b in zip(cost, separate))


def main():
    assert __debug__, '核验需要保留断言'
    count = thresholds = unions = strict = highest = 0
    for n in range(2, 9):
        cuts = (1 << (n-1))-1
        # 覆盖所有两层小分割、任意不同步的三槽以及自由单点。
        tests = [(a, b, cuts, cuts) for a in range(cuts+1)
                 for b in range(a, cuts+1) if n <= 6 or a*b % 29 == 0]
        if n <= 5:
            tests += [(a, b, c) for a in range(cuts+1)
                      for b in range(a, cuts+1) for c in range(b, cuts+1)]
        tests += [(cuts,)*n]
        for family in tests:
            t, u, s, h = check(n, family)
            count += 1
            thresholds += t
            unions += u
            strict += s
            highest = max(highest, h)
    assert strict > 0 and highest >= 7
    print('已核验表数', count, '整数阈值数', thresholds, '逐表可达并集数之和', unions)
    print('预算上界严格大于真值的次数', strict, '最大差', highest)
    print('区间逐槽贪心、未刺最大长度和真实并集的误差界均已通过')


if __name__ == '__main__':
    main()
