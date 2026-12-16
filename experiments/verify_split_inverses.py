"""以原图的邻接关系独立核验第十九章的两个半批精确值与混合奇偶秩。"""
from itertools import combinations, product


def family(k):
    # 原编号中每块左部占四位，三角形的三条外边单独处理。
    def variable(i, j):
        return 1 << (4 * (i % k) + j)
    singles = []
    for i in range(k):
        a, b, c, d = [variable(i, j) for j in range(4)]
        singles.extend((a | c | d, a | b | d, a | b | c))
        extra = b | c | variable(i - 1, 3)
        if i == 1:
            triangle = extra
        else:
            singles.append(extra)
    return singles, triangle


def submasks(mask):
    x = mask
    while True:
        yield x
        if not x:
            break
        x = (x - 1) & mask


def play(k, interleaved):
    singles, tri = family(k)
    a = sum((7 if i % 2 else 1) << (4 * i) for i in range(k)) if interleaved else (1 << (2 * k)) - 1
    b = a ^ ((1 << (4 * k)) - 1)
    rows = list(submasks(a))
    cols = set()
    for e in submasks(b):
        scores = [(r.bit_count() + sum((x & (r | e)) == 0 for x in singles)
                   + ((r | e) & tri != tri)) for r in rows]
        opt = max(scores)
        cols.add(sum(1 << j for j, s in enumerate(scores) if s == opt))
    # 单行被强制的列给出下界，若该下界覆盖所有列则直接取等。
    singles = {c for c in cols if c.bit_count() == 1}
    if interleaved:
        mandatory = sum(singles)
        assert len(singles) == 3 * 2 ** (k - 2) and all(x & mandatory for x in cols)
        return len(singles)
    # 连续切分由两种互斥的首块和具体两行夹住。
    assert any(not x & y for x, y in combinations(cols, 2))
    chosen = sum(1 << rows.index(i) for i in (15, a ^ 15))
    assert all(x & chosen for x in cols)
    return 2


def mixed_check_rank():
    # 每条边可以不混合，也可贡献端点之一或端点之和。
    edges = list(combinations(range(4), 2))
    for values in product(range(4), repeat=len(edges)):
        basis = {}
        for (u, v), pick in zip(edges, values, strict=True):
            x = (pick & 1) << u | (pick >> 1) << v
            while x:
                pivot = 1 << (x.bit_length() - 1)
                if pivot not in basis:
                    basis[pivot] = x
                    break
                x ^= basis[pivot]
        assert 3 * len(basis) >= sum(bool(x) for x in values)


if __name__ == "__main__":
    mixed_check_rank()
    print("四顶点的 4096 组混合校验秩已核对。")
    print("同图连续、交错半批的精确代表数分别为", play(4, False), play(4, True))
