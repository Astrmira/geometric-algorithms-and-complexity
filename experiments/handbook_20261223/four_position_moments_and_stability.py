"""用整数行与有理行两次复算不同取值数的平移矩界及近等号关系。"""

from collections import Counter
from fractions import Fraction
from functools import lru_cache
from pathlib import Path

from translation_moments_and_entropy_certificate import VECTORS, SWAPS, row_form


# 每行依次给出 F、条件平移熵、A、B 的平均、D、P 的平均、V 的系数。
# 三元组用第 1516 篇的记法，单字母为条件熵，双字母为条件互信息。
CERTIFICATES = (
    (8, 13, 2, 11, 6, 13, 0, """
        2 0 BA  1 0 BD  8 0 BQ  2 0 Bg  1 0 Vd  3 0 Vp
        2 0 DP  2 0 DT  2 0 Pi  1 0 an  2 B Vq  1 V ds
        3 V pg  2 P Cj  3 a BC  2 b BD  1 c BV  2 T BP
        2 BV Ag  2 BQ Wj  3 Va B  1 Vb Bh  1 Vs pb  2 PT FW
        1 Vxj BC  1 Vbs B
    """),
    (96, 156, 24, 132, 72, 156, 0, """
        24 0 BA  12 0 BD  76 0 BQ  24 0 Bg  14 0 Bi  8 0 AP
        2 0 Vd  16 0 Vp  10 0 Vb  24 0 DP  34 0 DT  32 0 Ph
        12 0 an  4 B CR  14 B Qj  8 A Vp  16 V Bq  6 V Bh
        4 V AT  2 V ds  29 a BC  32 a Vr  5 a Vj  2 a Wj
        24 b BD  10 c BV  2 c Bh  26 T BP  8 T VW  4 BC ZV
        22 BV Ag  2 Bg CZ  8 AV Bq  4 AV Bh  27 Va B  10 Va FW
        8 Vx BC  4 VT B  8 VT AW  4 Vs BC  6 Vs pb  26 PT FW
        7 aj BC  2 ao ZW  4 BCZ AV  2 BCV ZA  2 BVh CZ  4 AVx BC
        10 VWa B  6 Vbs B  2 BCAV ZW  2 BCVW ZA
    """),
    (48, 84, 12, 63, 39, 81, 0, """
        9 0 BA  9 0 BD  52 0 BQ  9 0 Bg  3 0 AD  1 0 Vp
        9 0 Vb  9 0 DP  18 0 DT  17 0 Pq  2 0 Ph  9 0 an
        16 B Qr  1 V Bq  6 V Bh  3 V As  11 P qc  6 P qn
        10 a BC  10 a Vr  9 b BD  9 c BV  1 T BC  7 T BP
        10 T FW  7 BV Ag  10 Va B  3 Vx Bi  3 Vx ZA  3 Vs BA
        10 Vs Bp  8 Ph CZ  11 Pc Bq  6 Pl Ar  1 PT C  6 PT Fq
        2 BVq ZA  10 BVh AW  3 AVx BC  6 APl Zp  3 Vxb BC  6 PqT CA
        4 BAVh CZ  6 APpl B
    """),
    (12, 23, 2, 15, 12, 21, 0, """
        3 0 BD  14 0 BQ  2 0 Bg  2 0 AD  3 0 Vb  3 0 DP
        4 0 DT  3 0 Pq  1 0 Ph  3 0 an  4 B Qr  1 V Bh
        2 V As  2 P qc  1 P qn  3 a BC  3 a Vr  2 b FD
        1 b Dh  3 c BV  1 T BA  1 T BP  2 T FW  1 BV Ag
        1 AT FW  3 Va B  1 Vx Bi  1 Vs BA  3 Vs Bp  2 Ph CZ
        2 Pc Bq  1 Pl Ar  1 PT Fq  1 aj Zd  1 BVq ZA  3 BVh AW
        1 APl Zp  1 Vxb BC  1 PqT CA  1 BAVh CZ  1 APpl B
    """),
    (80, 168, 12, 96, 80, 156, 0, """
        24 0 BD  88 0 BQ  4 0 Bg  12 0 AD  12 0 Vb  12 0 DP
        24 0 Dp  20 0 DT  6 0 Pq  26 0 Ph  12 0 Pm  24 0 an
        8 B CR  12 B Qr  12 V As  12 D pa  12 P dh  6 P qc
        28 a BC  20 a Vr  6 a Wj  7 b FD  5 b Dh  12 c BV
        12 c Bq  6 c Cf  6 c Vx  12 T BA  8 T FW  8 BC FV
        2 Bg CA  6 Bg Co  6 Bl Fq  12 AT FW  20 Va B  6 Vx Bi
        6 Vb Bh  20 Vs Bp  12 Da Br  6 Ph CZ  6 Pc Bq  1 aj BC
        10 aj Zd  12 ak BD  6 BVq ZA  20 BVh AW  12 BDQ Zd  2 BQj Zd
        6 BQm ZW  5 DPh CZ  4 BAVh CZ
    """),
    (168, 360, 24, 200, 168, 336, 0, """
        52 0 BD  4 0 BP  184 0 BQ  4 0 Bg  24 0 AD  24 0 Vb
        24 0 DP  56 0 Dp  40 0 DT  14 0 Pq  54 0 Ph  28 0 Pm
        52 0 an  16 B CR  28 B Qr  4 V BA  20 V As  28 D pa
        28 P dh  14 P qc  56 a BC  40 a Vr  14 a Wj  19 b FD
        5 b Dh  24 c BV  28 c Bq  14 c Cf  14 c Vx  20 T BA
        20 T FW  16 BC FV  2 Bg CA  14 Bg Co  14 Bl Fq  20 AT FW
        40 Va B  14 Vx Bi  14 Vb Bh  40 Vs Bp  28 Da Br  14 Ph CZ
        14 Pc Bq  1 aj BC  18 aj Zd  28 ak BD  14 BVq ZA  40 BVh AW
        28 BDQ Zd  2 BQj Zd  14 BQm ZW  13 DPh CZ  8 BAVh CZ
    """),
    (22, 48, 3, 26, 22, 45, 0, """
        7 0 BD  1 0 BP  24 0 BQ  3 0 AD  3 0 Vb  3 0 DP
        8 0 Dp  5 0 DT  2 0 Pq  7 0 Ph  4 0 Pm  7 0 an
        2 B CR  4 B Qr  1 V BA  2 V As  4 D pa  4 P dh
        2 P qc  7 a BC  5 a Vr  2 a Wj  3 b FD  3 c BV
        4 c Bq  2 c Cf  2 c Vx  2 T BA  3 T FW  2 BC FV
        2 Bg Co  2 Bl Fq  2 AT FW  5 Va B  2 Vx Bi  2 Vb Bh
        5 Vs Bp  4 Da Br  2 Ph CZ  2 Pc Bq  2 aj Zd  4 ak BD
        2 BVq ZA  5 BVh AW  4 BDQ Zd  2 BQm ZW  2 DPh CZ  1 BAVh CZ
    """),
    (1380, 3992, 72, 1528, 1392, 3908, 0, """
        542 0 BD  107 0 BP  2203 0 BQ  72 0 AD  12 0 Vd  180 0 Vb
        180 0 DP  528 0 Dp  292 0 Da  176 0 DT  291 0 Px  247 0 Ph
        60 0 Pk  410 0 Pm  220 0 an  248 B CR  244 B Vi  428 B Qq
        94 B Qr  310 B Qo  60 V BA  12 V Ad  12 V Wb  108 V xo
        410 D pa  118 P dh  291 a Bp  310 a Bm  176 a Vr  59 a Wj
        214 a xo  180 b Dd  120 c BV  12 c Bp  410 c Bq  52 c Cf
        48 c Vx  48 c pi  124 T BW  36 T FW  16 T VW  248 BC FV
        5 BV Cr  192 BV Wi  124 Bg CZ  244 Bi ZD  310 Bl Fq  52 Bl Vh
        12 VW Aa  68 Va B  108 Va de  119 Vx BC  48 Vx Bi  12 Vk BW
        96 Vk Cr  16 VT BW  176 Vs Bp  180 DP Bd  118 Da Br  47 Ph CZ
        214 ax BC  59 aj Fd  410 ak BD  96 ao BC  118 ao BW  48 bl Cq
        321 BCV FW  192 BVW Ag  16 BVg C  52 BVh Cj  96 BVm ZW  410 BDQ Zd
        12 VWa Be  12 Vda Ae  96 Vda pg  96 Vpm BC  108 Vae B  59 Vxj BC
        59 DPh CZ  12 VWae BA  96 Vdpa B
    """),
    (3048, 9930, 124, 3278, 3264, 9590, 0, """
        1208 0 BD  660 0 BP  4886 0 BQ  124 0 AD  124 0 Vd  264 0 Vb
        264 0 DP  1195 0 Dp  1047 0 Da  86 0 Dx  92 0 Dk  282 0 DT
        92 0 Pp  784 0 Pq  348 0 Px  282 0 Ph  124 0 Pk  992 0 Pm
        354 0 an  92 B CD  160 B CR  992 B Vi  1416 B Qq  816 B Qo
        124 V Ad  124 V Wb  140 V xo  74 D Pq  1084 D pa  37 P dh
        92 P pl  784 P qn  348 a Bp  730 a Bm  245 a Vr  86 a de
        708 a xo  264 b FD  124 c Bp  992 c Bq  92 c Cd  122 c Cf
        140 c Vx  92 c hk  37 T BW  37 T Ap  208 T FW  252 BC FV
        208 BV Cr  124 BV Wi  37 Bg CZ  992 Bi ZD  92 Bl Cd  730 Bl Fq
        208 Bl Vh  37 AT FW  84 VW BA  40 VW Aa  208 Va B  37 Va Zb
        140 Vx Bi  124 Vk BW  16 Vk Cr  245 Vs Bp  74 DP Bq  37 Da Ar
        784 Pl Br  92 Pl Zd  37 Ps AW  708 ax BC  86 ae Cd  992 ak BD
        16 ao BC  784 ao BW  92 ck CR  668 BCV FW  74 BAV Cr  208 BVW Ag
        37 BVg C  208 BVh Cj  87 BVi Zd  37 BVi dg  16 BVm ZW  992 BDQ Zd
        86 Bgm C  92 Blm CV  37 AVa ZW  37 AVs Bp  37 VWa BZ  3 VWa BA
        16 Vpm BC  37 VpT C  37 Vab FW  784 Vxj BC  74 BCAV ZW  37 BAVh CZ
        37 BVqg Cd  37 VWab B
    """),
    (75, 262, 0, 80, 83, 254, 0, """
        36 0 BD  18 0 BP  130 0 BQ  41 0 Dp  35 0 Da  6 0 Dx
        6 0 DT  26 0 Pq  6 0 Px  33 0 Pm  5 0 an  12 B CR
        24 B Vi  6 B Dh  36 B Qq  18 B Qo  8 B lo  41 D pa
        8 P ql  15 P qn  3 P qo  6 a Bp  22 a Bm  6 a de
        18 a xo  30 c Bq  8 c xo  6 T Pk  12 BC FV  6 BV Cr
        6 Bg FW  24 Bi ZD  28 Bl Fq  6 Bl Vh  6 Da Bp  18 Pl Br
        5 Pl Zd  6 PT Ck  18 ax BC  6 ae Cd  30 ak BD  18 ao BW
        8 cm Zp  6 cs B  18 BCV FW  6 BVh Cj  30 BDQ Zd  6 BQm ZW
        6 Bgm C  18 Vxj BC
    """),
    (75, 295, 0, 80, 83, 287, 0, """
        36 0 BD  18 0 BP  130 0 BQ  33 0 FP  41 0 Dp  35 0 Da
        6 0 Dx  6 0 DT  26 0 Pq  6 0 Px  33 0 Pm  5 0 an
        12 B CR  24 B Vi  6 B Dh  36 B Qq  18 B Qo  8 B lo
        41 D pa  8 P ql  15 P qn  3 P qo  6 a Bp  22 a Bm
        6 a de  18 a xo  30 c Bq  8 c xo  6 T Pk  12 BC FV
        6 BV Cr  6 Bg FW  24 Bi ZD  28 Bl Fq  6 Bl Vh  6 Da Bp
        18 Pl Br  5 Pl Zd  6 PT Ck  18 ax BC  6 ae Cd  30 ak BD
        18 ao BW  8 cm Zp  6 cs B  18 BCV FW  6 BVh Cj  30 BDQ Zd
        6 BQm ZW  6 Bgm C  18 Vxj BC
    """),
    (14, 25, 3, 18, 11, 24, 1, """
        3 0 BA  1 0 BD  16 0 BQ  2 0 Bg  5 0 Vp  3 0 Vb
        3 0 DP  2 0 Dp  5 0 DT  3 0 an  4 B Vq  2 V Bh
        5 V pg  2 P Cd  5 a BC  3 b BD  3 c BV  2 T BP
        3 T FW  2 BV Cr  2 BV Ag  2 BV Ah  2 BD Aq  5 Va B
        1 Vx BC  1 Vx AT  3 Vs Bp  2 PT FW  2 BCV FW  1 BVh CZ
        2 BVh AW  1 AVx BC  1 VxT Z  1 BCVW ZA
    """),
    (8, 17, 0, 9, 8, 15, 2, """
        2 0 BD  9 0 BQ  3 0 Vp  3 0 Vb  3 0 DP  1 0 Dp
        2 0 DT  3 0 an  2 B Vq  1 V Bh  2 V pg  1 V pi
        1 P Cd  3 a BC  3 b FD  2 c BV  1 c qn  2 T FW
        1 BV CA  1 BV Cr  1 BV Ah  2 Va B  1 Vx BC  2 Vs Bp
        1 Pm CW  1 cl ra  1 BCV FW  1 BVq ZA  2 BVh AW  1 acl Br
        1 BAVh CZ
    """),
    (10, 24, 0, 10, 10, 20, 5, """
        4 0 BD  12 0 BQ  2 0 AP  2 0 Vd  2 0 Vp  4 0 Vb
        4 0 DP  1 0 Ph  4 0 an  2 B FV  4 B Vq  2 A BQ
        2 V ds  1 V pg  1 P Wh  5 a BC  4 b FD  4 c BV
        2 BA FV  4 BV Cr  2 BV Ah  2 BQ AR  1 Va B  2 Vs Bp
        2 BVh CZ  2 BVh AW  2 BQR CA  2 BCZV AW
    """),
    (80, 121, 22, 115, 58, 125, -4, """
        22 0 BA  5 0 BD  80 0 BQ  26 0 Bg  9 0 Vd  19 0 Vp
        22 0 DP  22 0 DT  22 0 Pi  4 0 Pm  5 0 an  18 B Vq
        9 V ds  23 V pg  22 P Cj  20 a BC  7 a Wj  4 a pj
        22 b BD  5 c BV  4 c Vq  4 T BC  18 T BP  14 BV AW
        4 BV Ag  4 Vp Cj  23 Va B  7 Vx BC  9 Vb Bh  9 Vs Ap
        4 Px Qj  4 PT C  14 PT BW  11 aj BC  3 BCV FW  14 BVW Ag
        9 AVs Bp  2 Vxj BC  4 PQx Bj
    """),
)


