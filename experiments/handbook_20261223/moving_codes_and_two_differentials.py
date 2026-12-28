"""有限核验简单根续取、切片的样本代表及双向微分中的公共系数。"""

from fractions import Fraction as Q
from itertools import product, combinations
from math import comb
from random import Random


def root_selection():
    """逐次求导直到所给实根成为单根，用系数表直接检查。"""
    count = 0
    for x, y, k, l in product(range(-3, 4), range(-3, 4), range(1, 5), range(1, 4)):
        if x == y:
            continue
        pol = [0]*(k+l+1)
        for i, j in product(range(k+1), range(l+1)):
            pol[i+j] += comb(k, i)*comb(l, j)*(-x)**(k-i)*(-y)**(l-j)
        for r in range(k+1):
            val = sum(c*x**i for i, c in enumerate(pol))
            assert (val == 0) == (r < k)
            pol = [i*c for i, c in enumerate(pol) if i]
        count += 1
    return count


def slice_samples():
    """一维移动编码，给每条轨迹两个分支。用所有临界参数和中间参数核对小片。"""
    n = 24
    graph = [(i*i % 7-3, i-14) for i in range(n)]
    levels = [-4, -1, 2, 5]
    cuts = set()
    for (a, b), offset, v in product(graph, (0, 2), levels):
        if a:
            cuts.add(Q(v-b-offset, a))
    cuts = sorted(cuts)
    times = cuts+[cuts[0]-1, cuts[-1]+1]+[(u+v)/2 for u, v in zip(cuts, cuts[1:])]
    traces = {}
    small = 0
    for t in times:
        classes = []
        for j in range(len(levels)+1):
            here = set()
            for i, (a, b) in enumerate(graph):
                for offset in (0, 2):
                    z = a*t+b+offset
                    if z not in levels and sum(z > v for v in levels) == j:
                        here.add(i)
            if len(here) < 5:
                small += 1
            classes.append(here)
        traces[t] = classes
    sample = set()
    todo = [row for classes in traces.values() for row in classes if len(row) >= 5]
    while todo:
        pivot = max(range(n), key=lambda i: sum(i in row for row in todo))
        sample.add(pivot)
        todo = [row for row in todo if pivot not in row]
    for t, classes in traces.items():
        for row in classes:
            if len(row) >= 5:
                assert row & sample
    assert 0 < len(sample) < n
    # 将邻近参数的成员迹分开，对每一组测定冲突标号和全部小片。
    assigned = sorted(times)
    charged = 0
    for j in range(0, len(assigned), 4):
        group = [traces[t] for t in assigned[j:j+4]]
        conflict = set().union(*(a ^ b for rows in group for a, b in zip(rows, group[0])))
        cover = conflict.copy()
        for a in group[0]:
            stable = a - conflict
            if len(stable) < 5:
                cover.update(stable)
        for rows in group:
            for a in rows:
                if len(a) < 5:
                    assert a <= cover
                    charged += 1
    assert charged == small
    return len(times), len(sample), charged


def cofactor_cones():
    """二元系数空间中使用两条极射线，在中间没有符号变化时核对同号相加。"""
    total = 0
    for a, b in combinations(range(-5, 7), 2):
        for left, right in product((1, 2, 8), repeat=2):
            for x in range(-7, 8):
                # 两个多项式分别取 x-a 与 b-x。
                if a <= x <= b:
                    f, g = Q(x-a), Q(b-x)
                    val = left*f+right*g
                    assert abs(val) == left*abs(f)+right*abs(g)
                    assert max(left*abs(f), right*abs(g)) >= abs(val)/2
                    total += 1
    return total


def differential():
    """取标准正交列，直接微分还原切片隐变量，末项也参与联立求解。"""
    rng = Random(1991)
    total = 0
    for b, sign, shift, length in product(range(1, 8), (-1, 1), (0, 1, 4), (1, 9, 80)):
        chosen = [Q(rng.randrange(-12, 13), 7) for _ in range(b)]
        rate = Q(sign*1000)
        v = [Q(shift*(i+1), b) for i in range(b)]
        epsilon = Q(1, 10**6)
        # 取 W a 的前 b 项为零，末项为 length，前 b 个方向取不同标准基。
        g = Q(rng.randrange(1, 12))
        h = abs(rate)*g
        error = [epsilon*h*Q((-1)**i, 2*(b+1)) for i in range(b+1)]
        intercept = [error[i] - v[i]*chosen[i] for i in range(b)]
        last = rate*length + error[-1]

        def equations(point, r):
            return [v[i]*point[i]+intercept[i]-r*(point[i]-chosen[i])
                    for i in range(b)]+[last-r*length]

        assert equations(chosen, rate) == error
        residual = [Q(rng.randrange(-10, 11), 10) for _ in range(b)]
        target = Q(rng.randrange(-100, 101), 3)
        coded = target+sum(x*y for x, y in zip(chosen, residual))
        assert coded-sum(x*y for x, y in zip(chosen, residual)) == target
        dual = [-residual[i]/(v[i]-rate) for i in range(b)]+[Q(0)]
        for i in range(b+1):
            changed = chosen.copy()
            if i < b:
                changed[i] += 1
            after = equations(changed, rate+(i == b))
            proj = sum(w*(x-y) for w, x, y in zip(dual, after, error))
            assert proj == (-residual[i] if i < b else 0)
        assert sum(abs(x*y) for x, y in zip(dual, error)) <= epsilon*g
        total += 1
    return total


if __name__ == "__main__":
    print(f"实根重数与降阶 {root_selection()} 组。")
    n, s, k = slice_samples()
    print(f"参数切片 {n} 个，预选 {s} 个样本标号，逐片核对 {k} 份小片覆盖。")
    print(f"代表点同号与极射线最大项 {cofactor_cones()} 组。")
    print(f"两次估值之间的隐变量、微分对偶与误差 {differential()} 组。")
