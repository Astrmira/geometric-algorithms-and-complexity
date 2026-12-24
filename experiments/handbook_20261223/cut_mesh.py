"""复算笔记 1387–1395 的切口、参考峰值及二次对数选档。"""

from bisect import bisect_left
from fractions import Fraction
from itertools import combinations, product
from functools import lru_cache


def verify_readings():
    """逐个检查投影漏行、额外投影端部及奇数行的单项位置。"""
    records = special = 0
    for d in range(5, 15):
        budget = (d + 2) // 2
        q = budget + 2
        h = d - budget - 1
        for rank in range(2, d + 2):
            edge = (0, rank - 1)
            rows = range(rank)
            for work in combinations(rows, min(rank, q + 1)):
                if rank <= q:
                    losses = [()] if rank < q else [(j,) for j in work]
                else:
                    losses = [(j,) for j in work]
                    losses += [(i, j) for i, j in combinations(work, 2)
                               if (i == work[0] or j == work[-1])
                               and work.index(j) - work.index(i) > 1]
                for lost in losses:
                    unread = set(rows).difference(work).union(lost)
                    for exc in (None, *edge):
                        single = None
                        if rank % 2:
                            protect = set(edge)
                            if exc is not None:
                                protect &= {exc}
                            if len(lost) == 2:
                                protect &= unread
                            if protect:
                                single = rank - 1 - min(protect)
                            else:
                                single = next(i for i in range(2, rank - 1, 2)
                                              if i not in unread)
                                special += 1
                        blocks = []
                        i = 0
                        while i < rank:
                            r = i + (1 if i == single else 2)
                            assert r <= rank
                            blocks.append(tuple(range(i, r)))
                            i = r
                        assert len(blocks) <= budget
                        cuts = [{a[-1], b[0]} for a, b in zip(blocks, blocks[1:])]
                        assert all(exc not in cut for cut in cuts)
                        undecided = [cut for cut in cuts if cut & unread]
                        assert len(undecided) <= h
                        if d in (5, 6):
                            assert all(cut - unread for cut in undecided)
                        if d == 5 and rank == 6:
                            assert len(blocks) == 3 and len(cuts) == 2
                        records += 1
    assert special > 0
    return records, special


def verify_log_mesh():
    """在有理数上逐项检查允许随标记变化的命中区间。"""
    sequences = positions = 0
    for steps, scale in ((1, 9), (2, 4), (3, 2), (4, 2)):
        limit = scale ** steps
        mesh = [Fraction(1)]
        while mesh[-1] < limit:
            mesh.append(mesh[-1] * Fraction(scale + 1, scale))
        # 同一对相邻增长量重复出现时复用逐项的有理数比较。
        @lru_cache(maxsize=None)
        def count_marks(left, right):
            for x in range(1, left + 1):
                y = mesh[bisect_left(mesh, x)]
                assert x <= y <= x + right
                assert -x - right <= -y <= -x
            return left

        for w in product(range(1, limit + 1), repeat=steps + 1):
            i = next(j for j in range(steps) if w[j + 1] * scale >= w[j])
            positions += count_marks(w[i], w[i + 1])
            sequences += 1
    return sequences, positions


def verify_peaks():
    """以二进制指数记录有序正列，比较每一归一化坐标。"""
    layouts = entries = 0
    for rank in range(2, 12):
        singletons = range(0, rank, 2) if rank % 2 else (None,)
        for single in singletons:
            for order in (0, 1):
                marks = []
                refs = []
                borders = []
                owner = []
                i = 0
                while i < rank:
                    base = len(marks) * 8
                    borders.append(base + 6)
                    if i == single:
                        owner.append(len(marks))
                        refs.append(base + 2 + order)
                        marks.append(base + 3 - order)
                        i += 1
                    else:
                        owner.extend([len(marks)] * 2)
                        refs.extend([base + 1, base + 4])
                        marks.append(base + 2)
                        i += 2
                for rule in range(3):
                    @lru_cache(maxsize=None)
                    def value(row, x):
                        # 各列另作人为缩放，避免对首行大小的依赖。
                        return (51 - row) * 29 + (11 - x) ** 2 + sum(
                            20 * x + (r + 1) * x ** rule for r in range(row))

                    for errors in product((-3, 0, 3), repeat=len(marks) - 1):
                        coeff = [0]
                        for l, err in enumerate(errors):
                            right = owner.index(l + 1)
                            left = right - 1
                            z = borders[l]
                            coeff.append(coeff[-1] + value(left, marks[l])
                                         - value(right, marks[l + 1])
                                         + value(right, z) - value(left, z) + err)
                        normal = [value(j, marks[l]) + coeff[l] for j, l in enumerate(owner)]
                        for j, l in enumerate(owner):
                            for m, x in enumerate(marks):
                                gap = value(j, x) + coeff[m] - normal[j]
                                assert gap == 0 if l == m else gap <= -17
                                entries += 1
                            for i, x in enumerate(refs):
                                diag = value(i, x) - normal[i]
                                gap = value(j, x) - normal[j] - diag
                                assert gap <= -17 * abs(i - j)
                                entries += 1
                        layouts += 1
    return layouts, entries


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    cases, inner = verify_readings()
    chains, marks = verify_log_mesh()
    blocks, values = verify_peaks()
    print(f"切口计数通过，{cases} 种组合，含 {inner} 种内部单项。")
    print(f"等比网格通过，{chains} 串增长量，{marks} 处区间。")
    print(f"列峰值通过，{blocks} 种布局，{values} 次整数比较。")


if __name__ == "__main__":
    main()
