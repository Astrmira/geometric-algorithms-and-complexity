"""对固定样本的贝叶斯比较、分箱恒等式和交换可达性做独立有限核验。"""
from collections import defaultdict, deque
from decimal import Decimal as D, localcontext
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from math import comb, prod

P, Q = F(13, 25), F(12, 25)
WEIGHTS = tuple(1 - (-Q / P) ** j for j in range(4))


def check_scores():
    # 对每个留出点，把其余真实标签与槽内容固定。直接比较两个完整联合概率。
    n = 5
    edges = list(combinations(range(n), 3))
    result = 0
    forced = 0
    for peers in product((0, 1), repeat=n-1):
        if not sum(peers):
            continue
        values = []
        for d in range(2):
            bits = (d,) + peers
            values.append([WEIGHTS[sum(bits[j] for j in e)] for e in edges])
        z0, z1 = map(sum, values)
        for slots in combinations_with_replacement(range(len(edges)), 3):
            low = Q * prod(values[0][i] / z0 for i in slots)
            high = P * prod(values[1][i] / z1 for i in slots)
            if not low and not high:
                continue
            marks = [sum(peers[j-1] for j in edges[i] if j) for i in slots if 0 in edges[i]]
            if 0 in marks:
                assert not low and high
                forced += 1
            else:
                assert high / low == P/Q * (z0/z1)**3 * prod(WEIGHTS[j+1]/WEIGHTS[j] for j in marks)
            result += 1
    print("五点三槽后验比已逐一核对，含重数、零标记和有限归一化", result, "组，强制为高", forced, "组。")


def check_constants():
    # 以下高精度小数核对仅防录入错误。渐近结论用正文的解析式。
    rows = [tuple(comb(2, j)*P**j*Q**(2-j)*WEIGHTS[j+d] for j in range(3)) for d in range(2)]
    assert rows[0] == (0, F(24, 25), F(1, 25))
    assert rows[1] == (F(144, 325), F(24, 325), F(157, 325))
    with localcontext() as context:
        context.prec = 65
        u, w = D(13).ln(), (D(157)/13).ln()
        t = (24*u/w).ln()/D(157).ln()
        x, y = D(24)/25 * (-u*t).exp(), (w*t).exp()/25
        assert abs(x*u-y*w) < D("1e-60")
        j, variance = 3*(1-x-y), 3*(x*u*u+y*w*w)
        pi = D("3.141592653589793238462643383279502884197169399375105820974944")
        c = (D(12)/25)*(D(13)/12)**t/(t*(1-t)*(2*pi*variance).sqrt())
        assert D("1.8512693463") < j < D("1.8512693464")
        assert D(".5401699120") < 1/j < D(".5401699121")
        assert D(".4361703852") < c*j.sqrt() < D(".4361703853")
        print("恢复阈值与临界区参数已核对，阈值约为", round(1/j, 10), "，窗口系数约为", round(c*j.sqrt(), 10))


def check_bins():
    # 用高端点总数作分箱观测。在未去重的三元组模型里，逐槽卷积后直接求二阶矩。
    law = [F(1)]
    coeff = (Q/P)**3
    for size in range(1, 11):
        conv = [F(0)] * (3*size+1)
        for count, old in enumerate(law):
            for j in range(4):
                conv[count+j] += old*comb(3, j)*P**j*Q**(3-j)*WEIGHTS[j]
        law = conv
        null = [comb(3*size, j)*P**j*Q**(3*size-j) for j in range(3*size+1)]
        assert sum(law) == 1 and sum(null) == 1
        second = sum(x*x/y for x, y in zip(law, null, strict=True))
        assert second == sum(F(comb(size, j)**2, comb(3*size, 3*j))*coeff**j for j in range(size+1))
        for degree in (1, 2, 3):
            diff = sum((x-y)*(j-3*size*P)**degree for j, (x, y) in enumerate(zip(law, null, strict=True)))
            assert diff == (6*size*Q**3 if degree == 3 else 0)
    print("一至十槽分箱的二阶矩及三阶中心矩增量均已精确核对。")


def check_switches():
    # 对每组固定列和只从一个矩阵出发，直接广搜全部合法交换，不使用交错圈分解。
    rows = list(combinations(range(5), 3))
    groups = defaultdict(set)
    for matrix in product(rows, repeat=4):
        groups[tuple(sum(v in e for e in matrix) for v in range(5))].add(matrix)
    for family in groups.values():
        todo = deque([(family.pop(), 0)])
        while todo:
            matrix, depth = todo.popleft()
            assert depth <= 12
            for i, j in combinations(range(4), 2):
                x, y = set(matrix[i]), set(matrix[j])
                for u, v in product(x-y, y-x):
                    new = list(matrix)
                    new[i] = tuple(sorted(x-{u} | {v}))
                    new[j] = tuple(sorted(y-{v} | {u}))
                    candidate = tuple(new)
                    if candidate in family:
                        family.remove(candidate)
                        todo.append((candidate, depth+1))
        assert not family
    print("五点四槽的全部一万张有序表已按列和核对，连通分量数为", len(groups))


if __name__ == "__main__":
    check_scores()
    check_constants()
    check_bins()
    check_switches()
