"""用整数系数和分数消元合并平移表上的熵不等式。"""
from collections import Counter
from fractions import Fraction
from itertools import product


TABLE = """\
@ -1 3 3 -1 -1
7 - CD   49 - CP   21 - CR   14 - DQ   63 - DT
7 - Rb   7 - Rk   21 - Rx   7 - WQ   7 - ZD
44 - ZQ   42 - Za   7 - al   7 - gb   21 - gc
7 R Zb   7 T WF   6 T Zm   1 T Zx   7 W Qf
14 Z CP   7 Z WQ   7 c Qr   7 g Wb   21 g ZC
7 l Zx   14 CZ WF   7 WT Pk   7 Wg Zk   7 Wh C
7 Za Cb   7 Za Cd   7 Zc Vx   1 as ZD   1 Das CB
1 WTm AZ   7 Zcq BV   1 ABWg ZC   7 ZDPx A
@ 0 2 5 -2 -2
27 - BQ   14 - CD   27 - CP   6 - DP   9 - DQ
35 - DT   6 - Qp   3 - Rb   6 - WP   9 - Wj
9 - ZD   2 - ZQ   18 - Za   9 - al   6 P Bq
3 R Qb   7 T CQ   3 V ZC   6 W CP   6 W Za
2 Z BQ   2 Z CP   27 a CB   6 b AD   7 i CZ
7 i Cf   9 l ZV   9 u AD   3 BC WF   4 BW AC
2 BW AZ   2 CW AB   7 CW Af   3 QR Cb   6 Wa CB
18 Wx B   2 Za CB   6 Za WF   6 BCD AZ   6 BCy VF
2 BZW AC
@ 0 2 5 -2 0
2 - Qp   2 - WP   7 - WQ   18 - ra   6 - rc
2 W CP   7 W Qf   2 W Za   18 a Vr   6 c Cr
2 p BQ   9 s ZV   7 CZ Dp   6 Cc Br   7 QT WF
9 Vs Aa   2 Wa CB   9 ZV Ax   2 Za WF   9 rs VF
9 AVs Za   2 BCW VF   6 CDf ZB   6 BCZD AW
@ 0 2 5 0 0
8 - AB   9 - AC   9 - AZ   9 - BR   9 - CD
49 - CP   9 - CR   16 - DP   9 - DR   7 - Pn
2 - Rx   2 - Wu   9 - ZP   5 - Zb   7 - Zu
9 - ei   9 C BR   7 T CZ   13 T ZR   7 T Zm
5 Z Cb   7 Z Wu   2 a Vr   2 b AD   9 e ZB
2 i CV   7 i CZ   9 j AD   7 l Cp   6 BC Fy
2 BW AC   2 BZ WF   2 CW AB   7 Ce Bd   2 RT WF
2 RT ZB   7 Wf B   2 Wx Zm   9 ZW Ax   7 Zi Vx
7 is BR   2 BCW AZ   7 Bgm C   7 Ris Z   2 Wxm AZ
@ 1 3 5 -1 -1
14 - AB   14 - AC   14 - AZ   7 - Bj   21 - CR
7 - Cj   14 - DR   21 C BR   14 T ZR   14 j AD
7 Ce Bd   7 Pi Ar   14 ZW Ax   7 irs AB   7 APif B
@ 1 3 5 -1 1
14 - Rp   14 T ZW   7 W Aa   7 p BR   7 p qR
21 x WR   7 RT BW   7 RT Bk   14 WT ZR   7 Wa AR
7 We ZB   7 Wx AV   6 is AC   7 pq BR   7 BCd AR
7 BZW VF   7 VWa AZ   6 Vis AZ   7 WRa AZ   14 Wex B
1 Zix AC   7 ACZp BV   7 AWex B
@ 1 3 5 1 1
7 - Qp   7 - Rq   7 - Wb   7 - gb   7 B Wj
7 C Wj   7 P qj   7 R Zq   1 T AZ   7 T ZR
5 T ZW   49 a CB   14 b AD   7 c BV   7 g Wb
14 u AD   1 AT Zk   7 AV CB   7 BC Dr   14 BC WF
7 BW AC   7 BW AZ   7 CW AB   7 Cl ZV   7 Pj Bq
7 RT ZB   5 WT BZ   14 Wx Bg   7 ZW Ck   7 ch ZV
7 lx CB   7 ATk B   7 AWx Bg   7 Aqk Bg   14 BCR WF
5 BWg Zm   7 Blq CV   7 CDf ZB   7 CZW AB   7 ZWk AQ
7 Zau Ad   7 ABWg ZC   2 BDQh A   5 BWgm A   7 CZDp AB
"""


