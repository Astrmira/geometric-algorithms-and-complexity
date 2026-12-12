"""用整数逐格复核笔记 38dj 的几何横标三次下图证书。"""

from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from src.fat_ellipses_unconditional_op2b import _build_nivasch_z_blocks


# 证书给出行横标的幂间距，以及四个系数在指定总序中相邻差的幂。
CERTIFICATES = {
    (2, 3): (30, (
        (0, -30, -76, -86, -74, -32, 515, 634, 326, 1018, 2534),
        (-181, -179, -177, -299, -299, -365, 149, 151, -245, 391, 821),
        (-300, -360, -1146, -1170, -654, -616, -618, -428, -304, -906, 584),
        (-453, -633, -1063, -1063, -1251, -1249, -1251, -1061, -1057, -1057, 371),
    )),
    (3, 2): (10, (
        (0, -4186, -3909, -3659, -3607, -718, 283),
        (-89, -4217, -4040, -3858, -3867, -1029, -88),
        (-1389, -4308, -4308, -4308, -4097, -1390, -529),
        (-4456, -4455, -4455, -4455, -4456, -1819, -1819),
    )),
    (4, 2): (20, (
        (0, -1262, -926, -927, -1970, -5442, -1814, -1813, -998, -927, -927, -927, 1, 1106, 5876),
        (-222, -1353, -1364, -1363, -2988, -7433, -2987, -3731, -2320, -2445, -2626, -2589, -1961, -1016, 3578),
        (-1124, -1895, -1631, -1961, -3172, -3358, -3218, -4548, -4407, -4265, -4265, -4276, -4242, -3294, -1629),
        (-1503, -2103, -2189, -2679, -4034, -4396, -4408, -5906, -5905, -5904, -6080, -6237, -6243, -5612, -1710),
    )),
}


def verify(d, m, step, gaps):
    blocks, _, count = _build_nivasch_z_blocks(d, m)
    word = [letter for block in blocks for letter in block]
    first = {}
    last = {}
    for position, letter in enumerate(word):
        first.setdefault(letter, position)
        last[letter] = position

    base = 4 * count + 1
    lowest = min(map(min, gaps))
    coefficients = [[0] * 4 for _ in range(count)]
    orders = []
    for degree, gap in enumerate(gaps):
        assert len(gap) == count - 1
        order = sorted(range(count), key=(first if degree < 2 else last).__getitem__)
        orders.append({letter: i for i, letter in enumerate(order)})
        for earlier, later, exponent in zip(order, order[1:], gap):
            coefficients[later][degree] = (
                coefficients[earlier][degree] - (-1) ** degree * base ** (exponent - lowest)
            )

    # 第一重检查只比较正负单项的最大幂。第二重直接代入实际整数三次式。
    checked = 0
    minimum_gap = None
    number_of_true_entries = 0
    for i, block in enumerate(blocks):
        yes = set(block)
        no = set(range(count)) - yes
        at = step * i
        for e in yes:
            for f in no:
                positive, negative = [], []
                for degree, rank in enumerate(orders):
                    left, right = sorted((rank[e], rank[f]))
                    power = max(gaps[degree][left:right]) + degree * at
                    terms = positive if (rank[e] < rank[f]) == (degree % 2 == 0) else negative
                    terms.append(power)
                assert positive
                if negative:
                    margin = max(positive) - max(negative)
                    assert margin > 0
                    minimum_gap = margin if minimum_gap is None else min(margin, minimum_gap)
                checked += 1

        x = base ** at
        scores = [((a3 * x + a2) * x + a1) * x + a0 for a0, a1, a2, a3 in coefficients]
        if not yes:
            twice_height = 2 * max(scores) + 1
        elif not no:
            twice_height = 2 * min(scores) - 1
        else:
            twice_height = min(scores[e] for e in yes) + max(scores[f] for f in no)
        assert {e for e, score in enumerate(scores) if 2 * score > twice_height} == yes
        assert all(2 * score != twice_height for score in scores)
        number_of_true_entries += len(yes)
    print(f"Z_{d}({m})：{len(blocks)} 行，{count} 列，{number_of_true_entries} 个真项，"
          f"{checked} 次正负比较，最小幂差 {minimum_gap}；实际整数代入全表通过。")


if __name__ == "__main__":
    for parameters, data in CERTIFICATES.items():
        verify(*parameters, *data)
