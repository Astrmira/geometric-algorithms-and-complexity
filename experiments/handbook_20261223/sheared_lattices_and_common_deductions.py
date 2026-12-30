"""用有理数复算剪切格费用、子表比较、固定比例扣除与一次抽样递推。"""
from fractions import Fraction as F
from functools import cache
from itertools import combinations, product
from math import gcd, log

ZERO, FULL = (), (1, 0, 0, 1)
E, J, P, W = (1, 0), (0, 1), (1, -1), (2, -1)
SPACES = (ZERO, FULL) + tuple(
    (a, b) for a in range(4) for b in range(-4, 5)
    if gcd(a, b) == 1 and (a > 0 or b > 0)
) + ((4, -1),)
assert len(set(SPACES)) == len(SPACES)
TABLE = (E, J, P, (1, 2))
SAMPLES = [x for k in range(5) for x in combinations(TABLE, k)]
SCALE = 8


def join(a, b):
    return b if not a or a == b else a if not b else FULL


def meet(a, b):
    return b if a == FULL or a == b else a if b == FULL else ZERO


def height(u):
    """格体积的平方。"""
    return F(1 if u in (ZERO, FULL) else sum(x*x for x in u))


def cov(cols):
    return (sum(a*a for a, b in cols), sum(a*b for a, b in cols),
            sum(b*b for a, b in cols))


@cache
def proj(u):
    if u == ZERO:
        return (F(0), F(0), F(0))
    if u == FULL:
        return (F(1), F(0), F(1))
    a, b = u
    return tuple(z/height(u) for z in (a*a, a*b, b*b))


def volume(mat, v, scale):
    """先对 v 取正交补，再由迹和行列式算乘积。"""
    a, b, c = mat
    x, y, z = proj(v)
    return 1 + scale**2*(a*(1-x)-2*b*y+c*(1-z)) + (
        scale**4*(a*c-b*b) if not v else 0)


@cache
def obs(u, cols):
    return volume(cov(cols), u, SCALE)


@cache
def shear(u, v, scale):
    x, y, z = proj(u)
    return volume((x, 2*y, 4*z), v, scale)


@cache
def first(v, scale, credit):
    x, y, z = proj(v)
    rebate = height(W)**3 if credit and meet(v, W) == W else 1
    return height(v)**3 * (1+scale**2*(x+4*y+4*z))/rebate


@cache
def top(u, v, scale):
    return height(u)**3 * shear(u, v, scale)


@cache
def costs(scale, credit, half):
    """逐个固定上一级子空间，移去最低次后得到费用的四倍指数。"""
    power = 1 if half else 2
    return {u: min(top(u, v, scale)**2 * first(v, scale, credit)**power
                   for v in SPACES) for u in SPACES}


@cache
def rank(cols, scale, credit, half):
    return min(c * obs(u, cols)**2 for u, c in
               costs(scale, credit, half).items())


def subtable():
    count = 0
    for credit, old in ((False, 1), (True, 16)):
        new = old * SCALE
        assert min(first(v, old, credit) for v in SPACES) >= 1
        for y in SAMPLES:
            gain = rank(y, new, credit, False) / rank(y, old, credit, True)
            assert gain >= 1
            for z in SAMPLES:
                if set(z) <= set(y):
                    assert rank(z, new, credit, False) <= (
                        gain * rank(z, old, credit, False))**2
                    count += 1
        for scale in (old, new):
            for small in (False, True):
                for a, b in product(SAMPLES, repeat=2):
                    union = tuple(x for x in TABLE if x in a or x in b)
                    cap = tuple(x for x in a if x in b)
                    assert rank(a, scale, credit, small)*rank(
                        b, scale, credit, small) >= rank(
                        union, scale, credit, small)*rank(cap, scale, credit, small)
    return count


def angles():
    count = 0
    for u, v in product(SPACES, repeat=2):
        # 差列两端为标准基，读数之差为一。
        up, vp = join(u, P), join(v, P)
        q = int(up != u)
        d = obs(u, (P,))
        assert height(up) * SCALE**(2*q) <= height(u)*d
        for y in SAMPLES:
            assert obs(u, y+(P,)) >= d * obs(up, y)
        lhs = obs(vp, (E, E))
        rhs = SCALE**(2*q) * shear(u, v, SCALE)/shear(u, v, 1)
        # 本例截断式至多需要因子五。
        assert lhs <= 5 * rhs
        for z in (E, J):
            # 把观察与候选同时限制到单个站点。
            a, b = meet(u, z), meet(v, z)
            assert height(a)*obs(a, (z,)) <= height(u)*obs(u, (z,))
            assert height(a)*height(b)*shear(a, b, 1) <= (
                height(u)*height(v)*shear(u, v, 1))
        count += 1
    return count


def averages():
    cols = (E, J)
    yset = [a for k in range(3) for a in combinations(cols, k)]
    cnt = 0
    for t in (F(1, 8), F(1, 3), F(2, 3), F(1)):
        p = t/2
        expected = add = 0
        for y in yset:
            weight = float(t**len(y)*(1-t)**(2-len(y)))
            base = rank(y, SCALE, False, False)
            expected += weight * log(float(base))
            add += weight * float(1-(1-p)**2) * log(float(
                rank(y+(P,), SCALE, False, False)/base))
        # 这里用四倍对数，允许重复列和两端差列各付一份常数。
        assert add <= 2*float(p/t)*(1-float(t))*expected+32*float(p)*log(2)
        cnt += 1
    return cnt


def fixed():
    for c in (2, 3, 17, 251):
        expg = c**16
        assert (1+c*c)**3*(1+c**4)**3 < expg**2
        for n in (1, 2, 7, 19):
            for i in range(1, n+1):
                residual = 1+sum(F(1, expg**(4*(l-i))) for l in range(i, n+1))
                assert residual < 3
                assert (1+c*c)**(16*n) > expg**(2*n)


if __name__ == "__main__":
    n, m, k = angles(), subtable(), averages()
    fixed()
    print(f"投影与截断 {n} 组，子表比较 {m} 组，抽样 {k} 档，固定比例扣除通过。")
