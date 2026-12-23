"""用精确有理数和计数核对实关联证明中的恒等式与条件取样。"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import prod

from projective_basis import cross, dot, independent


def boxes():
    count = 0
    for h, x, y, s, X, a in product(
        (F(1, 3), F(1, 5)), (F(i, 9) for i in range(-8, 9)),
        (F(-2, 5), F(0), F(1, 2)), (F(i, 7) for i in range(-6, 7)),
        (-2, 0, 2), (-2, 1),
    ):
        b = y-s*x
        Y = 2*y-x
        f = Y-s*X
        c = f-a*x
        xi, sj = (x//h)*h, (s//h)*h
        k, l = (y-sj*(x-xi))//(h*h), f//h
        assert y-sj*(x-xi)-(b+s*xi) == (s-sj)*(x-xi)
        assert k*h*h <= y-sj*(x-xi) < (k+1)*h*h
        assert abs(b+s*xi-k*h*h) <= 2*h*h
        assert abs(Y-sj*X-l*h) <= 3*h and abs(a*xi+c-l*h) <= 3*h
        count += 1
    return count


SETS = tuple(tuple(i for i in range(3) if mask & (1 << i)) for mask in range(8))
TIMES = (F(0), F(1), F(2), F(2, 3))
COEFF = tuple(1 / prod(t-u for u in TIMES if u != t) for t in TIMES)


def plus(x, v, c=1):
    return tuple(a+c*b for a, b in zip(x, v, strict=True))


def translate(x, shifts, subset):
    for j in subset:
        x = plus(x, shifts[j])
    return x


def delta(fun, x, shifts):
    return sum((-1)**(3-len(s))*fun(translate(x, shifts, s)) for s in SETS)


def divided(fun, x, v):
    return sum(c*fun(plus(x, v, t)) for t, c in zip(TIMES, COEFF, strict=True))


def differences():
    def quadratic(z):
        x, y = z
        return 5*x*x+x*y-3*y*y+7*y+2

    def nonlinear(z):
        x, y = z
        return 1/(1+x*x+y*y)+x*y*y

    count = 0
    for j in range(1, 19):
        p, v = (F(j, 11), F(1-j, 13)), (F(j-7, 17), F(3, 8))
        h = tuple((F(j+i, 157), F(i-j, 179)) for i in range(3))
        k = tuple((F(2*i+j, 211), F(j-2*i, 263)) for i in range(3))
        hv = tuple(tuple(-a/TIMES[i+1] for a in u) for i, u in enumerate(h))
        for fun in (quadratic, nonlinear):
            total = sum(
                (-1)**(3-len(s))*divided(fun, translate(p, h, s), translate(v, hv, s))
                for s in SETS
            )
            assert total == COEFF[0]*delta(fun, p, h)
            rhs = 0
            for s in SETS:
                mixed = tuple(plus(h[i], k[i], -1) if i in s else h[i] for i in range(3))
                rhs += (-1)**len(s)*delta(fun, translate(p, k, s), mixed)
            assert rhs == delta(fun, p, k)
            for i in range(3):
                new = list(h)
                new[i] = k[i]
                diff = list(h)
                diff[i] = plus(k[i], h[i], -1)
                assert delta(fun, p, new)-delta(fun, p, h) == delta(fun, plus(p, h[i]), diff)
            count += 1
        assert not delta(quadratic, p, h) and not divided(quadratic, p, v)
    return count


def quadrangle():
    points = [(0, 0), (1, 0), (0, 1), (4, -1), (2, 0),
              (0, F(1, 3)), (F(4, 3), F(-1, 3)), (F(2, 3), 0)]
    triples = [(0, 1, 4, 7), (0, 2, 5), (0, 3, 6), (1, 2, 6),
               (1, 3, 5), (2, 3, 4), (5, 6, 7)]
    for shear in (5, 7, 11):
        xy = [(F(x+shear*y), F(y)) for x, y in points]
        mat = {}
        for j, ids in enumerate(triples):
            u, v = ids[:2]
            a, b, c = cross((*xy[u], 1), (*xy[v], 1))
            assert b
            slope, bias = -a/b, -c/b
            for i in ids:
                x, y = xy[i]
                assert y == slope*x+bias
                row = [F(0)]*30
                row[2*i:2*i+2] = [-slope, F(1)]
                row[16+2*j:18+2*j] = [-x, F(-1)]
                mat[i, j] = row
        assert len(mat) == 22 and len(independent(mat)) == 22
        assert len(independent({k: r[8:] for k, r in mat.items()})) == 22
        frame = {}
        for i, (x, y) in enumerate(xy[:4]):
            frame[i, 0] = (1, x, y, 0, 0, 0, x*x, x*y)
            frame[i, 1] = (0, 0, 0, 1, x, y, x*y, y*y)
        assert len(independent(frame)) == 8
        assert tuple(xy[i][0] for i in triples[0]) == TIMES
    return len(mat)


def rotations(n=12):
    # 此处只核对条件概率。循环编号仅为使两端均有相同数量的邻居。
    width = n//6
    marg = [Counter() for _ in range(3)]
    refs = [Counter() for _ in range(3)]
    nt = 0
    for slope, bias in product(range(n), repeat=2):
        line = (slope, bias)
        opposite = ((slope//width+3) % 6)*width
        slopes = range(opposite, opposite+width)
        row = Counter()
        for start in range(6):
            groups = [range(g*width, (g+1)*width) for g in ((start+2*i) % 6 for i in range(3))]
            for xs in product(*groups):
                assert all(abs(a-b) > width for a, b in combinations(xs, 2))
                row[xs] += 1
        total = sum(row.values())
        for k in range(3):
            pair = defaultdict(Counter)
            mix = Counter()
            for xs, cnt in row.items():
                x = xs[k]
                y = (x*slope+bias) % n
                marg[k][(x, y), line] += cnt*width
                known = xs[:k]+xs[k+1:]
                for s in slopes:
                    assert abs(s-slope) > width
                    ref = (s, (y-s*x) % n)
                    refs[k][(x, y), ref] += cnt
                    pair[known][ref] += cnt
                    mix[ref] += cnt
            for known, law in pair.items():
                mass = sum(law.values())
                assert mass*n*n <= 6*total*width
                for ref, val in law.items():
                    assert val*sum(mix.values()) <= 6*mix[ref]*mass
                    nt += 1
        assert max(row.values())*n**3 <= 36*total
    for i in range(3):
        assert len(marg[i]) == n**3 and len(set(marg[i].values())) == 1
        assert marg[i] == refs[i]
    return nt


def collinearity():
    count = 0
    for i, j in product(range(-8, 9), repeat=2):
        if i*j == 0:
            continue
        a, b = F(i, 7), F(j, 9)
        t = -1/(a*b)
        assert dot(cross((0, 1, a), (b, 0, 1)), (1, t, 0)) == 0
        assert a*b*t == -1
        for ds in ((0, 1, 3), (-3, -2, 8)):
            ts = tuple(a*d+b for d in ds)
            assert sum((ds[(k+1) % 3]-ds[(k+2) % 3])*ts[k] for k in range(3)) == 0
        count += 1
    return count


def main():
    print(f"抛物缩放与双侧箱界共通过 {boxes()} 组有理数核对。")
    print(f"三次差分消元、单项替换与八项平移恒等式共通过 {differences()} 组。")
    print(f"三种剪切下，指定的 {quadrangle()} 条关联满行秩，固定标架后方阵可逆。")
    print(f"轮换抽取两侧边缘一致，第三条参考线的条件概率上界核对 {rotations()} 项。")
    print(f"两类参考线的共线恒等式核对 {collinearity()} 组。")
    print("这些有限检验不判定实测度的绝对连续性和渐近刚性。")


if __name__ == "__main__":
    main()
