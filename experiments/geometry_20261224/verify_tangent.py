"""用符号行列式检验七点上端构造，并消去三参数族的所有内部驻点。"""
from itertools import combinations

import sympy as sp


def eq(a, b):
    assert sp.cancel(a - b) == 0, (a, b)


def physical():
    t, q, r, eta, j, m = sp.symbols('t q r eta j m')
    d, e = 1 + t*t, 1 + q*q
    A, D = r*(q + t) - 1, q + r*d - t
    M, k, w = r*D, r*r + (r*t - 1)**2, r*t - 1
    J, Z, p = M - 1, 1 + k + 2*w, r/A
    V, U = 1 - t*t + r*t*d, 2*t - r*d
    kap = (M**2 - A*(Z - M)) / (A*M*(1 - M))
    B, C = -t + kap*U/2, t*t + kap*V
    eq(M - k, A)
    eq(Z - M, -r*(q - t))
    eq(Z, r*r*d)
    eq(r*B, -(1 + w) + kap*(1 - k)/2)
    eq(r*r*C, (1 + w)**2 + kap*(2*k + w*(1+k)))
    sites = [(r, 0), (p, 0), (q/e, 1/e), (0, 0), (t/d, 1/d), (t/d, 1/d), (0, 0)]
    # 带重合标签时，减去同基点的行后除以分离距离，再取极限。
    def det(word, matrix=None):
        rows = []
        for digit in word:
            x, y = sites[int(digit)]
            v = {'3': (-1, 0), '5': (V, -U)}.get(digit)
            move = (digit == '3' and '6' in word) or (digit == '5' and '4' in word)
            X, Y, h = (*v, 0) if move else (x, y, 1)
            if matrix is None:
                rows.append([X, Y, h])
            else:
                b, c = matrix
                rows.append([X, Y, (1 if h else 2)*(x*X+b*(X*y+x*Y)+c*y*Y), h])
        return sp.Matrix(rows).det(method='domain-ge')

    # 把各面积写成已知符号的因子，避免用某一个参数点代替整个区域。
    areas = {}
    for labels, val in [
        ('012', r*(1-A)/(e*A)), ('014 015', r*(1-A)/(d*A)),
        ('023 026', r/e), ('024 025', -(q-t)*A/(d*e)),
        ('034 035', -r/d), ('045', -k), ('046 056', r/d),
        ('123 126', r/(e*A)), ('124 125', -(q-t)/(e*d*A)),
        ('134 135', -r/(d*A)), ('145', -J/A), ('146 156', r/(d*A)),
        ('234 235', -(q-t)/(d*e)), ('236', 1/e), ('245', -(q-t)*D/e),
        ('246 256', (q-t)/(d*e)), ('345 456', -1), ('346 356', -1/d),
        ('013 016 036 136', 0),
    ]:
        for word in labels.split():
            eq(det(word), val)
            areas[word] = val
    assert len(areas) == 35
    # 四个零项保留 eta，斜率只需一阶项。顺序为先令两次微分离趋零。
    slope = -p/(r*(r-p))
    tips = {'0': (r, eta, 1), '1': (p, 0, 1), '3': (-1, -eta*slope, 0), '6': (0, 0, 1)}
    for word, val in zip(['013', '016', '036', '136'], [-p, -p, r/(r-p), -p*slope]):
        eq(sp.Matrix([tips['6'] if word == '013' and i == '3' else tips[i] for i in word]).det(), eta*val)
        areas[word] = val

    # 已证明每个因子的符号在参数域内不变。以下代入内点只为读出这些符号。
    sample = {r: sp.Rational(-8, 21), q: sp.Rational(-16, 15), t: -2}
    for x in (-r, q-t, A, 1-A, M, 1-M, C-B**2):
        assert x.subs(sample) > 0
    ori = {w: int(sp.sign(sp.sympify(v).subs(sample))) for w, v in areas.items()}
    assert set(ori.values()) == {1, -1}
    cuts, colors, counts = set(), {}, {}
    for ids in combinations('0123456', 4):
        word = ''.join(ids)
        cof = [(-1)**i * ori[word[:i]+word[i+1:]] for i in range(4)]
        if sum(cof):
            continue
        cuts.add(word)
        for sign in (-1, 1):
            edge = ''.join(i for i, c in zip(ids, cof) if c == sign)
            assert colors.setdefault(edge, sign) == sign
            counts[edge] = counts.get(edge, 0) + 1
    values = {
        '0124': (0, -r**3*(q-t)*(A-1)*D/(e*d*A**2*J)),
        '0345': (0, -r*r),
        '1245': (-r*(q-t)*k/(e*A**2), 0),
        '2346': (0, -r*r*(q-t)*D/(e*d*A*J)),
        '3456': (-r, 0),
    }
    values.update({'0125': values['0124'], '0456': values['0345'], '2356': values['2346']})
    assert cuts == set(values) | {'0136'} and counts['06'] == counts['13'] == 1
    for word, (low, high) in values.items():
        eq(det(word, (0, 1)), low)
        eq(det(word, (B, C)), high)
        assert low == 0 or high == 0
        assert (low - high).subs(sample) > 0
    # 第九个交叉项有自己的两个对角线，可以反转两种颜色。
    z = r*r + 2*j*B*r*eta + (1+j*(C-1))*eta**2
    L = (z - p*r)/eta
    row = sp.Matrix([[r, eta, z, 1], [p, 0, p*p, 1], [-1, -m, 0, 0], [0, 0, 0, 1]])
    eq(row.det(), -p*eta*(p+m*L))
    eq(L - L.subs(j, sp.Rational(1, 2)), (j-sp.Rational(1, 2))*(2*B*r+(C-1)*eta))
    print("七点上界的 35 个面积符号、9 组交叉和两个度量的归属通过", flush=True)


