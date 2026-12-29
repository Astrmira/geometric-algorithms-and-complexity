"""手册第二问 1879 至 1882。检验多重次数、系数归一、排列分段及标架传递。"""
from itertools import product, permutations
from math import factorial, lcm, prod
from fractions import Fraction as Q
from sympy import Matrix, Poly, Rational, expand, symbols


def weighted_degrees():
    count = 0
    for b in range(1, 6):
        for ds in product(range(1, 6), repeat=b):
            k = lcm(*ds)
            lifts = [k//d for d in ds]
            lead = [m*((b+2)*d-1) for m, d in zip(lifts, ds)]
            assert min(lead) > k*b
            assert prod(lead) <= (b+2)**b*prod(ds)*prod(lifts)
            rs = [13*d for d in ds]
            bound = prod(r+d for r, d in zip(rs, ds))-prod(rs)
            assert bound*13**b == (14**b-13**b)*prod(rs)
            count += 1
    return count


def interpolation():
    # 用有理系数节点直接恢复所有幂基，检查系数和界。
    x = symbols("x")
    trials = 0
    for b in (2, 5, 19):
        for d in range(1, 9):
            nodes = [b-Rational(i, b*d) for i in range(d+1)]
            basis = [Poly(prod((x-t)/(a-t) for t in nodes if a != t), x)
                     for a in nodes]
            assert all(sum(h.eval(t)*u**j for u, h in zip(nodes, basis)) == t**j
                       for j in range(d+1) for t in [0, 1, -2])
            bound = Q((1+b)**d*(d*b)**d*2**d, factorial(d))
            assert sum(abs(c) for h in basis for c in h.all_coeffs()) <= bound < b**(10*d)
            trials += 1
    # 代入复分式线性坐标的实、虚部，第一轴的次数不与后两轴相乘。
    s, u, v = symbols("s u v")
    a, h = 2*s+3, 5*s-1
    den = (2*u+1)**2+4*v*v
    re, im = (u-3)*(2*u+1)+2*v*v, v*(2*u+1)-2*v*(u-3)
    f = a**3*re**2+a*h*h*im*den-h**3*den**2
    p = Poly(expand(f*f-h**6*(re**4+im**2*den**2+den**4)/17), s, u, v)
    assert p.degree(s) <= 6 and p.degree(u) <= 8 and p.degree(v) <= 8
    return trials


def ranks():
    # 穷举八个位置的全部相对次序。第一个坐标的段长为三，第二个为二。
    total = 0
    n = 8
    for perm in permutations(range(n)):
        inv = sum(perm[i] > perm[j] for j in range(n) for i in range(j))
        assert sum(abs(i-w) for i, w in enumerate(perm)) <= 2*inv
        outside = sum(abs(i//2-w//2) > 1 for i, w in enumerate(perm))
        assert outside*2 <= 2*inv
        blocks = {0:0}
        for j in range(1, n+1):
            blocks[j] = 1+min(blocks[i] for i in range(j)
                              if list(perm[i:j]) in (sorted(perm[i:j]), sorted(perm[i:j], reverse=True)))
        cells = {(i//3, w//2) for i, w in enumerate(perm)}
        assert len(cells) <= 3+4*blocks[n]
        up, down = [], []
        for i, w in enumerate(perm):
            up.append(1+max([0]+[up[j] for j in range(i) if perm[j] < w]))
            down.append(1+max([0]+[down[j] for j in range(i) if perm[j] > w]))
        assert len(set(zip(up, down))) == n
        assert max(up)*max(down) >= n
        total += 1
    return total


def propagate():
    # 外部变换含超越参数，连线、交点和最后的标架归一全用符号恒等式。
    u = symbols("u")
    a = Matrix([[1, 2, u], [0, 1, 2*u], [0, 0, 1]])
    def build(cols):
        p, q, r, s = cols
        first = p.cross(q).cross(r.cross(s))
        second = p.cross(r).cross(q.cross(s))
        third = p.cross(s).cross(q.cross(r))
        return [w.applyfunc(expand) for w in (first, second, third)]
    points = [Matrix([x, y, 1]) for x, y in ((0, 0), (3, 1), (1, 4), (5, 6))]
    generated = build(points)
    moved = [a*x for x in points]
    images = build(moved)
    assert all((v-a*x).applyfunc(expand).is_zero_matrix for x, v in zip(generated, images))
    def frame(cols):
        mat = Matrix.hstack(*cols[:3])
        w = mat.inv()*cols[3]
        return (mat*Matrix.diag(*w)).inv()
    first, second = frame(points), frame(moved)
    assert (second*a-first).applyfunc(expand).is_zero_matrix
    assert Matrix.hstack(*generated).det() != 0
    return len(images)


if __name__ == "__main__":
    print("多轴次数与网格乘积", weighted_degrees(), "组。")
    print("有理节点与系数上界", interpolation(), "组，分式换元已核对。")
    print("名次块、逆序对及单调子序列", ranks(), "个排列。")
    print("不同坐标下求交并消去外部变换", propagate(), "个新标号。")
