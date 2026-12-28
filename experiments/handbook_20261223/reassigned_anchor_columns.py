"""核对列下标改变后的行插值、两侧余量和高维指数。"""

from fractions import Fraction as Q
from itertools import combinations


def solve(a, b):
    n = len(b)
    data = [list(x)+[y] for x, y in zip(a, b)]
    for i in range(n):
        k = next(k for k in range(i, n) if data[k][i])
        data[i], data[k] = data[k], data[i]
        pivot = data[i][i]
        data[i] = [t/pivot for t in data[i]]
        for j in range(n):
            if j != i:
                factor = data[j][i]
                data[j] = [u-v*factor for u, v in zip(data[j], data[i])]
    return [row[-1] for row in data]


def reassignment():
    """对不同下标子集直接解转置系统，以两边增长次序作唯一限制。"""
    scale = Q(10**4)
    count = nontrivial = 0
    for cut in range(7):
        for width in range(1, 5):
            for selected in combinations(range(6), width):
                early = sum(i < cut for i in selected)
                times = list(range(-early, 0))+list(range(1, width-early+1))
                basis = [[scale**((2*i-1)*t) for t in times] for i in selected]
                target = [Q(1)]*width
                weights = solve(basis, target)
                assert all(sum(x*y for x, y in zip(row, weights)) == 1 for row in basis)
                assert sum(abs(x)*scale**((2*cut-2)*t) for x, t in zip(weights, times)) <= Q(1, 50)
                # 第一次用的是另一组列，不改变它的任何锚值。
                for previous in combinations(range(6), width):
                    new_cut = previous[early] if early < width else 6
                    old_basis = [[scale**((2*i-1)*t) for t in times] for i in previous]
                    original_weights = solve(old_basis, target)
                    original_cost = sum(abs(x)*scale**((2*new_cut-2)*t)
                                        for x, t in zip(original_weights, times))
                    assert original_cost <= Q(1, 50)
                    nontrivial += previous != selected
                    count += 1
    return count, nontrivial


def saved_columns():
    total = wins = 0
    example = None
    for m in range(4, 66):
        d0 = m//4
        for s in range((2*m+1)//3+1):
            for after in range(s+1):
                before = s-after
                # 原右段中高指标数可以小于新分界之后的高指标数。
                for right in range(0, m-before+1):
                    if after > right:
                        if s > (m+1)//2 or m-right+2*after-1 > 2*m-s:
                            continue
                    new = min(before, m-right)+min(after, right)
                    assert m-2*s+new >= d0
                    total += 1
                    if after > right > 0 and m-s-after < d0 and right < d0:
                        wins += 1
                        example = example or (m, s, after, right)
    assert wins > 0 and example
    return total, wins


def dimensions():
    for d in range(30, 100001):
        k = (d+21)//17
        t = d-k
        c = 2*(k-2)
        assert t+1 >= 4*(2*c+3)
        assert k+(d+1)//2 <= t and t >= 2*k-3 and 2*t >= d
        assert t < 4*(2*(c+2)+3)
    return 100001-30


if __name__ == "__main__":
    count, changed = reassignment()
    print(f"逐列插值组合 {count} 组，其中两次所取下标不同的有 {changed} 组。")
    count, wins = saved_columns()
    print(f"原右段与工作组之后的锚点数量 {count} 组，含 {wins} 组旧的两个整数余量均可不足的情形。")
    print(f"逐维核对标记数和参数预算 {dimensions()} 组。")
