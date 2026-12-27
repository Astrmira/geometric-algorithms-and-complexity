"""用整数系数和分数消元合并十九个读数及两个子表上的熵不等式。"""
from collections import Counter
from itertools import product

from two_offsets_in_the_seven_step_moment import reduce_rows, symbols


SYMMETRIC = """\
@ 0 -1 -1 2 1 1
6 - Ag   10 - CA   4 - CD   36 - CR   4 - Ce
2 - Dg   6 - Dq   18 - QD   2 - Rk   35 - TD
4 - Wb   6 - gc   6 C Rk   4 C Rp   6 D Zq
4 T Pb   5 V AZ   4 V CB   1 W As   12 b AD
6 b Dr   2 c BR   2 c CR   2 c ar   6 g AC
2 g CD   10 g CV   2 AV CB   4 CP Br   2 PT Cr
6 Rb Ad   4 Rc AB   2 Tu AP   6 Tu BP   4 Wg Ax
8 Wh Pm   2 Ws Bl   6 ZD Aq   5 ZV CB   2 ai cr
6 AWg ZC   1 AZV CB   3 BWh C   6 Bgu AV   2 CZP AB
8 PTu WF   4 Vah AB   8 Vgi A   2 Weh Cl   2 Wls Be
2 aci Ar   6 ABCR ZW   6 ACZW BV   2 Welh B   2 Wgls ei
2 Wegls A   2 Wgils A
@ 0 -1 1 0 -1 -1
4 - Aa   31 - BD   12 - BQ   5 - Bg   34 - CR
8 - Rq   14 - Wb   46 - ZQ   8 - Za   2 - Zb
29 - gc   2 B CD   2 Q Cb   8 R Bq   2 T BC
2 T BR   1 T BV   4 T Bu   4 T Zm   8 T Zp
4 V Bi   14 Z BQ   4 a AB   2 b ZQ   2 c BC
14 c BV   13 c Bj   2 g Cb   24 g ZC   2 i CB
2 AB ZV   2 AV CB   2 BC AR   1 BW Ah   6 Bi Cr
4 Bi Vh   10 CW AZ   14 CZ WF   2 QT CB   8 Za B
4 Za Bm   13 cj BC   8 ex ZB   2 gb ZC   4 is Ar
2 ABC ZV   2 ACZ BV   2 ACe ZB   4 ATm ZR   4 Arm C
2 BZV AC   4 Bgm ZW   13 Ccj B   8 WQT B   6 irs B
2 ACZP B
@ 0 -1 1 0 -1 1
4 - Dp   8 - Qf   4 - Qp   4 Q dp   2 T CW
8 T Zp   4 W Ce   8 a Bh   8 g Cf   8 g Zp
2 AW Ce   4 Bg ru   7 CW AV   2 Cc Vr   8 Ps BT
4 Qb Ad   2 RT Bk   8 Tp ZC   2 WT Bn   2 Wh Ce
8 gf BZ   4 ACV Zp   2 BVh AZ   2 BWg AZ   1 BWh AV
4 Bgr Zu   7 CVW Ae   2 Ccr BV   8 PTp C   2 Rps C
2 WTn AB   2 ABWg ZC   2 AZWa CB   4 AZix C
"""