@lru_cache(None)
def key(word, integral):
    """只在已读出 F 时使用输出对四个原位的恢复，再按十二种换名合并。"""
    rows = tuple(VECTORS[c] for c in word)
    if row_form(rows, integral) == row_form(rows+(VECTORS["F"],), integral):
        rows += tuple(VECTORS[c] for c in "ABCZ")
    return min(row_form(tuple(tuple(v[j] for j in p) for v in rows), integral) for p in SWAPS)


def mutual(x, y, base=""):
    return [(base+x, 1), (base+y, 1), (base, -1), (base+x+y, -1)]


def triples(record):
    v = record[-1].split()
    assert len(v) % 3 == 0
    for w, s, pair in zip(*[iter(v)]*3, strict=True):
        assert int(w) > 0 and len(pair) in (1, 2)
        s = "" if s == "0" else s
        row = mutual(*pair, s) if len(pair) == 2 else [(s+pair, 1), (s, -1)]
        yield int(w), row


def verify(record, integral):
    z, h, a, b, d, p, v, _ = record
    total = Counter()
    for w, row in triples(record):
        for word, c in row:
            total[key(word, integral)] += w*c
    for word, val in zip("ABDPV", (a, b, d, p, v), strict=True):
        total[key(word, integral)] -= val
    total.pop((), None)
    rem = tuple(total.pop(key(s, integral), 0) for s in ("F", "FV", "FVW"))
    assert not any(total.values())
    assert sum(rem) == -z and rem[1]+2*rem[2] == -h
    return rem


