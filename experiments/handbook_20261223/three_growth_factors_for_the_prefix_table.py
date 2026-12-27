"""以向外取整的有理区间核验三套前缀参数和一般平面下界的幂次。"""
from fractions import Fraction as Q
from math import prod

from optimal_gaussian_and_gram_shells import Box, equation, log, parameters

# 列次序为倍率、切点尺度、区间尺度、三个回归系数及残差方差。
ROWS = [tuple(map(Q, line.split())) for line in (
    "2.28212358 4.7469827123 1.4695843033 0.35383591438 0.12275775195 0.00109661741 0.37327901426",
    "2.28220560 4.7586879278 1.4820884139 0.35324453965 0.12383609096 0.00310447932 0.37102271657",
    "2.28217529 4.7586384744 1.4820762911 0.35324867443 0.12383177899 0.00310530668 0.37102117694",
)]


def constants():
    """第 1766 篇的临界参数，保留根的双侧符号。"""
    beta = Box("1.94007526274942999305", "1.94007526274942999306")
    t = Box("0.5414", "0.5415")
    for _ in range(42):
        mid = Box((t.l+t.h)/2)
        val = equation(beta, mid)
        if val.l > 0:
            t = Box(t.l, mid.h)
        elif val.h < 0:
            t = Box(mid.l, t.h)
        else:
            break
    assert equation(beta, Box(t.l)).h < 0 < equation(beta, Box(t.h)).l
    l, r, _, _, _, _, _, rho, alpha, noise = parameters(beta, t)
    w = (1-rho).square()/3
    f = 3*(1+2*rho)
    u0 = noise+f*alpha.square()
    p0 = log(u0)/2-log(w)/4
    v0 = 2*p0/3-log(1+u0-2*f*alpha/3)/2
    assert Q("0.39") < v0.l <= v0.h < Q("0.4")
    assert (3*u0-4*f*alpha/3).l > 0
    assert (log(noise)/2-log(w)/4).l > Q("0.16")
    return beta, -l*log(l)-r*log(r), rho, w, p0


def verify():
    beta, entropy, rho, w, p0 = constants()
    gamma, delta = Q(1, 10**12), Q(1, 10**10)
    cycle = prod(row[0] for row in ROWS)
    assert Q("2.2821681564")**3 < cycle < Q("2.2821681565")**3
    end = Q("0.16")*(1-1/cycle)
    assert end < Q("0.15")
    for i, (rate, scale, free, *coeff) in enumerate(ROWS):
        v = coeff.pop()
        mu = [(1-rho)*z+rho*sum(coeff) for z in coeff]
        u = v+sum(b*c for b, c in zip(coeff, mu))
        h = log(v)/2-log(w)/4
        p = log(u)/2-log(w)/4
        assert h.l > Q("0.16")
        history = [cycle/(cycle-1)]
        for j in range(1, 3):
            history.append(history[-1]/ROWS[(i-j) % 3][0])
        step = free+scale*(h-3*gamma)
        gaps = [sum(history)-scale*(p+3*gamma), step-rate, 3*u-4*mu[i]]
        for j in range(3):
            cost = log(1+u-2*mu[j])/2
            gaps.append(sum(history)-history[j]-free-scale*(cost+3*gamma))
        assert min(x.l for x in gaps) > delta
        assert 0 < free < 2 and 2 < rate < Q("2.29")
        assert 1 < scale < 12/Q("2.29")
        assert Q("1.4") < rate*ROWS[(i+1) % 3][1]/scale < 3
        if i:
            # 两层若对最新列强加平方约束，都会失败。
            assert (3*u-4*mu[0]).h < -Q("0.007")
        else:
            assert Q("0.69") < end*scale < Q("0.70")
            assert Q("1.4") < 1/(end*scale) < 3
            assert Q("0.33") < (end*step).l <= (end*step).h < Q("0.34")
            sizes = [p0/3-end*t for t in history]
            assert sizes[0].l > Q("0.10")
            assert Q("0.24") < sizes[-1].l <= sizes[-1].h < Q("0.25")
        print("轮换相位", i, "的四项容量、平方和下一层增长余量均大于十的负十次方。")
    xi = 1+13*beta/12+3*entropy/log(cycle)
    assert Q("3.8888650821") < xi.l <= xi.h < Q("3.8888650822")
    print("三层倍率的几何平均值在 2.2821681564 与 2.2821681565 之间。")
    print("一般平面下界的三重对数幂次在 3.8888650821 与 3.8888650822 之间。")


if __name__ == "__main__":
    verify()
