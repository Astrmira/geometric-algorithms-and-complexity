"""五元二次型的精确存在证书。所有验收条件仅用整数或分数。"""
from fractions import Fraction
from itertools import combinations_with_replacement as tuples


# 每行按 (0,0),(0,1),…,(4,4) 的字典序放置实际单项式系数。
SCALE = 2 ** 47
SEED = (
    (7031229549685, -81224283200542, 56807323123133, 71924836761101, 21315923301791, 58954485136514, 64073712001418, -16653398484884, 25183674556629, -44974966230323, -1166283380397, -185191529932810, -15811895438583, 41430722939202, 67978538503825),
    (30776111295931, -73046183065435, -139680933864533, 82343355447449, 18004285837160, 12932871559413, -78518004504501, -74569680607363, 76607127653865, 25072685093388, -31829337977948, -66575062928563, -21467015216635, 7608795548989, -23691486194009),
    (-61350850470095, -77984611838633, -98151659498983, -13170150672491, -39685422530430, -33951258674250, 101911260207582, 30385255708806, 19402207703217, -45514996709355, 73168949293808, 80975284633404, -38964548970335, 5880527766865, 90856870672789),
    (-48474208981483, -40434352638095, 65356615976569, 124013761418359, -17432510541525, -35386518936048, -134882757375851, -18998442852560, -25924524139319, -13902936804823, -50296933637062, 53083008350068, 38399656981502, -17393258595762, 66898695121061),
    (-9942007777570, -38229693388320, 9958436734585, 27373702004577, 72859696970833, -31017669814955, -11033468493639, -99764639507369, -3434889655179, 95408450986787, 74321839529482, -20251067812507, -71366170283390, 8774298835153, 32354691923284),
    (-60061642145718, -17812359767830, 20558175566922, -86101653257912, 68624804399651, -18418761561337, 34966634289851, -69646989209984, 156403711325397, 10578652256036, -87393700603543, 8482910237844, -13678803362158, -126193348110779, 7600491654511),
    (-68494054307003, 104575309790331, 18213441010025, 78490744723568, 88563574013165, -3363152648106, 78876403390898, -31080509222281, 105935594799496, 38219940850120, 63962112233006, 17974650019218, 32160311364090, 72084445384158, -15043406001707),
    (-64862353418515, -27186029613846, -55654574768686, -43375140156746, -114466034942031, 59967579017782, 56400740234302, -70776138727845, -14222133857234, 4748493972053, 25314886633937, -38119779541700, 94850894282152, 30413045203675, -23419321633006),
    (8048981437454, 16411775496835, -6038100162518, -70149521998029, 29198102067481, 88247687796349, -57830698923744, 21079213274641, 35720869270265, -35188566586222, -55629792922012, 36860589100423, -20543125492549, 151866529417089, 1223003241099),
    (5212176017058, -20690390302725, 12628895975703, 75141642601660, -140272251526322, -32601136598472, 54804607842250, -6373918303565, 58372480662581, 54355489427188, -134525320064044, 7309479528604, -19240177120686, 76281615655961, 3661702659348),
)
# 选定 70 个待修正的系数，编号从 0 开始，按行排列。
ACTIVE = (
    85, 89, 76, 84, 87, 77, 83, 5, 14, 80, 9, 75, 78, 12,
    0, 99, 149, 144, 90, 104, 95, 39, 57, 135, 30, 44, 29, 102,
    24, 147, 35, 20, 15, 10, 59, 22, 45, 88, 54, 91, 50, 145,
    134, 132, 105, 120, 125, 27, 140, 40, 141, 21, 142, 117, 42, 17,
    127, 72, 32, 79, 86, 139, 47, 110, 65, 11, 74, 2, 81, 121,
)
PAIRS = tuple(tuples(range(5), 2))
QUARTICS = {q: j for j, q in enumerate(tuples(range(5), 4))}
RADIAL = [SCALE * int(i == j) for i, j in PAIRS]