def face(integral):
    """把近等号的线性关系逐次约化，所有主元运算都用有理数。"""
    labels = {}
    def canonical(word):
        if word in ("容量", "单位"):
            return word
        return labels.setdefault(key(word, integral), len(labels))
    def vector(rows):
        v = Counter()
        for name, c in rows:
            v[canonical(name)] += Fraction(c)
        return {j: q for j, q in v.items() if q}
    basis = {}
    def reduce_row(rows, add=False):
        row = vector(rows)
        for j, ref in basis.items():
            if t := row.get(j, 0):
                for i, v in ref.items():
                    row[i] = row.get(i, 0)-t*v
                    if not row[i]:
                        del row[i]
        if row and add:
            pivot = min(i for i in row if isinstance(i, int))
            basis[pivot] = {i: v/row[pivot] for i, v in row.items()}
        return row
    for _, row in triples(CERTIFICATES[1]):
        reduce_row(row, True)
    reduce_row([("", 1)], True)
    for k in "ABDP":
        reduce_row([(k, 1), ("容量", -1)], True)
    for i, x in enumerate(("F", "FV", "FVW")):
        reduce_row([(x, 1), ("容量", -4), ("单位", 39-24*i)], True)
    assert len(basis) == 57
    # h 的二十四分之一为一个单位，允许容量远大于 h。
    values = {
        "V": (0, 54), "AV": (1, 48), "BV": (1, 34), "BC": (2, -11),
        "BCZ": (3, -33), "BCV": (2, 13), "BCZV": (3, -9),
        "T": (3, -15), "TV": (3, -9), "TB": (3, -13), "TBC": (3, -11),
        "a": (2, -13), "aW": (2, 31), "b": (2, -28), "c": (2, -2),
        "bCZ": (4, -39), "WT": (3, 9), "AD": (1, 48), "Va": (2, 13),
        "aZ": (3, -13), "TP": (3, -11), "AVB": (2, 28),
    }
    for name, (weight, shift) in values.items():
        assert not reduce_row([(name, 1), ("容量", -weight), ("单位", -shift)]), name
    targets = (
        "V/AZ/BC W/BCZAV/T P/CZ D/T A/BCZ/V B/C/T B/CZ/T V/W/T "
        "D/W P/W V/d B/A C/Z/VT P/A A/V/BCZ V/Z/BC D/P b/CZV "
        "a/Z a/Z/W B/C/a D/B Q/A Z/A/V Q/BW b/CZVW B/C/aW "
        "W/a/B W/a/C Z/a/B P/CZW A/BC/V A/VW/BCZ A/BCZVW/V A/BCZ/W"
    ).split()
    for name in targets:
        assert not reduce_row(mutual(*name.split("/"))), name
    assert reduce_row([("V", 1), ("单位", -53)])
    return len(basis), len(values), len(targets)