ASYMMETRIC = """\
@ -1 0 2 0 -1 -1
1 - AR   12 - BD   4 - BR   4 - CD   12 - CR
1 - Dr   8 - PD   1 - Pn   4 - QD   2 - Qn
12 - TD   2 - WP   6 - WQ   2 - WR   4 - Wb
4 - Wu   5 - ZP   12 - ZQ   4 - ei   12 - gc
1 A BR   1 D Cr   1 T BZ   2 T Wi   1 T Zm
2 W AZ   1 W BQ   1 W BR   1 W Bg   1 W CP
1 W CR   1 W ZP   5 W ZQ   1 W Za   1 Z Pm
8 b AD   4 c BV   8 c Bu   4 e ZB   12 g ZC
3 i CV   1 i Vh   2 l eq   1 l gp   4 u AD
1 AB CR   8 AB ZW   4 AC ZW   1 AW Bg   1 AW Ce
1 BW AQ   1 BW AR   1 BW AZ   1 Bg ru   1 CW AP
1 CW AR   1 WT Bm   1 WT Zk   1 Wa Af   1 Wg Zm
1 ZW AP   1 ZW AQ   3 ZW BQ   1 Za Bm   1 Za pu
1 Zi Cp   2 el cq   1 gl ip   1 gm ZC   2 iT Wl
1 is Ap   8 ku BZ   1 ABC ZW   8 ABZ CW   4 ACZ BW
1 ATm BP   1 AWa CB   1 AWe ZB   1 AWg ZC   1 Bgr Zu
1 Bgu A   1 CZD BW   1 WTk AZ   1 WTm AB   1 Waf AB
1 ZPx Bu   1 ZQm BW   4 Zab A   1 Zau A   8 Zku B
2 ecl Aq   1 gil Ap   2 ilT Wc   1 ips C   1 ABCW ZV
4 ABZQ CW   1 ABZW CV   1 ABgm C   1 ACZP BW   1 ACZW BV
1 BCZD AW   2 cilT AW
@ 0 0 2 1 0 0
4 - AR
@ 0 0 3 0 0 0
8 - AR
@ 0 1 2 0 -1 -1
8 - CP   4 - Ce   12 - Pn   28 - TD   16 - ZP
8 - Za   12 - ei   12 W AC   12 l gp   12 CW AZ
12 gl ip   12 is Ar   12 ATm ZR   12 gil Ap   12 AZam C
@ 0 1 2 0 -1 0
8 - Cr   8 - Dr   4 - WP   4 - Wb   12 - Zq
8 - hk   4 W ZP   8 h ZC   4 Ce rb   4 ZW CP
4 Cer Zb
@ 0 1 2 0 0 0
4 - WP   4 W ZP   4 ZW CP   4 Za qb   4 Zaq Cb
@ 0 2 0 1 0 0
16 - BR   4 - PD   4 - QD   4 - Rm   4 R AB
4 T BQ   4 b AD   4 i ar   4 u AD   4 AW CB
4 Bg AZ   4 ai cr   4 ABg ZW   4 aci Ar   4 ABWg ZC
@ 0 2 1 0 -1 -1
8 - BD   8 - BQ   12 - CA   12 - QD   4 - Wb
8 T Zu   4 Z BQ   4 c BV   12 u AD   4 AB CR
4 AW CB   4 Bg AZ   4 Bg Zu   4 ABC ZW   4 ABg ZC
@ 0 2 1 0 -1 0
16 - Br   12 - Cd   12 - Wu   12 B Rm   12 T Bm
12 W Bm   16 f ZB   12 m CB   4 BZ WF   12 Bm CR
12 Bm Wg   8 Tu Zp   4 Bgu Wj   12 RTm B   8 Tpu ZB
4 Bguj AW
@ 0 3 0 0 -1 -1
8 - BA   4 - BR   4 - CD   4 - Wu   4 - ZP
4 - ei   4 e ZB   4 i CV   4 AC ZW   4 ZW CB
4 CZW AB
@ 0 3 0 0 -1 0
8 - Bd   4 - Bh   12 - Cr   12 - Zq   8 - hk
8 - rP   8 A Br   4 W Ah   12 h ZC   8 k Bu
8 r DP   8 r Zb   4 s BZ   4 Wh AC   8 ZW Ck
8 ku BZ   4 qs B   8 rb AD   4 ACZ BW   8 Zku B
@ 0 3 1 -1 -1 -1
8 AW CB   4 RT Qb   8 ABW CR   4 RTb AQ   4 RTu A
8 ABCR ZW
@ 1 2 2 0 0 0
4 - AQ   4 A BQ   8 T CR   8 a CB   4 c BV
4 AB ZQ   4 BW AZ   8 BW ZC   4 Bg C   4 RT Bu
4 ABZ CW   4 BZQ AC   4 Ceb A   4 qrs B
"""


