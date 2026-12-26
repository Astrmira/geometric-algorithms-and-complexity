"""用有理数核对球质量递推、球壳端点以及按行和线束删冲突的条件概率。"""

from fractions import Fraction as Q
from random import Random


def verify_powers():
    p = Q(333333, 500000)
    rho = (1-p)/p
    sigma = 1-rho
    u, delta = Q('0.25002'), Q('0.12331')
    beta, eta = Q('1.00001'), Q('0.5001')
    a, b = Q(151, 100), Q(19, 100)
    floor, s0 = Q('0.00001'), Q('0.0001')
    assert a+b == Q(17, 10)
    assert rho < Q('0.500002') < eta
    assert u > rho**2 and sigma*beta > rho and 2-beta > rho
    assert u**151 < Q('0.12330')**100 < delta**100
    assert beta**151*eta**19 < Q('0.87666')**100 < (1-delta)**100
    assert eta*s0 > floor*beta
    assert 2*(beta-1) < (1-eta)*s0
    assert max(1-delta, delta) < Q('0.95')

    v, w = Q('0.75010'), Q('0.50016')
    mid = (v+w)/2
    inc = (v-mid)/1024
    bonus = Q('0.0001')
    assert w > rho+s0 and 2*v > 3*rho+s0 and v > rho+s0
    assert v**151 < Q('0.64779')**100
    assert w**151 < Q('0.35129')**100
    assert Q('0.64779')+Q('0.35129') < Q('0.9991')
    assert mid**151 < (Q('0.4999')-bonus)**100
    assert a*inc < Q('0.0002')
    assert 2*Q('0.4999') < 1
    return v, w, mid, inc, bonus


def upper_power(t):
    # 向上取到百万分之一，整数幂比较不使用浮点对数。
    lo, hi = 0, 10**6
    value = t.numerator**151*10**600
    den = t.denominator**151
    while lo+1 < hi:
        mid = (lo+hi)//2
        if mid**100*den >= value:
            hi = mid
        else:
            lo = mid
    assert lo**100*den < value <= hi**100*den
    return Q(hi, 10**6)


def annuli():
    v, w, mid, inc, bonus = verify_powers()
    values = [mid+i*inc for i in range(1025)]
    assert values[-1] == v
    worst = max(upper_power(right)+upper_power(v+w-left)+2*bonus
                for left, right in zip(values, values[1:]))
    assert worst < 1
    print("核对换边和抽样指数，1024 个球壳的成对半径指数和至多", worst)


def local_sampling():
    rng = Random(1724)
    count = 0
    for _ in range(300):
        # 在指定关联对已抽中的条件下，两侧其余邻标互相独立。
        survival = Q(1)
        for _ in range(2):
            raw = [rng.randint(0, 30) for _ in range(rng.randint(1, 16))]
            scale = max(1, max(raw), Q(sum(raw), 2))
            weights = [Q(x)/scale for x in raw]
            assert max(weights) <= 1 and sum(weights) <= 2
            for w in weights:
                survival *= 1-w/16
        assert survival >= Q(3, 4)
        count += 1
    print("核对两侧局部冲突的条件保留概率", count, "组，精度幂 17/10")


if __name__ == "__main__":
    annuli()
    local_sampling()
