"""独立复核 Nivasch 九列表的等距反证与单间隙拉伸后的三次证书。"""

from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from src.fat_ellipses_unconditional_op2b import _build_nivasch_z_blocks


LETTERS = (14, 23, 34, 40, 71, 81, 83, 89, 104)
POLICY = (
    (33, 3, 2), (45, 4, 3), (57, 0, 3), (69, 5, 0),
    (69, 5, 0), (77, 6, 0), (93, 1, 0), (97, 8, 5),
    (63, 2, 0), (63, 3, 0), (63, 3, 0), (72, 2, 5),
    (72, 2, 5), (79, 7, 6), (100, 5, 8), (100, 5, 8),
    (58, 0, 4), (58, 0, 4), (58, 0, 4), (95, 5, 3),
    (95, 6, 3), (95, 6, 3), (94, 1, 3), (94, 1, 0),
    (61, 4, 0), (73, 2, 0), (85, 7, 0), (97, 3, 5),
    (101, 5, 6), (105, 8, 6), (109, 6, 0), (185, 0, 1),
)
POTENTIAL = (
    204, 211, 223, 249, 249, 264, 288, 295, 171, 166, 166, 180, 180, 187, 195, 195,
    108, 108, 108, 97, 95, 95, 103, 194, 50, 35, 23, 0, 0, 0, 0, 9,
)
GAPS = (
    (-2943, -3238, -2842, -930, -930, -629, -101, 0),
    (-4031, -4722, -4722, -3734, -3734, -3697, -3697, -3697, -3697),
    (-6637, -6637, -6800, -7398, -7460, -7361, -7328, -7328),
    (-9179, -9575, -10134, -11128, -11322, -11355, -11454, -13962),
)
LIMIT_GAPS = (
    (-5728, -38), (-5440, -196), (-4672, -196), (-2688, 122),
    (-2688, 122), (-1728, 122), (-224, -34), (0, 0),
    (-7840, -37), (-8320, -195), (-8320, -195), (-7264, -37),
    (-7264, -37), (-6816, -37), (-6336, -193), (-6336, -193),
    (-12032, -196), (-12032, -196), (-12032, -196), (-13504, -198),
    (-13056, -198), (-13056, -198), (-12512, -354), (-12512, -354),
    (-16032, -293), (-16864, -357), (-17632, -357), (-19936, -423),
    (-19840, -519), (-20096, -519), (-19808, -675), (-24672, -675),
)


def has_positive_cycle(edges, times):
    values = [0] * len(POLICY)
    for _ in POLICY:
        updated = values.copy()
        for q, p, jump, row in edges:
            updated[q] = max(updated[q], values[p] + jump * times[row])
        if updated == values:
            return False
        values = updated
    return True


def first_last_orders(blocks):
    word = [e for row in blocks for e in row]
    first, last = {}, {}
    for position, e in enumerate(word):
        first.setdefault(e, position)
        last[e] = position
    return [sorted(first, key=positions.get) for positions in (first, first, last, last)]


def verify_policy(blocks, ranks, policy, potential):
    width = len(ranks[0]) - 1
    edges = []
    for q, (row, e, f) in enumerate(policy):
        assert e in blocks[row] and f not in blocks[row]
        degree, slot = divmod(q, width)
        left, right = ranks[degree][e], ranks[degree][f]
        assert min(left, right) <= slot < max(left, right)
        assert (left < right) != (degree % 2 == 0)
        for j, rank in enumerate(ranks):
            left, right = rank[e], rank[f]
            if (left < right) == (j % 2 == 0):
                for gap in range(min(left, right), max(left, right)):
                    p = j * width + gap
                    assert potential[q] >= potential[p] + (j - degree) * row
                    edges.append((q, p, j - degree, row))
    return edges


def verify():
    full, _, _ = _build_nivasch_z_blocks(2, 6)
    index = {letter: i for i, letter in enumerate(LETTERS)}
    blocks = [[index[e] for e in row if e in index] for row in full]
    orders = first_last_orders(blocks)
    ranks = [{e: i for i, e in enumerate(order)} for order in orders]
    width = len(LETTERS) - 1
    edges = verify_policy(blocks, ranks, POLICY, POTENTIAL)
    assert len(edges) == 191 and len(set(row for row, _, _ in POLICY)) == 21

    # 整数最长路检测每种阶跃时间的正环，不使用优化器。
    bad_cuts = []
    used_times = sorted({row for row, _, _ in POLICY})
    for cut in used_times[1:]:
        if has_positive_cycle(edges, [int(i >= cut) for i in range(len(blocks))]):
            bad_cuts.append(cut)
    assert bad_cuts == [61, 63, 97, 100]

    stretches = [range(used_times[used_times.index(cut) - 1] + 1, cut + 1) for cut in bad_cuts]
    for mask in range(1 << len(stretches)):
        chosen = {k for j, stretch in enumerate(stretches) if mask & (1 << j) for k in stretch}
        # 最小间距取二，危险组的两个端点取二或三，其余组取二。
        schedule = [2 * i + sum(k <= i for k in chosen) for i in range(len(blocks))]
        assert not has_positive_cycle(edges, schedule)

    selected_gaps = {k for stretch in stretches for k in stretch}
    assert selected_gaps == {*range(59, 64), *range(96, 101)}
    limit_checks = 0
    for i, row in enumerate(blocks):
        u = sum(k <= i for k in selected_gaps)
        for e in row:
            for f in set(range(len(LETTERS))) - set(row):
                signed = [[], []]
                for j, rank in enumerate(ranks):
                    lo, hi = sorted((rank[e], rank[f]))
                    sign = (rank[e] < rank[f]) == (j % 2 == 0)
                    for h in range(j * width + lo, j * width + hi):
                        a, b = LIMIT_GAPS[h]
                        signed[sign].append((a + 32 * j * (2 * i + u), b + 32 * j * u))
                assert signed[1] and (not signed[0] or max(signed[1]) > max(signed[0]))
                limit_checks += 1

    schedule = [33 * (i + 16 * (i >= 61)) for i in range(len(blocks))]
    tested, minimum = verify_polynomials(blocks, orders, GAPS, schedule)
    print(f"等距反证通过：{len(POLICY)} 个状态、{len(edges)} 条回复。可破此策略的单阶跃为 {bad_cuts}。")
    print(f"单间隙拉伸通过：{len(blocks)} 行、{len(LETTERS)} 列、{tested} 对正负比较；最小幂差为 {minimum}，整数三次全表通过。")
    assert limit_checks == tested
    print(f"间距比临界值 3/2 通过：16 个负向端点策略得证，参数趋近时的 {limit_checks} 项双整数比较均严格。")


