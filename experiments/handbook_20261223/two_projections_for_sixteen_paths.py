"""核对两种路径矩阵的计数恒等式和谱分档指数。"""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from four_step_counts_and_geometric_reports import finite_table


def gram(rows):
    result = Counter()
    for row in rows.values():
        for (j, a), (z, b) in product(row.items(), repeat=2):
            result[j, z] += a*b
    return result


def check_split():
    # 计算完整三步路，允许回退。整数格上先去掉分母 m³。
    m = 3
    lines, flags, at = finite_table(m)
    paths = defaultdict(list)
    for p in at:
        for i in at[p]:
            for q in flags[i]:
                for j in at[q]:
                    paths[p].append((i[0], q[0], j))
    for step in (1, 2):
        cover1, cover2, target = Counter(), Counter(), Counter()
        for move in (0, 2*step):
            table1, table2 = defaultdict(Counter), defaultdict(Counter)
            for i in lines:
                index = (i[0]+move)//(4*step)
                for p in flags[i]:
                    for q in flags[i]:
                        for j in at[q]:
                            table1[p, index][j] += 1
                            table2[p, index][j, q[0]//step] += 1
            g1, g2 = gram(table1), gram(table2)
            d2, all2 = Counter(), Counter()
            for ((j, a), (z, b)), num in g2.items():
                all2[j, z] += num
                if abs(a-b) <= 2:
                    d2[j, z] += num
            assert all2 == g1
            direct1, direct2 = Counter(), Counter()
            for entries in paths.values():
                for (s, x, j), (t, y, z) in product(entries, repeat=2):
                    if move == 0 and abs(s-t) <= step and abs(x-y) <= step:
                        target[j, z] += 1
                    if (s+move)//(4*step) == (t+move)//(4*step):
                        direct1[j, z] += 1
                        if abs(x//step-y//step) <= 2:
                            direct2[j, z] += 1
            assert direct1 == g1 and direct2 == d2
            cover1 += g1
            cover2 += d2
        assert all(v <= cover2[key] <= cover1[key] for key, v in target.items())
    print("两种谱矩阵的逐项计数、近对角求和与两套平移网格核验通过。")


def check_exponents():
    # 仿射指数的极值在相应三角形或梯形顶点取到。
    for e in (Q(0), Q(2,9)):
        mid = 3-e
        for a in (Q(0), mid, Q(3)):
            first = max(-1-2*a/3, -e/3-a)
            second = max(-2-a/3, -2*e/3-a)
            if a <= mid:
                assert first+a <= -e/3 and second+a <= -2*e/3
            if a >= mid:
                diag = first+a-3
                assert 9+diag+2*first+a <= 3
                assert 2*second+a <= -3
        assert 8*e/3 <= 1-e
        assert (5-2)*e/3 >= e
        for k in range(5, 81):
            ex = 6-(2+k)*e+max(0, (k-16)*e/3)
            assert ex == (6-(2+k)*e if k <= 16 else 6-(2*k+22)*e/3)
    assert (32+18*7)*Q(1,6) == Q(16,3)+3*7
    print("谱首段的迹、后段的二三次幂和、十六条路的分段交界核验通过。")


if __name__ == "__main__":
    check_split()
    check_exponents()
