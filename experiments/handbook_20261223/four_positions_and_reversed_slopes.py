"""核对四个普通位置的行列式、反向斜率、补齐代价与权重范围。"""

from fractions import Fraction as Q
from itertools import combinations, product


def determinants():
    """独立给定四个指数，精确展开线性部与二次部。"""
    count = 0
    for a, b, c, z in product(range(-2, 3), repeat=4):
        for r, L, J, K, D in ((1, 17, 23, 139, 29), (37, 61, 101, 1009, 73)):
            A, C, T = Q(4) ** c * L, Q(4) ** c / J, Q(4) ** (2 * c - a)
            B, Z = Q(4) ** b / K, Q(4) ** z / D
            S = Q(4) ** a * (L**2 - Q(1, J**2))
            W = r * S + A + B + C
            x, y = (A - B - C) * Z, (r * (A - B - C) + T) * Z
            assert S * y - W * x == (2 * B * C + B**2) * Z
            assert W / S - r == T / (A - C) + T * B / (A**2 - C**2)
            F = b + c + z - a
            assert (y - W / S * x) * (L**2 - Q(1, J**2)) * J * K * D == (
                Q(4) ** F * (2 + Q(4) ** (b - c) * J / K)
            )
            count += 1
    return count


def levels():
    """消去公共幂，用整数比较斜率误差、单位高度和跨层外推。"""
    H = 2**16
    entries = triples = 0
    for h in range(3, 8):
        codes = set()
        for i, j, k in product(range(h), repeat=3):
            J, K = H ** (16 * h * (i + 1)), H ** (16 * h**2 * (j + 2))
            tail = H**i + H ** (h + j) + H ** (2 * h + k)
            seq = []
            for level in range(h):
                leading = H ** (4 * h + level)
                L = leading + tail
                assert L not in codes and L <= 2 * H ** (5 * h - 1)
                codes.add(L)
                seq.append(L)
                den = L**2 * J**2 - 1
                # 取正号列和负号列的细幂比至多四，误差和高度均用端点控制。
                assert 4 * ((1 + L * J) * K + 4 * L * J**2) * H ** (16 * h) < L * den * K
                assert 4 * leading**2 * J**2 > den
                assert (2 * K + 4 * J) * leading**2 * J**2 < 4 * den * K
                entries += 1
            for lo, mid, hi in combinations(range(h), 3):
                a, b, c = seq[lo], seq[mid], seq[hi]
                # 给斜率扰动预留一倍余量。
                assert (c - a) * b < 2 * H ** (mid - lo) * (c - b) * a
                assert 4 * H ** (mid - lo) * 8 < H ** (2 * (mid - lo))
                triples += 1
        assert len(codes) == h**4
    return entries, triples


def balance():
    """验证给定四种差额时的补齐量，以及正方形上四角取值。"""
    cases = 0
    for i, j in product(range(-12, 13), repeat=2):
        A, B = Q(i, 5), Q(j, 7)
        shifts = [max(0, -t) for t in (A, B)]
        costs = [max(0, t) for t in (A, B)]
        assert A + shifts[0] - costs[0] == B + shifts[1] - costs[1] == 0
        for beta in (Q(3, 2), Q(13, 8), Q(7, 4), Q(97, 50), Q(2)):
            vals = []
            for x, y in product((beta, Q(2)), repeat=2):
                u, w = y - 2 * x / 3, x / 3
                assert 0 <= u <= 1 and 0 <= w <= 1
                vals.append(u * A + w * (3 * B + 2 * A))
            assert max(vals) == 2 * sum(costs) - beta * sum(shifts)
            cases += 1
    return cases


def box():
    """验证特殊列的下移仍在盒内，且两种符号的输出各自单射。"""
    n = 0
    for m in range(1, 7):
        pa, pb = set(), set()
        for w in product(range(4), repeat=m):
            for r in range(m):
                if w[r] < 2:
                    continue
                d = tuple(2 * int(i == r) for i in range(m))
                assert all(0 <= t - u < 4 for t, u in zip(w, d))
                pa.add(tuple(3 * u - t for t, u in zip(w, d)))
                pb.add(tuple(u + t for t, u in zip(w, d)))
                n += 1
        assert len(pa) == len(pb) == m * 4**m // 2
    return n


def sets():
    """对每个小集合分别用四重交与同向直线计数。"""
    cases = pairs = 0
    for mask in range(1, 1 << 8):
        D = [i for i in range(8) if (mask >> i) & 1]
        diff = {x: {x - y for y in D} for x in D}
        best, lines = {}, {}
        for a, b, c, z in product(D, repeat=4):
            f = b + c + z - a
            n = len(diff[a] & diff[b] & diff[c] & diff[z])
            best[f] = max(n, best.get(f, 0))
            lines.setdefault((b - a, c - a, z - a), []).append(f)
        alt = {}
        for row in lines.values():
            assert len(set(row)) == len(row)
            for f in row:
                alt[f] = max(len(row), alt.get(f, 0))
        assert best == alt
        assert sum(n**2 for n in best.values()) <= len(D)**4
        cases += 1
        pairs += len(best)
    return cases, pairs


if __name__ == "__main__":
    print("四个普通位置的精确行列式及斜率核验数", determinants())
    points, triples = levels()
    print("反向斜率的粗指标数、三层外推数", points, triples)
    print("补齐代价及正方形四角核验数", balance())
    print("两种符号同时区分的盒内记录数", box())
    print("有限集合和逐点最大值的核对数", *sets())
