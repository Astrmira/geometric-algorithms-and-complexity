"""38hb–38hd 的符号恒等式、有限计数和真实椭圆三交紧例核验。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import prod

import sympy as sp


def disc3(a, b, c, d):
    return b*b*c*c - 4*a*c**3 - 4*b**3*d - 27*a*a*d*d + 18*a*b*c*d


def disc4(a, b, c, d, e):
    i = 12*a*e - 3*b*d + c*c
    j = 72*a*c*e + 9*b*c*d - 27*a*d*d - 27*b*b*e - 2*c**3
    return (4*i**3 - j**2) / 27


def check_identities():
    x, t, v, u = sp.symbols("x t v u")
    a, b, c, d, e, g = sp.symbols("a b c d e g")
    mat = sp.Matrix([[a, b, c], [b, d, e], [c, e, g]])
    parabola = sp.Matrix([[-1, 0, 0], [0, 0, sp.Rational(1, 2)],
                          [0, sp.Rational(1, 2), 0]])
    coeff = sp.Poly((x*mat + parabola).det(), x).all_coeffs()
    assert sp.expand(disc4(d, 2*b, a + 2*e, 2*c, g) - 256*disc3(*coeff)) == 0
    # 对一次和两次双根退化分别展开主项，同时检查更低阶完全消失。
    simple = sp.Poly(disc4(a, b, c, t*d, t*t*e), t)
    assert simple.nth(0) == simple.nth(1) == 0
    assert sp.expand(simple.nth(2) - c*c*(b*b-4*a*c)*(d*d-4*c*e)) == 0
    double = sp.Poly(disc4(u*u*a, u*b, c, t*d, t*t*e), t, u)
    assert all(min(powers) >= 2 for powers, _ in double.terms())
    assert sp.expand(double.nth(2, 2) - c*c*(b*b-4*a*c)*(d*d-4*c*e)) == 0
    # 接触点处仅沿过点的方向作扰动。铅笔变量换到 E 为第一变量的坐标。
    tipped = sp.Poly(disc3(a + t*g, b + t*v, t*c, t*t*d), t)
    assert tipped.nth(0) == tipped.nth(1) == 0
    print("矩阵铅笔与四次型的因子 256、两类双根展开、接触一阶消失均通过")


def switches(word, a, b):
    proj = [c for c in word if c == a or c == b]
    return sum(i != j for i, j in zip(proj, proj[1:]))


def check_words():
    # 二字投影已经决定两条弧能否同时登记同一对区间。
    seen = 0
    for n in range(5, 11):
        for suffix in product((0, 1), repeat=n-1):
            w = (0,) + suffix
            if switches(w, 0, 1) > 4:
                continue
            for cuts in combinations(range(1, n), 4):
                ends = (0,) + cuts + (n,)
                assert not all(len(set(w[a:b])) == 2 for a, b in zip(ends, ends[1:]))
                seen += 1
    words = 0
    # 同时核验三字、四字包络上的例外列对计费。
    def extend(w):
        nonlocal words
        flips = [switches(w, a, b) for a, b in combinations(set(w), 2)]
        if max(flips, default=0) > 4:
            return
        assert len(w) <= 2*len(set(w)) + 4*sum(k >= 3 for k in flips)
        words += 1
        if len(w) < 11:
            for c in range(min(4, max(w)+2)):
                if c != w[-1]:
                    extend(w + (c,))
    extend((0,))
    print("五个连续区间的二字检查通过", seen, "组，包络计费通过", words, "个字")


def check_probabilities():
    # 三个需求段上以一次全局抽样得到局部列权，分别核对上限和覆盖值。
    w = [F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 4), F(1, 2)]
    rows = [(0, 0, 1), (0, 1, 2), (1, 1, 3), (1, 2, 4), (2, 4, 5), (2, 0, 5)]
    lists = [{0, 2}, {1, 2, 3}, {0, 4, 5}]
    k, zeta = F(2), F(1, 2)
    v = [[F(0)]*len(w) for _ in lists]
    for mask in product((0, 1), repeat=len(w)):
        prob = prod(x/(2*k) if keep else 1-x/(2*k) for x, keep in zip(w, mask))
        owners = set()
        for j, a, b in rows:
            assert sum(w[i] for i in (a, b) if i in lists[j]) >= zeta
            assert w[a]+w[b] <= k
            if mask[a]+mask[b] == 1:
                i = a if mask[a] else b
                if i in lists[j]:
                    owners.add((j, i))
        for j, i in owners:
            v[j][i] += prob*(4*k/zeta)
    assert all(v[j][a]+v[j][b] >= 1 for j, a, b in rows)
    assert all(x <= 2*y/zeta for arr in v for x, y in zip(arr, w))
    print("局部权检查通过，已精确累加全部", 2**len(w), "个抽样结果")

def check_roles():
    # 穷举七行的所有真值、分段与中心位置，给区间两侧留出端点余量。
    cases = 0
    n = 7
    for cuts in product((0, 1), repeat=n-1):
        walls = [-2] + [4*i+2 for i, cut in enumerate(cuts) if cut] + [4*n]
        for center in range(-1, 4*n, 4):
            for mask in range(1, 1 << n):
                active = [4*i for i in range(n) if mask >> i & 1]
                for right in (False, True):
                    marks = [x for x in active if (x >= center) == right]
                    if not marks:
                        continue
                    billed = min(marks) if right else max(marks)
                    local = []
                    for left, high in zip(walls, walls[1:]):
                        here = [x for x in marks if left < x < high]
                        if not here:
                            continue
                        reusable = (center < left or center > high) and len(here) < len(marks)
                        if not reusable:
                            local.append(here)
                            assert billed in here
                    assert len(local) <= 1
                    cases += 1
    print("七行上两侧标签的单段记权通过", cases, "组")


def check_guards():
    # 在完整真行上检查内部私点和外端替换，中心选在本色名单的左边界。
    n = 10
    records = []
    for size in range(4, n+1):
        for seq in combinations(range(n), size):
            mask = sum(1 << i for i in seq)
            for j in range(1, size-2):
                records.append((mask, seq[j], seq[j+1], seq[j-1], seq[j+2]))
    cases = changed = 0
    for m, a, c, left, _ in records:
        for nmask, b, d, _, right in records:
            if not a < b < c < d or (m & nmask).bit_count() > 1:
                continue
            x = left if (nmask >> a) & 1 else a
            y = right if (m >> d) & 1 else d
            assert x < b < c < y
            assert not any((nmask >> p) & 1 for p in (x, c))
            assert not any((m >> p) & 1 for p in (b, y))
            cases += 1
            changed += x != a or y != d
    assert 0 < changed < cases
    print("无四圈交叉弦通过", cases, "组，其中外端替换", changed, "组")


def check_two_rounds():
    # 全部标记放在横中心右侧。逐次重建两轮私行，不预设哪一批删行会有效。
    from itertools import permutations
    from random import Random
    rng = Random(381216)
    count = changed = paid = 0
    for size in (2, 3):
        cols = 3*size
        patterns = []
        for _ in range(600):
            base = list(range(cols))
            rng.shuffle(base)
            solo = [1 << j for j in base]
            rows = []
            for start in range(0, cols, size):
                block = solo[start:start+size]
                rows.extend(block + block)
            patterns.append(rows)
            patterns.append([r | (1 << rng.randrange(cols)) if rng.randrange(3) else r
                             for r in rows])
        for rows in patterns:
            # 给定左端和指定列序，顺次取最早下一行就能得到可用的最小右端。
            def earliest(live, taken, cuts):
                best = None
                for order in permutations(range(cols), size):
                    use = sum(1 << j for j in order)
                    if use & taken:
                        continue
                    ptr = 0
                    for j in live:
                        if j in cuts:
                            raise AssertionError("切点原行应已被命中")
                        if ptr and any(left < c < j for c in cuts):
                            ptr = 0
                        if rows[j] & use == 1 << order[ptr % size]:
                            if ptr == 0:
                                left = j
                            ptr += 1
                        if ptr == 2*size:
                            new = (j, left, use)
                            best = new if best is None else min(best, new)
                            break
                return best
            cuts, taken = [], 0
            while True:
                live = [j for j, bits in enumerate(rows) if not bits & taken]
                ans = earliest(live, taken, cuts)
                if ans is None:
                    # 单独检查每个余段的原真值，避免用同一套切点判断自证。
                    for l, h in zip([-1]+cuts, cuts+[len(rows)]):
                        local = [j for j in live if l < j < h]
                        assert earliest(local, taken, []) is None
                    break
                high, low, use = ans
                assert not cuts or low > cuts[-1]
                assert not use & taken and rows[high] & use
                cuts.append(high)
                taken |= use
            count += 1
            changed += len(cuts) >= 2
            paid += len(cuts)
    assert changed and paid >= 2*changed
    print("两轮私行贪心通过", count, "表，多次选择", changed, "表，合计", paid, "份")


def det(m):
    # 对称矩阵按上三角次序存放。
    a, b, c, d, e, g = m
    return a*d*g + 2*b*c*e - a*e*e - d*c*c - g*b*b


def plus(m, n, weight=1):
    return tuple(x + weight*y for x, y in zip(m, n))


def pencil(m, n):
    a, d = det(m), det(n)
    pos, neg = det(plus(m, n)), det(plus(m, n, -1))
    return disc3(a, (pos-neg)/2-d, (pos+neg)/2-a, d)


def interp(pts):
    (x0, y0), (x1, y1), (x2, y2) = pts
    s = (y1-y0)/(x1-x0)
    a = ((y2-y1)/(x2-x1) - s)/(x2-x0)
    b = s - a*(x0+x1)
    return a, b, y0 - a*x0*x0 - b*x0


def check_real_triples():
    circle = tuple(map(F, (1, 0, 0, 1, 0, -1)))
    gamma = F(1, 2**24)
    total = 0
    scaled = []
    for n in (2, 4, 8, 16, 32, 64, 128):
        end = F(0)
        family = []
        for j in range(n):
            # 以有理立体投影参数代替等横距，三根的间距仍与 1/n 同阶。
            ts = [F(1, 15) + F(4*j+q, 80*n) for q in (0, 1, 2)]
            pts = [(2*t/(1+t*t), (1-t*t)/(1+t*t)) for t in ts]
            xs = [x for x, _ in pts]
            assert F(1, 8) < xs[0] < xs[1] < xs[2] < F(1, 4) and end < xs[0]
            end = xs[-1]
            a, b, c = interp(pts)
            para = (-a, F(0), -b/2, F(0), F(1, 2), -c)
            ell = plus(circle, para, gamma)
            family.append(ell)
            assert ell[0] > 0 and ell[5] < 0 and F(1, 2) < -a < 1
            assert max(abs(m-p) for m, p in zip(ell, circle)) < 2*gamma
            for x, y in pts:
                assert x*x + y*y == 1 and a*x*x + b*x + c == y
                assert ell[0]*x*x + y*y + 2*ell[2]*x + 2*ell[4]*y + ell[5] == 0
                assert y + ell[4] > 0
            fourth = -2*b/a - sum(xs)
            assert fourth < 0 and fourth**2 + (a*fourth**2+b*fourth+c)**2 == 1
            quartic = a**12 * prod((x-y)**2 for x, y in combinations(xs+[fourth], 2))
            assert all(F(1, 50) < n*abs(x-y) < F(1, 16) for x, y in combinations(xs, 2))
            assert all(F(1, 4) < x-fourth < 2 for x in xs)
            actual = pencil(circle, ell)
            assert actual == gamma**6*pencil(circle, para)
            assert actual == gamma**6*quartic/(256*a*a)
            scaled.append(actual*n**6/gamma**6)
            total += 1
        # 两端不同插值抛物线的凸组合给出全局判别式的一个实际见证。
        middle = tuple((x+y)/2 for x, y in zip(family[0], family[-1]))
        assert pencil(circle, middle) != 0
    # 从六个根差的逐项有理界推导统一上下界。
    assert all(F(1, 2)**10 * F(1, 50)**6 * F(1, 4)**6 / 256 < s
               < F(1, 16)**6 * F(2)**6 / 256 for s in scaled)
    print("真实近圆三交区间通过", total, "组，第四根、铅笔判别式和六次幂尺度均使用精确分数")


if __name__ == "__main__":
    check_identities()
    check_words()
    check_probabilities()
    check_roles()
    check_guards()
    check_two_rounds()
    check_real_triples()
