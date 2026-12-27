"""用有理区间和小规模穷举核对高斯前缀、上三角投影、末层进位及新增指数。"""
from fractions import Fraction as Q
from itertools import product

from optimal_gaussian_and_gram_shells import Box, equation, log, parameters


def rates():
    beta = Box("1.94007526274942999305", "1.94007526274942999306")
    t = Box("0.5414", "0.5415")
    for _ in range(46):
        mid = Box((t.l+t.h)/2)
        e = equation(beta, mid)
        if e.l > 0:
            t = Box(t.l, mid.h)
        elif e.h < 0:
            t = Box(mid.l, t.h)
        else:
            break
    assert equation(beta, Box(t.l)).h < 0 < equation(beta, Box(t.h)).l
    l, r, _, _, _, _, _, rho, alpha, z = parameters(beta, t)
    w = (1-rho).square()/3
    f = 3*(1+2*rho)
    full = log(z+f*alpha.square())/2-log(w)/4
    tau, slow = Q(57, 25), Q(3, 2)
    gamma = Q(1, 10**6)
    v = Q(3, 8)
    a = [Q(x, 1000) for x in (356, 123, 2)]
    mu = [(1-rho)*x+rho*sum(a) for x in a]
    u = v+sum(x*y for x, y in zip(a, mu))
    h = log(v)/2-log(w)/4
    p = log(u)/2-log(w)/4
    assert Q("0.17") < h.l
    mult = Q("4.7")
    first = Q("0.16")*(1-tau**-3)
    g = Q("1.466")+mult*(h-3*gamma)
    assert Q("2.281") < g.l <= g.h < Q("2.282")
    assert Q("0.33") < (first*g).l <= (first*g).h < Q("0.34")
    assert Q("0.6885") < mult*first < Q("0.6886") < Q("0.70")
    assert (full/3-Q("0.16")).l > Q("0.10")
    largest = full/3-Q("0.16")/tau**2
    assert Q("0.24") < largest.l <= largest.h < Q("0.25")
    assert slow/(slow-1)-1/(1-slow**-3) > Q("1.53") > slow
    total = tau/(tau-1)
    margins = [total-mult*(p+3*gamma)]
    for i, y in enumerate(mu):
        margins.append(3*u-4*y)
        cost = log(1+u-2*y)/2
        margins.append(total-tau**-i/(1-tau**-3)-Q("1.466")-mult*(cost+3*gamma))
    assert min(x.l for x in margins) > Q("0.001")
    assert (log(3)/4-log(2)/2).h < -Q("0.04")
    entropy = -l*log(l)-r*log(r)
    check = entropy+log(r)+l*log(l/r)
    assert check.l <= 0 <= check.h
    two = 1+13*beta/12+entropy/log(tau)
    three = 3+entropy*(1/log(slow)-1/log(tau))
    assert Q("3.8897728376") < two.l <= two.h < Q("3.8897728377")
    assert Q("3.8137668390") < three.l <= three.h < Q("3.8137668391")
    print("各槽、平方及负号容量间隔均超过 0.001，前缀平移倍率介于 2.281 与 2.282。")
    print("三重对数幂次介于 3.8897728376 与 3.8897728377，下一重幂次介于 3.8137668390 与 3.8137668391。")


def triangular():
    # 三个标量块，按整张上三角矩阵穷举，两列之差允许秩降。
    p = 3
    words = list(product(range(2), repeat=3))
    hashes = []
    for a, b, c, d, e, f in product(range(p), repeat=6):
        hashes.append({w: ((a*x+b*y+c*z) % p, (d*y+e*z) % p, (f*z) % p)
                       for w in words for x, y, z in [w]})
    profiles = set()
    for w, v in product(words, repeat=2):
        h = max([i+1 for i in range(3) if w[i] or v[i]]+[0])
        k = max([i+1 for i in range(3) for j in range(i+1, 3)
                 if w[i]*v[j] != w[j]*v[i]]+[0])
        profiles.add((k, h))
        count = sum(not any(a[w]+a[v]) for a in hashes)
        assert count*p**(k+h) == len(hashes)
    assert len(profiles) == 7
    cases = 0
    for h in range(1, 4):
        choices = [w for w in words if not any(w[h:])]
        for w, v in product(choices, repeat=2):
            k = max([i+1 for i in range(h) if w[i] != v[i]]+[0])
            # 两个像相同时，恰有一个共同目标。
            count = sum(a[w] == a[v] and not any(a[w][h:]) for a in hashes)
            assert count*p**(k+h) == len(hashes)*p**h
            cases += 1
    print(f"穷举 {len(hashes)} 个上三角投影、{len(profiles)} 种后缀秩分布及 {cases} 对前缀平移，通过联合概率核验。")


def carries():
    # 同一向量码经逐槽取模可能得到不同的整数和，固定进位后差别消失。
    p = 5
    changed = [False, False]
    for weight in range(1, p):
        values = [{}, {}]
        for a, b, c, z, t in product(range(5), repeat=5):
            f = b+c+z-a
            u, v, w, x, y = (i*weight % p for i in (a, b, c, z, t))
            g = v+w+x-u
            for j, (raw, rep) in enumerate(((f, g), (f-a+t, g-u+y))):
                assert (raw*weight-rep) % p == 0
                table = values[j].setdefault(raw, {})
                carry = rep//p
                assert -2 <= carry <= 3
                assert table.setdefault(carry, rep) == rep
                changed[j] |= len(table) > 1
    assert all(changed)
    print("两码均出现逐槽取模导致的整数差异，固定进位后同码整数值唯一。")


if __name__ == "__main__":
    rates()
    triangular()
    carries()
