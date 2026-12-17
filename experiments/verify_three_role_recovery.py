"""整数与有理数复算笔记 299–301 的分层抽样和双尺度插值。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import prod


def level_count(totals):
    """指定叶块可以来自不同层。分别复算最早层和当前层的费用。"""
    for depth in (2, 3, 4):
        leaves = 1 << depth
        if depth < 4:
            inputs = product(range(4), repeat=leaves)
        else:
            inputs = (
                tuple((1 + j % 3) if mask >> j & 1 else 0 for j in range(leaves))
                for mask in range(1, 1 << leaves)
            )
        for assignment in inputs:
            k = sum(j != 0 for j in assignment)
            if not k:
                continue
            full = [False] * leaves + [j != 0 for j in assignment]
            promotions = []
            for node in reversed(range(1, leaves)):
                left, right = 2 * node, 2 * node + 1
                full[node] = full[left] and full[right]
                if not (full[left] or full[right]):
                    continue
                if node == 1 and k != leaves:
                    continue
                if left < leaves:
                    promotions.append(3)
                else:
                    levels = [assignment[t - leaves] for t in (left, right) if full[t]]
                    promotions.append(min(levels))
            missing = k - len(promotions)
            assert missing in (0, 1)
            assert not missing or 2 * k >= leaves
            # 层数越小，g 越大。直接核对乘积指数，消去至多一个 g 的损失。
            exponents = (0, 1, 7, 19)
            paid = sum(exponents[j] for j in promotions)
            wanted = sum(exponents[j] for j in assignment)
            assert paid + missing * exponents[3] >= wanted
            totals["分层叶位"] += 1
            totals["同时使用不同正层"] += len(set(assignment) - {0}) > 1


def weighted_second_moment(totals):
    """逐次枚举选择结果，独立地按证明对计算二阶矩。"""
    levels = (1, 2, 3, 1, 3, 2, 1, 2, 3, 1, 3)
    ps = [F(1, (1, 2, 3, 7)[j]) for j in levels]
    for proofs in (
        ((0, 1, 5), (0, 4, 5), (1, 3), (3, 8, 10), (4, 7, 8)),
        ((2, 3), (2, 7), (0, 2, 10), (1, 3, 5), (4, 6, 7, 9)),
    ):
        sizes = [prod(ps[j] for j in proof) for proof in proofs]
        masks = [sum(1 << j for j in proof) for proof in proofs]
        first = second = F(0)
        for mask in range(1 << len(ps)):
            mass = prod(p if (mask >> i) & 1 else 1 - p for i, p in enumerate(ps))
            value = sum((1 / sizes[i] for i, b in enumerate(masks) if b & mask == b), F(0))
            value /= len(proofs)
            first += mass * value
            second += mass * value**2
            totals["抽样结果"] += 1
        by_pairs = sum(
            prod(1 / ps[j] for j in set(x) & set(y)) for x in proofs for y in proofs
        ) / len(proofs) ** 2
        assert first == 1 and second == by_pairs
        totals["加权证明对"] += len(proofs) ** 2


def check_parameters(totals):
    """在临界点附近用有理数检查阶段和深度选择的余量。"""
    for a in (F(29, 70), F(5, 12), F(21, 50), F(9, 20), F(49, 100)):
        margin = 2 * a + a * a - 1
        assert margin > 0
        xi = margin / 200
        p = 1 + a
        c = 1 - a + 12 * xi
        assert 1 - c < a - 10 * xi
        while c:
            b = max(0, c - 20 * xi)
            assert p * c - 2 * a < -10 * xi
            assert 1 - b + p * c - 2 * a < a - 10 * xi
            # 即使 m 大至 r 的七次方，也可用同一个固定深度。
            leaves = 4
            while xi * leaves / 2 < 8:
                leaves *= 2
            assert 7 - (p * c - 2 * a + xi) < xi * leaves / 2
            c = b
            totals["相邻层指数"] += 1


def interpolate(totals):
    """把高度误差统一乘 W，避免极端宽度差下的浮点抵消。"""
    for scale in (8, 19, 70, 301, 1500):
        w = 1 << scale
        for d in (2, w // 8, w // 4):
            patches = ((0, d // 2), (2 * d, 3 * d), (w, 3 * w // 2))
            units = (d, d, w)
            xs = sum(patches, ()) + (-w, 2 * w)
            for signs in product((-1, 1), repeat=3):
                # 斜率相对于公共斜率的误差不超过 1/W。
                def height(x):
                    return signs[0] * abs(x - d) + signs[1] * abs(x - w) + signs[2] * x

                for i, j in combinations(range(3), 2):
                    for x, z, u, v, c in product(patches[i], patches[j], (-1, 1), (-1, 1), (1, 509)):
                        den = 3 * (z - x)
                        err = height(z) + 3 * v * c * units[j] - height(x) - 3 * u * c * units[i]
                        assert abs(err) <= (1 + 8 * c) * den
                        for pos, y in enumerate(xs):
                            pred = (height(x) + 3 * u * c * units[i]) * (z - x) + err * (y - x)
                            unit = units[pos // 2] if pos < 6 else w
                            assert abs(pred - height(y) * (z - x)) <= den * 100 * (1 + c) * unit
                            totals["跨位置外推"] += 1


def triangle_pairs(totals):
    """两端横距各在一档时，未落入对方三角形的点对给出斜率界。"""
    for exp in (4, 7, 41, 411):
        edge = 1 << exp
        for u, v in combinations(range(10), 2):
            for a, b in product(range(1, 35), repeat=2):
                x, y = 16 + u, 16 + v
                right = 26 + edge
                assert y < 2 * x and right - x < 2 * (right - y)
                if a * y <= b * x or b * (right - x) <= a * (right - y):
                    continue
                assert abs(a - b) * 9 <= max(a, b) * (y - x)
                totals["双端横距与斜率"] += 1


def main():
    totals = Counter()
    level_count(totals)
    weighted_second_moment(totals)
    check_parameters(totals)
    interpolate(totals)
    triangle_pairs(totals)
    for name, n in totals.items():
        print(f"{name}通过 {n:,} 项")
    print("笔记 299–301 的有限整数与有理数复算全部通过。")


if __name__ == "__main__":
    main()