def inverse_numerator(a):
    """分式消元，返回整数矩阵和公共正分母，末尾回乘核验。"""
    n = len(a)
    assert all(len(row) == n for row in a)
    b = [list(row) + [int(i == j) for j in range(n)] for i, row in enumerate(a)]
    old = 1
    for j in range(n):
        sel = next(i for i in range(j, n) if b[i][j])
        b[j], b[sel] = b[sel], b[j]
        val = b[j][j]
        for i in range(n):
            if i == j:
                continue
            r = b[i][j]
            b[i] = [(v * val - w * r) // old for v, w in zip(b[i], b[j])]
        old = val
    mat = [[v if old > 0 else -v for v in row[n:]] for row in b]
    den = abs(old)
    assert den
    for i, row in enumerate(a):
        for j, col in enumerate(zip(*mat)):
            assert sum(x*y for x, y in zip(row, col)) == den * (i == j)
    return mat, den


def norm(mat):
    return max(sum(map(abs, row)) for row in mat)


def quadratic_identity():
    """检查残差、导数逆和闭球上的压缩估计。"""
    assert len(SEED) == 10 and all(len(row) == 15 for row in SEED)
    assert len(set(ACTIVE)) == len(ACTIVE) == len(QUARTICS) == 70
    idx = [[QUARTICS[tuple(sorted(p + q))] for q in PAIRS] for p in PAIRS]
    err = [0] * 70
    for k, row in enumerate((*SEED, RADIAL)):
        sign = 1 if k < 10 else -1
        for i, x in enumerate(row):
            for j, y in enumerate(row):
                err[idx[i][j]] += sign * x * y
    worst = max(map(abs, err))
    assert worst * 2**40 < SCALE**2
    der = [[0] * 70 for _ in range(70)]
    for col, flat in enumerate(ACTIVE):
        k, j = divmod(flat, 15)
        for i, x in enumerate(SEED[k]):
            der[idx[i][j]][col] += 2 * x
    inv, den = inverse_numerator(der)
    assert SCALE * norm(inv) < 16 * den
    rad = Fraction(1, 2**30)
    assert 16 * (Fraction(1, 2**40) + 2250 * rad**2) < rad
    assert 16 * 4500 * rad < 1
    print("球面恒等式有 70 个系数，整数残差最大值", worst,
          "，分母为 2 的 94 次幂。选定导数的逆行和小于 16。")


def one_normal(a, b, pivot):
    """在五个方向之一求系数，最后一式令指定分量为一。"""
    n = (a, b, 0, 0, 0)
    eq = []
    for pos, (i, j) in enumerate(PAIRS):
        row = [q[pos] for q in (RADIAL, *SEED)] + [0]*5
        row[11+j] -= SCALE * n[i]
        if i != j:
            row[11+i] -= SCALE * n[j]
        eq.append(row)
    eq.append([SCALE * (i == 11+pivot) for i in range(16)])
    inv, den = inverse_numerator(eq)
    assert SCALE * norm(inv) < 32 * den
    solution = [Fraction(row[-1] * SCALE, den) for row in inv]
    assert max(map(abs, solution)) < 2 and solution[11+pivot] == 1
    return solution[-5:]


def span_certificate():
    """归一化解的稳定性和五个末向量的独立性。"""
    data = [(1, 0, 2), (0, 1, 2), (1, 1, 4), (1, -1, 2), (1, 2, 2)]
    rows = [one_normal(*args) for args in data]
    from math import lcm
    mult = lcm(*(v.denominator for row in rows for v in row))
    m = [[int(x * mult) for x in row] for row in rows]
    inv, den = inverse_numerator(m)
    assert mult * norm(inv) < 16 * den
    rad = Fraction(1, 2**30)
    assert 32 * 10 * rad < Fraction(1, 2)
    assert 16 * 5 * 1280 * rad < 1
    print("五个归一化方程的逆行和均小于 32，五行末向量所成矩阵的逆行和小于 16。")


def lifting_margin():
    """逐项核对第 1007 篇第三节中额外平方项的暴露恒等式。"""
    total = 0
    for q in (4, 8, 16):
        lam = q**6
        length = (q.bit_length()-1)//2
        delta = Fraction(1, q**7)
        labels = [(x, y, z) for x in range(1, 4) for y in range(2, 6)
                  for z in range(1, length+1)]
        for a, b, c in labels:
            val = 2 * delta * (length + 1 - c) / lam

            def objective(x, y, z):
                return (x*x + delta*(z-length-1)**2 + val*(y*y + lam*z)
                        - 2*a*x - 2*val*b*y)

            for x, y, z in labels:
                actual = objective(x, y, z) - objective(a, b, c)
                assert actual == (x-a)**2 + val*(y-b)**2 + delta*(z-c)**2
                assert (actual > 0) == ((x, y, z) != (a, b, c))
                total += 1
    print("高维整数网格的逐点暴露恒等式核对通过，共", total, "对。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    quadratic_identity()
    span_certificate()
    lifting_margin()