def minimization():
    k, M, Z = sp.symbols('k M Z')
    A, h, w = M-k, 1-k, (Z - 1 - k)/2
    u, v, c = k-w**2, 2*k+w*(1+k), h**2/4
    kap = (M**2 - A*(Z-M))/(A*M*(1-M))
    eq(kap, k/(h*A) - Z/M + (1+1/h-Z)/(1-M))
    eq(4*(v+c), 4*u+Z**2)
    T = Z + kap*v
    F = T**2 / (u*kap*(Z-c*kap))
    half = sp.Rational(1, 2)
    f2 = 2*k**2-4*k+1
    f4 = 116*k**4 - 648*k**3 + 360*k**2 - 92*k + 9
    L = M*(1-2*k)+k**2-k
    zz = M**2*(2*M**2 - 2*M*k + k**2 - k)/(A**2*(2*M-1))
    eq(sp.diff(kap, M).subs(Z, zz), 0)
    eq(u.subs(Z, zz).subs(M, k*h/(1-2*k)), -h**2*(k**2-3*k+1)**2/(4*k**2*(2*k-1)**2))
    def top(x):
        return sp.cancel(x).as_numer_denom()[0]

    # 半参数分支在二次域内直接求最大公因式，去除正迹。
    kr = 1-sp.sqrt(2)/2
    assert sp.factor(top(sp.diff(kap, M).subs(M, half)) / f2).has(k) is False
    def at_half(x):
        poly = top(x.subs(M, half)).subs(k, kr)
        return sp.Poly(poly, Z, extension=sp.sqrt(2))

    hh = sp.gcd(at_half(sp.diff(F, k)), at_half(sp.diff(F, Z)))
    hh = hh.exquo(sp.gcd(hh, at_half(T))).monic()
    eq(hh.as_expr(), Z*(Z+2*kr-sp.Rational(7, 2)))
    assert sp.simplify(u.subs(Z, sp.Rational(7, 2)-2*k).subs(k, kr)-(4*kr-7)/16) == 0
    # 普通分支只约去已证非零的因子。Z 的导数由严格极小时的隐函数公式控制。
    ff = sp.cancel(F.subs(Z, zz))
    uu = sp.cancel(u.subs(Z, zz))
    guard = M*L*top(zz)*top(sp.diff(zz, M))*top(T.subs(Z, zz))
    def reduced(x):
        num = sp.Poly(top(sp.diff(ff, x)), k, M)
        while True:
            common = sp.gcd(num, sp.Poly(guard, k, M))
            if common.total_degree() == 0:
                return num.primitive()[1].as_expr()
            num = num.exquo(common)

    P, Q = reduced(k), reduced(M)
    deg = [sp.Poly(p, k, M).degree_list() for p in (P, Q)]
    assert deg == [(10, 11), (8, 8)], deg
    factors = sp.factor_list(sp.resultant(P, Q, M), k)[1]
    assert len(factors) == 11
    # 末个非零子结式在特化后仍是公共零点的必要方程，无需默认首项非零。
    chain = sp.subresultants(P, Q, M)
    for f, multiplicity in factors:
        if f in (k, k-1):
            continue
        def red(t):
            return sp.rem(t, f, k)
        def rem_coeff(t):
            return sum(red(c)*M**i for (i,), c in sp.Poly(t, M).terms())
        rel = next(v for x in reversed(chain) if (v := rem_coeff(x)) != 0)
        rel = rem_coeff(rel * sp.invert(sp.Poly(rel, M).LC(), f, k))
        if f == f2:
            eq(rel, (M-half)**2)
        elif f == 2*k-1:
            assert sp.rem(top(uu).subs(k, half), rel, M) == 0
        else:
            assert sp.degree(rel, M) == 1
            val = -rel.subs(M, 0)
            if f == f4:
                eq(val, (-232*k**3+1238*k**2-318*k+67)/140)
                # 先对分子分母分别取余再求逆，保持代数值精确。
                a, b = ff.as_numer_denom()
                got = red(red(a.subs(M, val))*sp.invert(red(b.subs(M, val)), f, k))
                eq(got, (-54346*k**3+298049*k**2-115939*k+33741)/2835)
            elif f == k**2-3*k+1:
                eq(val, 1)
            elif f in (5*k-1, 9*k-1):
                assert uu.subs(M, val).subs(k, sp.solve(f, k)[0]) < 0
            else:
                assert red(top(uu).subs(M, val)) == 0
    assert any(f == f4 for f, _ in factors)
    assert sp.Poly(f4, k).count_roots(0, 1) == 1
    print("三参数族的半参数分支、普通分支及结式的全部 11 个因子通过")


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError("请勿关闭断言")
    physical()
    minimization()
