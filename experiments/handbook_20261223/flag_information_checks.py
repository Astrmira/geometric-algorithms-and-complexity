"""手册第二问 1855 至 1858。核对观测的对数费用、后验清理与逐层传播。"""
from fractions import Fraction as F
from math import log, sqrt, isclose
from itertools import product


def close(a, b):
    assert isclose(a, b, rel_tol=1e-10, abs_tol=1e-12), (a, b)


def divergence(p, q):
    return sum(a*log(a/b) for a, b in zip(p, q) if a)


def marginal(p, side):
    return [sum(t for j, t in enumerate(p) if divmod(j, 3)[side] == v)
            for v in range(3)]


def potential(p):
    def part(q):
        return sum(a*log(a) for a in q if a)
    return part(marginal(p, 0)) + part(marginal(p, 1)) - 1.5*part(p)


def binary_update(p, yes):
    # 分别核对两个边缘的更新、似然增量及势的条件漂移。
    law = sum(a*b for a, b in zip(p, yes))
    assert 0 < law < 1
    gain = change = 0.0
    answers = []
    for probs, rate in ((yes, law), ([1-x for x in yes], 1-law)):
        post = [a*b/rate for a, b in zip(p, probs)]
        close(sum(post), 1)
        answers.append(post)
        edge = divergence(post, p)
        gain += rate*edge
        change += rate*(potential(post)-potential(p))
        drift = sum(divergence(marginal(post, s), marginal(p, s))
                    for s in (0, 1))-1.5*edge
        close(drift, potential(post)-potential(p)-sum(
            (a-b)*log(marginal(p, 0)[j//3]*marginal(p, 1)[j%3]/b**1.5)
            for j, (a, b) in enumerate(zip(post, p)) if b))
    for a, b, c in zip(p, *answers):
        close(a, law*b+(1-law)*c)
    return gain, change


def ordinary():
    # 用有向三角形的六面旗核对给定点、行、旗的三个增益。
    vec = [(1.0, 0.0), (-0.5, sqrt(3)/2), (-0.5, -sqrt(3)/2)]
    p = [float(i != j)/6 for i, j in product(range(3), repeat=2)]
    signals = [[(a-b)/sqrt(3) for a, b in zip(u, v)]
               for u, v in product(vec, repeat=2)]
    for left, right in ((0, 1), (1, 0)):
        for t in range(3):
            avg = [sum(x[k]/2 for j, x in enumerate(signals)
                       if divmod(j, 3)[left] == t and divmod(j, 3)[right] != t)
                   for k in range(2)]
            close(sum(a*a for a in avg), 0.75)
    for n in range(4, 100):
        delta = 1/n
        q = delta**2/4
        gains = [binary_update(p, [(1+delta*x[k])/2 for x in signals])
                 for k in range(2)]
        assert abs(sum(x[0] for x in gains)/2-q) < delta**4
        assert abs(sum(x[1] for x in gains)/2) < delta**4
        for a, b in product(signals, repeat=2):
            law = [(1+z*delta*t)/4 for t in a for z in (-1, 1)]
            guess = [(1+z*delta*t)/4 for t in b for z in (-1, 1)]
            assert divergence(law, guess) <= 4*q*sum(
                (x-y)**2 for x, y in zip(a, b))+1e-14


def extra():
    total = 0
    for j in range(8, 18):
        a = 2.0**(-j)
        p = [a, 0, 0, 0, 0.3, 0, 0, 0, 0.7-a]
        cost, gain = binary_update(p, [1]+[0]*8)
        close(cost, -a*log(a)-(1-a)*log(1-a))
        close(gain, 0.5*cost)
        for k in range(5, 12):
            sigma = 2.0**(-k)
            if a > 4*(a*a)**(2/3-sigma):
                assert a*log(1/(a*a))-1.5*cost >= sigma*cost
                total += 1
            alpha = sigma/32
            f = [sigma/10, 1, sigma/10]
            yes = [alpha*u*v for u, v in product(f, repeat=2)]
            mean = sum(x*y/alpha for x, y in zip(p, yes))
            bound = sum(x*y**1.5 for x, y in zip(marginal(p, 0), f))**(4/3)
            assert mean > bound+sigma/2
            _, drift = binary_update(p, yes)
            assert drift > sigma**2/100
    assert total
    return total


def propagation():
    for e in (F(1, 10), F(1, 2), F(9, 10)):
        cap = e/1000
        assert e-cap > e/2
        assert -e+2*e/5 < -cap
        assert 3*cap/10 < cap
    for sigma in (F(1, 100), F(1, 1000), F(1, 10000)):
        assert F(1, 2) < 1/(F(2, 3)-sigma)-1 < F(3, 4)
        assert 4*(F(2, 3)-sigma) > 1+F(1, 8)
    # 检查已知邻居数的两段递推与矩形总质量的确定关系。
    for x, y in product(range(1, 51), repeat=2):
        u, v = F(x, 50), F(y, 50)
        if u**3 <= (u*v)**2:
            assert v*v >= u
        if (u/4)**8 <= (u*v)**5:
            assert v**5 >= u**3/4**8


if __name__ == "__main__":
    ordinary()
    total = extra()
    propagation()
    print("已核对三种对数增益、预测费用、两类校正的条件漂移和传播幂次。")
    print("小矩形严格违反的有限参数组数", total)
