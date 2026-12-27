"""核验五个单项标记、模降秩与固定首切点时的轮换参数。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import product

from optimal_gaussian_and_gram_shells import Box, equation, log, parameters


def coefficients():
    beta = Box("1.94007526274942999305", "1.94007526274942999306")
    t = Box("0.5414", "0.5415")
    for _ in range(40):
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
    tau = Q("2.28214")
    scale = Q("4.74702")
    free = Q("1.469595")
    gamma = Q("0.00000001")
    a = [Q(v) for v in ("0.35383374", "0.12275846", "0.00109905")]
    v = Q("0.37328016")
    mu = [(1-rho)*z+rho*sum(a) for z in a]
    u = v+sum(b*c for b, c in zip(a, mu))
    h = log(v)/2-log(w)/4
    p = log(u)/2-log(w)/4
    step = free+scale*(h-3*gamma)
    assert h.l > Q("0.17")
    total = tau/(tau-1)
    gaps = [total-scale*(p+3*gamma), step-tau]
    for j, b in enumerate(mu):
        gaps.append(3*u-4*b)
        cost = log(1+u-2*b)/2
        gaps.append(total-tau**-j/(1-tau**-3)-free-scale*(cost+3*gamma))
    assert min(x.l for x in gaps) > Q("0.000003")
    first = Q("0.16")*(1-tau**-3)
    assert first < Q("0.15")
    assert Q("0.69") < first*scale < Q("0.70")
    assert Q("0.33") < (first*step).l <= (first*step).h < Q("0.34")
    assert scale*tau < 12 and Q("1.4") < 1/(first*scale) < 3
    assert free < 2
    assert (p0/3-Q("0.16")).l > Q("0.10")
    size = p0/3-Q("0.16")/tau**2
    assert Q("0.24") < size.l <= size.h < Q("0.25")
    entropy = -l*log(l)-r*log(r)
    xi = 1+13*beta/12+entropy/log(tau)
    assert Q("3.8888768516") < xi.l <= xi.h < Q("3.8888768517")
    print("固定首切点的增长倍率取 2.28214。全部容量、平方和跨层间隔大于 0.000003。")
    print("无附加四重对数因子，三重对数幂次在 3.8888768516 与 3.8888768517 之间。")


def tags():
    comparisons = top = 0
    for p in (7, 17, 31, 43, 97, 127, 251, 257, 521):
        n = next(k for k in range(2, p) if k**5 >= p)
        assert 2*n <= p
        for a in sorted({1, 2, p//3, p//2, p-1}):
            words = {}
            for y in range(p):
                f = (a*y) % p
                f -= p if 3*y % 5 < 2 else 0
                q = [(y//n**j) % n for j in range(5)]
                assert sum(z*n**j for j, z in enumerate(q)) == y
                d = tuple((2*j+1)*p+a*z % p for j, z in enumerate(q))
                assert all(0 < r < t < 10*p for r, t in zip(d, d[1:]))
                words[y] = f, d
                for x, z in product((0, 1, p-1), q):
                    assert x-(a*z % p)-(x-a*z) % p in (-p, 0)
            for side in (0, 1):
                use = [words[y] for y in range(p) if 2*y//p == side]
                for j in range(5):
                    ct = Counter((f+d[j]) % p for f, d in use)
                    assert max(ct.values()) <= 2
                for _, root in use:
                    ct = Counter()
                    for f, row in use:
                        if row == root:
                            continue
                        lead = next(min(x, y) for x, y in zip(row, root) if x != y)
                        ct[f+lead] += 1
                        comparisons += 1
                    top = max(top, max(ct.values()))
    assert top <= 15
    print(f"五位标记共核对 {comparisons} 个有序比较，观察到的调整高度最大重数为 {top}，证明上界为 15。")


def drops():
    # 固定有理秩二的整数差列，在二元域上可能只剩一个或零个约束。
    count = Counter()
    vec = list(product(range(3), repeat=3))
    rows = list(product(range(2), repeat=3))
    for u, v in product(vec, repeat=2):
        if not any(u[i]*v[j] != u[j]*v[i] for i in range(3) for j in range(i)):
            continue
        relations = [(x, y) for x, y in ((1, 0), (0, 1), (1, 1))
                     if all((x*s+y*t) % 2 == 0 for s, t in zip(u, v))]
        rank = {0: 2, 1: 1, 3: 0}[len(relations)]
        hits = sum(not any(sum(x*y for x, y in zip(w, a)) % 2 for a in (u, v))
                   for w in rows)
        assert hits*2**rank == len(rows)
        for x, y in relations:
            left, right = (u, v) if x else (v, u)
            coef = y if x else x
            assert all((a-coef*b) % 2 == 0 for a, b in zip(left, right))
        count[rank] += 1
    assert min(count.values()) > 0 and len(count) == 3
    print(f"有理秩二的 {sum(count.values())} 个差矩阵中，模二降到秩一有 {count[1]} 个，降到零有 {count[0]} 个，逐项同余限制均成立。")


if __name__ == "__main__":
    coefficients()
    tags()
    drops()