def verify_polynomials(blocks, orders, gaps, schedule):
    count = len(orders[0])
    ranks = [{e: i for i, e in enumerate(order)} for order in orders]
    base = 4 * count + 1
    offset = min(map(min, gaps))
    coefficients = [[0] * 4 for _ in range(count)]
    for j, order in enumerate(orders):
        for a, b, height in zip(order, order[1:], gaps[j]):
            coefficients[b][j] = coefficients[a][j] - (-1) ** j * base ** (height - offset)
    tested = 0
    minimum = None
    for row, power in zip(blocks, schedule, strict=True):
        yes, no = set(row), set(range(count)) - set(row)
        for e in yes:
            for f in no:
                signed = [[], []]
                for j, rank in enumerate(ranks):
                    lo, hi = sorted((rank[e], rank[f]))
                    sign = (rank[e] < rank[f]) == (j % 2 == 0)
                    signed[sign].append(max(gaps[j][lo:hi]) + j * power)
                if signed[0]:
                    gap = max(signed[1]) - max(signed[0])
                    assert gap > 0
                    minimum = gap if minimum is None else min(minimum, gap)
                tested += 1
        x = base ** power
        values = [((d * x + c) * x + b) * x + a for a, b, c, d in coefficients]
        if not yes:
            twice_height = 2 * max(values) + 1
        elif not no:
            twice_height = 2 * min(values) - 1
        else:
            twice_height = min(values[e] for e in yes) + max(values[f] for f in no)
        assert {e for e, v in enumerate(values) if 2 * v > twice_height} == yes
        assert all(2 * v != twice_height for v in values)
    return tested, minimum


def verify_ordinary_chunks():
    selected = (3, 6, 10, 19, 49, 51, 58)
    index = {e: j for j, e in enumerate(selected)}
    full, special, _ = _build_nivasch_z_blocks(2, 5)
    original = [[index[e] for e in row if e in index] for row in full]
    canonical = first_last_orders(original)
    ranks = [{e: i for i, e in enumerate(order)} for order in canonical]
    # 必须先按全部原字母定长切分，再删除未选字母，否则小块会跨过旧切口。
    blocks = [[index[e] for e in row[a:a + 5] if e in index]
              for row, flag in zip(full, special) if not flag for a in range(0, len(row), 5)]
    policy = (
        (18, 1, 3), (18, 1, 0), (31, 2, 0), (55, 4, 0), (58, 6, 0), (61, 5, 0),
        (22, 3, 0), (22, 3, 1), (49, 0, 2), (60, 0, 6), (60, 0, 6), (62, 6, 5),
        (31, 2, 3), (48, 1, 0), (62, 6, 1), (55, 4, 0), (74, 5, 4), (74, 5, 2),
        (33, 3, 0), (60, 0, 1), (69, 1, 2), (69, 1, 2), (79, 4, 2), (82, 2, 5),
    )
    potential = (132, 132, 154, 184, 189, 198, 114, 114, 123, 129, 129, 136,
                 92, 66, 67, 74, 74, 74, 61, 15, 5, 5, 0, 0)
    edges = verify_policy(blocks, ranks, policy, potential)
    assert len(edges) == 108 and len({i for i, _, _ in policy}) == 15
    low = (0, 3, 1, 2, 6, 4, 5)
    high = (3, 0, 6, 1, 2, 4, 5)
    gaps = ((-1031, -1258, -706, 0, -154, 0), (-1480, -1707, -1480, -1253, -1528, -1451),
            (-2256, -2704, -2977, -2977, -3229, -3302), (-3082, -4205, -4703, -4703, -5280, -5280))
    tested, minimum = verify_polynomials(blocks, (low, low, high, high), gaps, range(0, 25 * len(blocks), 25))
    print(f"纯普通切块通过：完整词首末序的反证有 {len(edges)} 条回复；换序后 {len(blocks)} 行、"
          f"{tested} 对比较和整数三次全部通过，最小幂差为 {minimum}。")


if __name__ == '__main__':
    verify()
    verify_ordinary_chunks()