def reduce_rows(rows):
    """求有理行最简形，保留偏移这一列。"""
    table = [list(map(Fraction, row)) for row in rows]
    rank = 0
    for i in range(7):
        pivot = next((s for s in range(rank, len(table)) if table[s][i]), None)
        if pivot is None:
            continue
        table[pivot], table[rank] = table[rank], table[pivot]
        scale = table[rank][i]
        base = table[rank] = [e / scale for e in table[rank]]
        for j, line in enumerate(table):
            if j != rank and line[i]:
                table[j] = [x - line[i] * y for x, y in zip(line, base)]
        rank += 1
    return tuple(tuple(v) for v in table[:rank])


def symbols(offset):
    """每个向量末项为偏移量的系数。"""
    base = "ABCZVW"
    codes = {c: (c, "") for c in base}
    codes["F"] = ("BCZ", "A")
    for name, minus in zip("buj", "BCZ"):
        codes[name] = ("A", minus)
    for shift, words in (("V", "DPQRaegcilT"), ("W", "dpqrxfhkmns")):
        for name, coord in zip(words[:7], ("A", "B", "C", "Z", "BC", "BZ", "CZ")):
            codes[name] = (coord, shift)
        for name, coord in zip(words[7:10], "BCZ"):
            codes[name] = ("A", coord + shift)
        codes[words[-1]] = ("BCZ", shift)
    codes["y"] = ("V", "W")
    result = {}
    for key, (plus, minus) in codes.items():
        vector = tuple(plus.count(c) - minus.count(c) for c in base)
        result[key] = vector + (sum(x * y for x, y in zip(vector, offset)),)
    return result


TARGET = (-1, 1, 1, 1, 0, 0, 7)


def term(rows):
    if not rows:
        return ()
    normalized = reduce_rows(rows)
    if normalized == reduce_rows(rows + [TARGET]):
        shifts = reduce_rows([(0, 0, 0, 0, row[4], row[5], 0) for row in rows])
        if len(shifts) == 1 and all(shifts[0][4:6]):
            return ("混合", min(shifts[0][5], 1 / shifts[0][5]))
        return ("确定", len(shifts))

    def rename(i, j):
        return [tuple(row[k] for k in (0, i, 3 - i, 3, j, 9 - j, 6)) for row in rows]

    return min(reduce_rows(rename(i, j)) for i, j in product((1, 2), (4, 5)))


def combine(source):
    result = Counter()
    totals = Counter()
    groups = 0
    for line in source.splitlines():
        fields = line.split()
        if not fields:
            continue
        if fields[0] == "@":
            a, b, c, v, w = map(int, fields[1:])
            syms = symbols([a, b, c, 0, v, w])
            assert syms["F"] == TARGET
            groups += 1
            continue
        assert len(fields) % 3 == 0
        for j in range(0, len(fields), 3):
            weight, cond, extra = fields[j:j + 3]
            weight = int(weight)
            assert weight > 0 and len(extra) in (1, 2)
            rest = [] if cond == "-" else [syms[c] for c in cond]
            totals[len(extra)] += 1
            result[term(rest)] -= weight
            for c in extra:
                result[term(rest + [syms[c]])] += weight
            if len(extra) == 2:
                result[term(rest + [syms[c] for c in extra])] -= weight
    result.pop((), None)
    return groups, totals, {k: v for k, v in result.items() if v}


def expected():
    """依次填入原位与移后两表的系数，正号的两种次序取均值。"""
    result = {("确定", 0): 34, ("确定", 1): -174, ("确定", 2): -140}
    charges = {
        "A": ({0: 26, 1: 42}, {0: 125, 2: 87}),
        "C": ({2: 44, 3: 91, 5: 122}, {2: 81, 4: 169, 7: 53}),
        "Z": ({0: 129}, {0: 53, 1: 98}),
    }
    for c, parts in charges.items():
        assert sum(sum(part.values()) for part in parts) == (560 if c == "C" else 280)
        for shifted, part in enumerate(parts):
            for j, value in part.items():
                row = tuple(int(c == x) for x in "ABCZ") + (-shifted, 0, j)
                result[(row,)] = value
    return result


def main():
    groups, totals, result = combine(TABLE)
    assert (groups, totals) == (7, Counter({1: 12, 2: 220}))
    assert result == expected()
    assert sum(result[("确定", i)] for i in range(3)) == -280
    assert sum(i * result[("确定", i)] for i in range(3)) == -454
    assert Fraction(454, 280) == Fraction(227, 140)
    assert Fraction(13, 8) - Fraction(227, 140) == Fraction(1, 280)
    print("七组偏移的 12 项条件熵和 220 项条件互信息已用分数消元合并。")
    print("各槽系数和均为 280，主码及条件平移熵系数分别为 -280 和 -454，得到 227/140 次矩。")


if __name__ == "__main__":
    main()
