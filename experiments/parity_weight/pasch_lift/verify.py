"""核验射影三元系商映射下的 Pasch 覆盖与打包等式。只用 Python 标准库。"""
from collections import Counter, defaultdict
from dataclasses import dataclass
from fractions import Fraction as Q
from itertools import combinations


def lines(k):
    """用 1 起始的向量编号，按三元组字典序列出直线。"""
    return [(a, b, a ^ b) for a, b in combinations(range(1, 2**k), 2) if b < (a ^ b)]


def mask(items):
    return sum(1 << i for i in items)


def even_sets(ls, half):
    """按两个等长半集的点边界是否相等，枚举所有给定长度的偶校验。"""
    boundaries = [mask(line) for line in ls]
    buckets = defaultdict(list)
    found = set()
    for ids in combinations(range(len(ls)), half):
        boundary = 0
        for i in ids:
            boundary ^= boundaries[i]
        for prev in buckets[boundary]:
            if set(prev).isdisjoint(ids):
                found.add(tuple(sorted(prev + ids)))
        buckets[boundary].append(ids)
    return sorted(found)


def odd(rhs, row):
    return (rhs & mask(row)).bit_count() % 2


def opt_integer(ls, rhs):
    """枚举全部点赋值，用格雷码逐次改变一个坐标。"""
    n = max(max(e) for e in ls)
    cols = [mask(i for i, e in enumerate(ls) if v in e) for v in range(1, n+1)]
    residual = best = rhs
    assignment = 0
    for j in range(1, 2**n):
        residual ^= cols[(j & -j).bit_length()-1]
        if residual.bit_count() < best.bit_count():
            best = residual
            assignment = j ^ (j >> 1)
    return best, assignment


def violations(ls, rhs, bits):
    return sum(((bits & mask(v-1 for v in e)).bit_count() ^ (rhs >> i)) & 1
               for i, e in enumerate(ls))


@dataclass
class Lift:
    image: list
    base: list
    rows: list
    parent: dict

    @classmethod
    def build(cls, k):
        small, large = lines(k), lines(k+1)
        h = 2**k
        lookup = {e: i for i, e in enumerate(small)}
        image = [None if h in e else lookup[tuple(sorted(v % h for v in e))] for e in large]
        # 直接从大空间直线的点边界枚举四行依赖，不使用八重提升公式生成清单。
        base, rows = even_sets(small, 2), even_sets(large, 2)
        parents = {}
        loads = Counter()
        for row in rows:
            p = project(image, row)
            if not p:
                continue
            assert len(p) == 4
            parents[row] = p
            for i in row:
                loads[p, i] += 1
        assert Counter(parents.values()) == Counter({p: 8 for p in base})
        assert Counter(i for i in image if i is not None) == Counter({i: 4 for i in range(len(small))})
        assert len(rows)-len(parents) == 7*len(small)
        assert all(loads[p, i] == (2 if e in p else 0)
                   for p in base for i, e in enumerate(image))
        return cls(image, base, rows, parents)

    def rhs(self, b):
        return mask(j for j, i in enumerate(self.image) if i is not None and (b >> i) & 1)

    def transport(self, b, cover, packing):
        big_rhs = self.rhs(b)
        big_cover = [Q(0) if i is None else cover[i] for i in self.image]
        big_packing = {row: packing[p]/2 for row, p in self.parent.items() if p in packing}
        value = verify_certificate(self.base, b, cover, packing)
        new = verify_certificate(self.rows, big_rhs, big_cover, big_packing)
        assert new == 4*value
        return big_rhs, big_cover, big_packing


def project(image, row):
    counts = Counter(image[i] for i in row)
    return tuple(sorted(j for j, n in counts.items() if j is not None and n % 2))


def verify_certificate(rows, b, cover, packing):
    violated = {row for row in rows if odd(b, row)}
    assert set(packing) <= violated
    assert all(0 <= x <= 1 for x in cover)
    assert all(sum(cover[i] for i in p) >= 1 for p in violated)
    load = [Q(0)] * len(cover)
    for p, w in packing.items():
        assert w >= 0
        for i in p:
            load[i] += w
    assert max(load) <= 1
    assert sum(cover) == sum(packing.values(), Q(0))
    return sum(cover)


def check_fano():
    lift = Lift.build(3)
    ls = lines(3)
    six = even_sets(lines(4), 3)
    projected = [project(lift.image, row) for row in six]
    assert set(projected) <= set(lift.base) | {()}
    for b in range(2**len(ls)):
        residual, _ = opt_integer(ls, b)
        cover = [Q((residual >> i) & 1) for i in range(len(ls))]
        violated = [p for p in lift.base if odd(b, p)]
        packing = {violated[0]: Q(1)} if violated else {}
        big_rhs, big_cover, _ = lift.transport(b, cover, packing)
        for row, p in zip(six, projected):
            assert odd(big_rhs, row) == odd(b, p)
            if odd(big_rhs, row):
                assert sum(big_cover[i] for i in row) >= 1
    print(f"Fano 平面的全部 128 组右端通过原始和对偶等值认证，同时核对了大空间的 {len(six)} 个六行偶校验。")


def check_fractional():
    # 按字典序排列违反的 Pasch。下面的整数除以 8 就是一张可独立核验的对偶证书。
    numerators = [3,0,1,0,4,0,2,0,2,1,0,0,7,0,1,5,0,0,1,1,0,3,0,1,6,0,2,0,
                  1,1,1,3,1,1,2,0,3,2,5,0,0,0,0,0,1,1,4,0,0,0,3,0,0,0,1,0]
    b = 0x7B8A4A4F4
    ls = lines(4)
    rows = even_sets(ls, 2)
    violated = [p for p in rows if odd(b, p)]
    assert len(violated) == len(numerators)
    packing = {p: Q(x, 8) for p, x in zip(violated, numerators) if x}
    cover = [Q(1, 4)] * len(ls)
    residual, assignment = opt_integer(ls, b)
    assert residual.bit_count() == violations(ls, b, assignment) == 9
    assert verify_certificate(rows, b, cover, packing) == Q(35, 4)
    print("15 点基例的 LP 为 35/4，全部 32768 个点赋值给出的整数最优为 9。")
    for k, target in [(4, 35), (5, 140)]:
        lift = Lift.build(k)
        b, cover, packing = lift.transport(b, cover, packing)
        h = 2**k
        # 原像的两份点赋值相同，核点的值为零。
        assignment |= assignment << h
        cost = violations(lines(k+1), b, assignment)
        assert cost == 9 * 4**(k-3) and sum(cover) == target
        assert sum(odd(b, row) for row in lift.rows) == 56 * 8**(k-3)
        print(f"{2*h-1} 点提升的 LP 为 {target}，显式赋值违反 {cost} 条，已核对全部 {len(lift.rows)} 个 Pasch 和对偶负载。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请使用未关闭断言的 Python 运行精确核验。")
    check_fano()
    check_fractional()