def compare_tables():
    """在仓库或工作区的证明中，核对两种文字列出的全部数字。"""
    here = Path(__file__).resolve()
    options = list((here.parents[2]/"notes").glob("2057_*.md"))
    if not options:
        options = [here.parent/"r22057.md"]
    if not options[0].is_file():
        options = list(here.parent.glob("2057_*.md"))
    assert len(options) == 1
    rows = []
    for line in options[0].read_text(encoding="utf8").splitlines():
        if line and line[0].isdigit() and line.count("&") == 10:
            rows.append(tuple(map(int, line.rstrip("\\").split("&"))))
    expected = [(j, *t[:-1], *verify(t, True)) for j, t in enumerate(CERTIFICATES)]
    assert rows == expected*2


def residuals():
    """按常数、s、r、t 的顺序，检验三条条件互信息的系数。"""
    def combine(*terms):
        return tuple(sum(w*x[j] for w, x in terms) for j in range(4))
    one = (1, 0, 0, 0)
    q = (30, 1, 0, 0)
    ib = (20, 0, 1, 0)
    ia = (10, 0, 0, 1)
    assert 3*(-11)-2*(-33) == 33 and (33-30)*8 == 24
    assert combine((1, q), (-1, ib), (-1, ia)) == (0, 1, -1, -1)
    assert combine((1, q), (-2, ib), (1, ia)) == (0, 1, -2, 1)
    assert combine((11, one), (1, ib), (-1, q)) == (1, -1, 1, 0)


def main():
    compare_tables()
    residuals()
    counts = [len(list(triples(row))) for row in CERTIFICATES]
    print("各组条件熵与互信息的项数", counts)
    for i, record in enumerate(CERTIFICATES):
        rem = verify(record, True)
        assert verify(record, False) == rem
        print(f"第 {i} 组只余 F、FV、FVW 三项，系数为 {rem}。")
    first = CERTIFICATES[0]
    try:
        verify(first[:-1]+(first[-1].replace("2 0 BA", "1 0 BA", 1),), True)
    except AssertionError:
        pass
    else:
        raise AssertionError("未检出被改动的首项")
    r, n, t = face(True)
    assert (r, n, t) == face(False)
    print(f"近等号关系的秩为 {r}，复算 {n} 条读数熵和 {t} 条互信息。")


if __name__ == "__main__":
    main()