FULL = """\
@ -1 0 2 0 -1 -1
5 - BD   1 - BR   4 - Bg   1 - CD   1 - CP
5 - CR   1 - QD   3 - TD   1 - WQ   1 - Wu
1 - ZP   5 - ZQ   1 - ei   1 - gc   4 B Dg
1 C ZP   1 T BZ   1 W ZQ   1 e ZB   5 g ZC
1 i CV   1 u FD   1 Bg ru   1 CW AZ   1 ZW BQ
1 Za CB   1 Bgr Zu   1 CZW AB
@ 0 0 2 1 0 0
1 - BA   1 - PD   3 - WQ   2 - WR   1 - Wb
4 W AC   2 W CR   1 b AD   1 c BV   1 AT B
2 AW Bg   2 CW AR   2 ABg ZW   2 ABZQ CW
@ 0 0 3 0 0 0
2 - WQ   1 T AR   2 W ZQ   1 AT BR   2 ZW AQ
1 Bgu A
@ 0 1 2 0 -1 -1
2 - CD   3 - CP   12 - TD   5 - WP   10 - ZP
2 - Za   10 - ei   1 C ZP   5 T Zm   1 W AC
3 W Ah   5 W CP   1 Am C   5 CW AP   2 CZ AW
3 Wh AC   5 is Ar   5 ACW ZP   5 ATm ZR   2 AZm C
5 AZam C
@ 0 1 2 0 -1 0
3 - Cr   1 - WP   3 - Zq   3 - hk   1 W ZP
3 h ZC   2 CW AZ   1 Ce rb   1 ZW CP   2 ACZ BW
2 AWg ZC   1 Cer Zb   2 ACZV BW
@ 0 1 2 0 0 0
3 W ZQ
@ 0 2 0 1 0 0
3 - BA   1 - CA   3 - PD   1 - QD   3 - Rm
1 T AP   3 b AD   1 u AD   1 PT AB
@ 0 2 1 0 -1 -1
3 - BD   7 - BQ   2 - Bu   4 - CA   5 - CR
4 - QD   3 - Wb   5 B ZQ   3 c BV   3 i ar
4 u AD   3 AW CB   1 QT CB   3 ai cr   1 BCZ AW
3 Bgu A   3 aci Ar   3 ABCR ZW
@ 0 2 1 0 -1 0
10 - Br   8 - Cd   2 - Wu   2 - ri   2 B Wu
5 C Rk   2 T Bm   10 f ZB   1 m AC   5 m CB
2 m Cj   1 AW CB   2 BW AZ   1 BZ CW   3 Bg ru
5 Bm Wg   5 Ck BR   2 Tm ZB   3 ZW BQ   3 Za Bm
2 mj AC   2 AZW CB   1 BWh C   1 BWm A   5 Bgm ZW
3 Bgr Zu   5 RTm B
@ 0 3 0 0 -1 -1
1 - BA   1 - BR   1 - Ce   1 - PD   1 - Pu
1 - ZP   1 - Zu   1 T CZ   1 Z CP   1 b AD
1 e Bu   1 u ZP   1 PT BC   1 PT C   1 eu ZB
1 BCZ AW
@ 0 3 0 0 -1 0
1 - Bd   1 - Cr   1 - Wb   1 - Zq   1 - hk
1 h ZC   1 k BW   1 AW CB   1 CZ BW   1 rs B
1 BCr AZ
@ 0 3 0 0 0 0
1 i ar   1 ai cr   1 aci Ar   1 ABCR ZW
@ 0 3 1 -1 -1 -1
2 T PQ   1 T QR   1 i ar   1 AW CB   2 QT PR
1 ai cr   1 BWh C   1 CWf B   1 RTu A   1 aci Ar
1 ABCR ZW
@ 1 2 2 0 0 0
1 T BC   2 a CB   2 i CV   4 BZ CW   2 CW AB
1 RT Bu   1 Za CB   4 BCZ AW   2 BWm A   1 Ceb A
1 qrs B
"""


