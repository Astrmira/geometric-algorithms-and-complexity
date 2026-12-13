"""用实际坐标和整数距离核对 36z 的偶数宽度截取、短间距及近单位球。"""

from fractions import Fraction
from random import Random


def dyadic(exponent):
    return Fraction(2) ** exponent


def scaled(values, factor):
    """共同分母是二的幂。每项都须恰好化为整数。"""
    result = []
    for value in values:
        multiplier, remainder = divmod(factor, value.denominator)
        assert remainder == 0
        result.append(multiplier * value.numerator)
    return result


def geometry(depth, shift):
    """构造完整母表。shift 对应笔记的 L，labels 只含双偶块。"""
    n = 1 << depth
    heights, spans, gaps = [6], [0], [4]
    for j in range(depth):
        heights.append(heights[j] + spans[j] + 5)
        spans.append(2 * spans[j] + gaps[j])
        gaps.append(heights[j] + 2)

    a, z = [Fraction(1)], [0]
    for boundary in range(1, n):
        valuation = (boundary & -boundary).bit_length() - 1
        a.append(a[-1] + dyadic(2 - heights[depth - valuation]))
        z.append(z[-1] + gaps[valuation])
    assert z[-1] == spans[-1] and 4 * a[-1] < 5
    b = [1 << (shift + exponent) for exponent in z]
    lam = dyadic(-4 * (shift + z[-1]) - heights[-1] - spans[-1] - 2)

    labels = {}
    for i in range(depth + 1):
        j = depth - i
        for col in range(0, 1 << j, 2):
            u = col << i
            for row in range(0, 1 << i, 2):
                w = row << j
                last = w + (1 << j) - 1
                assert z[last] - z[w] == spans[j]
                eta = dyadic(-heights[j] - spans[j])
                x, y = a[u] - eta / 4, dyadic(shift + z[w] - heights[j])
                assert 3 < 4 * x < 5 and y > 0
                labels[i, col, row] = (x, y)
    assert len(labels) == len(set(labels.values())) == (depth + 3) * n // 4
    return a, b, lam, labels


def geometric_traces(depth, shift):
    """从四种几何谓词分别计算。球直接用三维平方距离，不代入椭圆展开式。"""
    a, b, lam, labels = geometry(depth, shift)
    n = len(a)
    bits = {key: 1 << index for index, key in enumerate(labels)}
    traces = [[0] * n for _ in range(n)]
    axes = [v * v for v in b]
    center_x = [2 * lam * x for x in a]
    center_y = [2 * lam / v for v in axes]
    center_z = [1 - Fraction(1, v * v) for v in axes]
    ball_points = [(2 * lam * x, 2 * lam * y**2, 2 * lam**2 * y**4)
                   for x, y in labels.values()]
    assert len(set(ball_points)) == len(labels)
    assert all(2 * pz == py**2 for _, py, pz in ball_points)
    plane_scale = max(max(v.denominator for v in a),
                      max(v.denominator for x, y in labels.values() for v in (x, y*y)))
    ball_scale = max(max(v.denominator for pt in ball_points for v in pt),
                     max(v.denominator for v in center_x + center_y + center_z))
    aa = scaled(a, plane_scale)
    bb = scaled(b, plane_scale)
    cx = scaled(center_x, ball_scale)
    cy = scaled(center_y, ball_scale)
    cz = scaled(center_z, ball_scale)
    radii2 = [y*y + z*z for y, z in zip(cy, cz)]
    largest_x2 = max(cx)**2
    min_radius2 = (1 - dyadic(-4 * shift))**2 * ball_scale**2
    for y, z, r2 in zip(cy, cz, radii2):
        assert min_radius2 < r2 < ball_scale**2
        assert largest_x2 + y*y + (ball_scale - z)**2 < r2

    for (key, (x, y)), point in zip(labels.items(), ball_points):
        i, col, row = key
        xx, yy, yy2 = scaled((x, y, y*y), plane_scale)
        px, py, pz = scaled(point, ball_scale)
        # 分开算横向和纵向的平方项，循环内只比较整数。
        ball_vertical = [(py - u)**2 + (pz - v)**2 - r2
                         for u, v, r2 in zip(cy, cz, radii2)]
        ellipse_vertical = [(yy2 - v * plane_scale)**2 - (v * plane_scale)**2
                            for v in axes]
        for s in range(n):
            dx = xx - aa[s]
            ball_horizontal = (px - cx[s])**2
            for t in range(n):
                expected = (s >> i) == col and (t >> (depth - i)) == row
                slant = dx * bb[t] + yy * aa[s]
                triangle = dx < 0 and slant > 0
                assert (triangle and yy < bb[t]) == expected
                assert (triangle and 4 * yy <= bb[t]) == expected
                ellipse = (dx * axes[t])**2 + ellipse_vertical[t]
                ball = ball_horizontal + ball_vertical[t]
                assert ellipse != 0 and ball != 0
                assert (ellipse < 0) == (ball < 0) == expected, (key, s, t)
                if ball < 0:
                    traces[s][t] |= bits[key]
    return bits, traces


def verify_paths(depth, width, bits, traces, rng):
    """保留完整落在前 width 列的标签。路径仍走到母表最后一层。"""
    keep = sum(bit for (i, a, _), bit in bits.items() if ((a + 1) << i) <= width)
    m = keep.bit_count()
    assert m == sum((d + 3) * (1 << d) // 4
                    for d in range(1, depth + 1) if width & (1 << d))
    assert (1 << (4*m - width)) >= width**width  # 4M/Q >= 1 + log2 Q
    retained = [bit for bit in bits.values() if bit & keep]
    if depth <= 3:
        choices = (sum(bit for j, bit in enumerate(retained) if mask >> j & 1)
                   for mask in range(1 << m))
    else:
        choices = [0, keep, *retained, *(keep ^ bit for bit in retained)]
        choices.extend(rng.getrandbits(len(bits)) & keep for _ in range(m))

    count = 0
    for selected in choices:
        seen = best = 0
        for start in range(0, width, 2):
            s = start + int(bool(selected & bits[0, start, 0]))
            t = 0
            for i in range(1, depth + 1):
                col = s >> i
                t *= 2
                flip = int(bool(selected & bits[i, col & ~1, t]))
                t += (col & 1) ^ flip
            hit = traces[s][t] & keep
            assert not hit & (selected | seen)
            seen |= hit
            best = max(best, hit.bit_count())
        assert seen == (keep ^ selected)
        assert width * best >= 2 * (m - selected.bit_count())
        count += 1
    return count


def main():
    if not __debug__:
        raise RuntimeError("核验依赖 assert，请启用 Python 断言。")
    rng = Random(36)
    pairs = choices = widths = 0
    for depth in range(1, 7):
        bits, traces = geometric_traces(depth, shift=depth)
        n = len(traces)
        pairs += len(bits) * n * n
        for width in range(2, n + 1, 2):
            if width > n // 2:
                choices += verify_paths(depth, width, bits, traces, rng)
                widths += 1
        print(f"D={depth}，已核对 {len(bits)} 个标签与 {n*n} 个格的完整关联。")
    print(f"通过 {pairs:,} 组几何判定，{widths} 个偶数宽度，{choices:,} 组候选网。")


if __name__ == "__main__":
    main()
