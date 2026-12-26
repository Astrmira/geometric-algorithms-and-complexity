"""核对指定叶的唯一选择、二阶矩、尺度费用及短区间二分。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, permutations, product


def check_charges():
    """逐一核对所有收费的进入边，根没有进入边。"""
    count = 0
    for depth in range(1, 5):
        m = 2**depth
        for mask in range(1, 2**m):
            forced = {m+i for i in range(m) if mask >> i & 1}
            for pos in range(m-1, 0, -1):
                if 2*pos in forced and 2*pos+1 in forced:
                    forced.add(pos)
            charges = [i for i in forced if i != 1]
            roots = [i for i in forced if i != 1 and i//2 not in forced]
            charges.extend(i//2 for i in roots if i//2 != 1)
            assert len(charges) == len(set(charges))
            assert all(2 <= i < 2*m for i in charges)
            assert m*len(charges) >= (2*m-2)*mask.bit_count()
            count += 1
    print("指定叶的互异收费及下界通过，非空掩码数", count)


def check_moments():
    """在两张小型无四圈关联图上，用不同枚举次序计算精确矩。"""
    for n, offsets in ((7, (0, 1, 3)), (13, (0, 1, 3, 9))):
        lines = [{(i+j) % n for j in offsets} for i in range(n)]
        assert all(len(x & y) == 1 for x, y in combinations(lines, 2))
        pairs = [tuple(x-{0}) for x in lines if 0 in x]
        leaves = Counter()
        for a, b in permutations(pairs, 2):
            for u in permutations(a, 2):
                for w in permutations(b, 2):
                    assert len(set(u+w)) == 4
                    leaves[sum(1 << i for i in u+w)] += 1
        total = sum(leaves.values())
        first = second = 0
        for mask in range(1 << (n-1)):
            score = sum(v for f, v in leaves.items() if f & (mask << 1) == f)
            weight = 2**(n-1-mask.bit_count())
            first += score*weight
            second += score**2*weight
        mean = Q(first, 3**(n-1)*total)
        ratio = Q(second, 3**(n-1)*total**2)/mean**2
        overlap = sum(v*w*3**((f & g).bit_count())
                      for f, v in leaves.items() for g, w in leaves.items())
        assert mean == Q(1, 3**4)
        assert ratio == Q(overlap, total**2)
        print("叶像交集与两次枚举的矩一致，点数", n, "有序嵌入数", total, "二阶矩比", ratio)


def check_scale():
    """按有理数核对停层、密度及消元指数。"""
    parent = Q(11, 10)**2
    assert 2*parent-3 == -Q(29, 50)
    p = Q(11, 20)
    assert Q(1, 3)+12*(Q(2, 3)-p) < 2
    assert 27*(Q(2, 3)-p) > 3
    assert 2+27*p < 17
    # 依次为一次对数、二重对数和三重对数的幂次。
    loss = (Q(1, 2), -Q(3, 2), -4)
    bins = (0, 1, 0)
    seed = (0, 1, 2)
    rounds = (0, 1, 5)
    height = tuple(2*x+y+z+t for x, y, z, t in zip(loss, bins, seed, rounds, strict=True))
    assert height == (1, 0, -1)
    cost = tuple(y-x for x, y in zip(loss, seed, strict=True))
    assert cost == (-Q(1, 2), Q(5, 2), 6)
    print("停层损耗指数、单档下界、消元及总费用指数通过")


def check_strips():
    """从每条权重不超过四分之一的分布中寻找两侧都重的分界。"""
    count = 0
    for depth in (2, 3):
        for row in product(range(4), repeat=2**depth):
            if sum(row) < 12:
                continue
            pos = row
            while len(pos) > 1:
                h = len(pos)//2
                a, b = pos[:h], pos[h:]
                if min(sum(a), sum(b))*2*depth >= 12:
                    break
                pos = a if sum(a) >= sum(b) else b
            assert len(pos) >= 2
            count += 1
    print("短区间二分的分界通过，整数权分布数", count)


if __name__ == "__main__":
    check_charges()
    check_moments()
    check_scale()
    check_strips()