def term(rows, symmetric):
    target = (-1, 1, 1, 1, 0, 0, 0 if symmetric else 3)
    if not rows:
        return ()
    normalized = reduce_rows(rows)
    if normalized == reduce_rows(rows + [target]):
        shifts = reduce_rows([(0, 0, 0, 0, row[4], row[5], 0) for row in rows])
        if len(shifts) == 1 and all(shifts[0][4:6]):
            return ("混合", min(shifts[0][5], 1 / shifts[0][5]))
        return ("确定", len(shifts))

    def rename(i, j, sign):
        return [tuple(row[k] for k in (0, i, 3 - i, 3, j, 9 - j)) + (row[6] * sign,) for row in rows]

    if not symmetric:
        return min(reduce_rows(rename(1, j, 1)) for j in (4, 5))
    return min(reduce_rows(rename(i, j, s)) for i, j, s in product((1, 2), (4, 5), (-1, 1)))


def combine(source, symmetric):
    def key(rows):
        return term(rows, symmetric)

    result = Counter()
    totals = Counter()
    groups = 0
    for line in source.splitlines():
        fields = line.split()
        if not fields:
            continue
        if fields[0] == "@":
            a, b, c, z, v, w = map(int, fields[1:])
            syms = symbols([a, b, c, z, v, w])
            assert syms["F"] == (-1, 1, 1, 1, 0, 0, 0 if symmetric else 3)
            groups += 1
            continue
        assert len(fields) % 3 == 0
        for j in range(0, len(fields), 3):
            weight, cond, extra = fields[j:j + 3]
            weight = int(weight)
            assert weight > 0 and len(extra) in (1, 2)
            rest = [] if cond == "-" else [syms[c] for c in cond]
            totals[len(extra)] += 1
            result[key(rest)] -= weight
            for c in extra:
                result[key(rest + [syms[c]])] += weight
            if len(extra) == 2:
                result[key(rest + [syms[c] for c in extra])] -= weight
    result.pop((), None)
    return groups, totals, {k: v for k, v in result.items() if v}

def verify(size):
    symmetric = size == 14
    if symmetric:
        table, denominator, numerator = SYMMETRIC, 114, 176
        entries = [
            ("A", 0, 20), ("D", 1, 94), ("B", 1, 124),
            ("P", 2, 104), ("Z", 0, 42), ("R", 1, 72),
        ]
    elif size == 18:
        table, denominator, numerator = ASYMMETRIC, 152, 240
        entries = [
            ("A", 0, 24), ("D", 0, 68), ("D", 1, 60),
            ("B", 0, 16), ("B", 2, 36), ("B", 3, 24),
            ("P", 1, 20), ("P", 2, 44), ("P", 4, 12),
            ("C", 0, 16), ("C", 1, 24), ("C", 2, 36),
            ("Q", 0, 16), ("Q", 2, 36), ("Q", 3, 24),
            ("Z", 0, 64), ("R", 0, 44), ("R", 1, 44),
        ]
    else:
        table, denominator, numerator = FULL, 56, 89
        entries = [
            ("A", 0, 10), ("D", 0, 24), ("D", 1, 22),
            ("B", 0, 7), ("B", 2, 18), ("B", 3, 3),
            ("P", 0, 1), ("P", 1, 2), ("P", 2, 22),
            ("P", 4, 3), ("C", 0, 3), ("C", 1, 12),
            ("C", 2, 13), ("Q", 0, 2), ("Q", 2, 17),
            ("Q", 3, 9), ("Z", 0, 23), ("R", 0, 16),
            ("R", 1, 17),
        ]
    groups, counts, result = combine(table, symmetric)
    budget = 0
    for x, offset, weight in entries:
        shifts = [0] * 6
        shifts["ABCZDPQR".index(x) % 4] = offset
        key = term([symbols(shifts)[x]], symmetric)
        assert result.pop(key) == weight and weight > 0
        budget += weight
    assert budget == 4 * denominator
    co = [result.pop(("确定", i), 0) for i in range(3)]
    assert not result and sum(co) == -denominator and co[1] + 2 * co[2] == -numerator
    name = {14: "十四读数", 18: "十八读数", 19: "十九读数"}[size]
    print(f"{name}有 {groups} 组，包含 {counts[2]} 个条件互信息和 {counts[1]} 个条件熵。")
    print(f"主码分项系数为 {co}，主码熵权 {denominator}，条件平移熵权 {numerator}，读数总权 {budget}。")


if __name__ == "__main__":
    for size in (14, 18, 19):
        verify(size)
