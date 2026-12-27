"""用两个概率三角形的网格和弦误差核验三类删项的标量主元界。"""
from fractions import Fraction as Q
from functools import lru_cache
from math import ceil

SCALE = 10**12
BETA = (Q("1.94007"), Q("1.94008"))
N = 16

# 表中每行依次给出前两个指标与第三个指标对两项分母的分配。
ROWS = (
    ((246, 14, 0, 0, 143, 58, 71, 10), (201, 38, 0, 0, 115, 35, 52, 92)),
    ((103, 120, 0, 55, 91, 155, 0, 0), (69, 113, 102, 0, 0, 232, 0, 0)),
    ((174, 25, 91, 4, 174, 25, 91, 4), (101, 36, 0, 0, 101, 36, 0, 0)),
)


def series(x):
    """在一至二上用整数向下截断，返回自然对数乘放大倍数的下界。"""
    assert 1 <= x <= 2
    t = (x-1)/(x+1)
    u, v = t.numerator, t.denominator
    a, b = u, v
    total = 0
    for j in range(15):
        total += (2*SCALE*a)//((2*j+1)*b)
        a *= u*u
        b *= v*v
    return total


LOG2 = series(Q(2))
assert 2*SCALE*Q(1, 3)**31/(31*(1-Q(1, 9))) < 1


@lru_cache(None)
def log_approx(x):
    """对数近似的绝对误差小于 10 的负九次方。"""
    assert x > 0
    k = x.numerator.bit_length()-x.denominator.bit_length()
    if x < Q(2)**k:
        k -= 1
    assert abs(k) <= 50
    return Q(series(x / Q(2)**k)+k*LOG2, SCALE)


@lru_cache(None)
def zeta(x):
    assert 0 <= x <= 2
    return x*log_approx(x) if x else Q(0)


def reference(beta):
    """各原位权 18、各移后权 24、平移权 28，统一除以 100。"""
    r = 1-beta/3
    k = 5*beta/6-1
    a, b, d = Q(".18"), Q(".24"), Q(".28")
    h = a+b
    det = h**3*(1-3*b*b/h)
    det1 = 3*h**2
    return (3*r*log_approx(a)+beta*log_approx(b)+2*r*log_approx(d)
            -log_approx(det)+k*log_approx(det1))


def penalty():
    """在全参数区间比较分段对数上界。"""
    r0, r1 = 1-BETA[1]/3, 1-BETA[0]/3
    # (1-r) 乘对数项，分别取给出下界的端点。
    cost = (1-r1)*log_approx(Q(".9")/(1-r0))
    assert cost > Q(".213")
    assert (r1-Q(".19"))*log_approx(10*r1) < cost-Q(".005")


def correction(x):
    """第一个小区间取零端点的精确型上界，其余用二阶导数。"""
    i = int(N*x)
    return Q(37, 100*N) if i <= 1 else Q(1, 8*N*(i-1))


def grid_value(mode, branch, beta, special, x, y):
    r, k = 1-beta/3, 5*beta/6-1
    delta = r if branch else Q(".19")
    p, u = k-delta, 1-delta
    a, b, g, h, e, f, i, j = [Q(t, 1000) for t in ROWS[mode][branch]]
    if mode == 2 and branch:
        h = j = r/2
    if special:
        z0, z1 = e*(1-x)+f*(1-y), i*(1-x)+j*(1-y)
    else:
        z0, z1 = a*(1-x)+b*(1-y), g*(1-x)+h*(1-y)
    size = p*(1-x)+delta*(1-y)
    s = size-z0-z1
    q = beta/3-size-(delta*y if mode == 0 and not special else 0)
    v = r-z0-z1-(delta*y if mode == 1 and special else 0)
    if mode == 0 and not special or mode == 1 and special:
        assert z1 == 0
    val = (-p*zeta(x)-delta*zeta(y)+zeta(z0)+zeta(z1)+zeta(s)
           +zeta(q)+zeta(v)-zeta(q+v))
    if special:
        d0 = u-a*(1+x)-b*(1+y)-z0
        d1 = delta-g*(1+x)-h*(1+y)-z1
        sd = 2*r-d0-d1
        if mode == 2:
            assert d1 == 0
        val += zeta(d0)+zeta(d1)+zeta(sd)-reference(beta)
        # 以下三项合用全区间常数。远段的两个相反项已经消去。
        if branch:
            val -= zeta(BETA[0]/3)
        else:
            val += -zeta(u)-zeta(delta)+delta*log_approx(1-BETA[0]/3)
        val -= zeta(BETA[0]-1)
    val += p*correction(x)+delta*correction(y)
    # 每格至多二十个对数，每项的系数绝对值不超过四。
    return ceil(SCALE*(val+Q(1, 10**7)))


def bound(mode, branch, beta):
    z = [Q(i, N) for i in range(N+1)]
    a, b = [[[grid_value(mode, branch, beta, sp, x, y) for y in z] for x in z]
            for sp in [False, True]]
    pairs = [(i, j, N-i-j) for i in range(N+1) for j in range(N+1-i)]
    assert len(pairs) == (N+1)*(N+2)//2
    return max(a[i][u]+a[j][v]+b[k][w] for i, j, k in pairs for u, v, w in pairs)


def main():
    penalty()
    caps = ((-11, 23), (-50, 180), (-65, -105))
    names = ("两个原位", "单个移后", "平移本身")
    for mode in range(3):
        result = []
        for branch in range(2):
            value = max(bound(mode, branch, beta) for beta in BETA)
            assert value < caps[mode][branch]*SCALE//1000, value
            result.append(ceil(Q(value*10000, SCALE)))
        print(names[mode], "两段含插值误差上界的万分数", *result)
    print("每种删项与分段各核对两个参数端点，每端点穷举 23409 对概率格点。")


if __name__ == "__main__":
    main()
