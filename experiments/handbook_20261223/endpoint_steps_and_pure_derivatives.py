"""精确核对平移后的两端读数及不取末端混合偏导的分支。"""

from fractions import Fraction as Q
from math import comb
from itertools import product
from random import Random
from collections import Counter


def translate(coeff, u, v):
    out = Counter()
    for (a, b), c in coeff.items():
        for i, j in product(range(a+1), range(b+1)):
            out[i, j] += c*comb(a, i)*comb(b, j)*u**(a-i)*v**(b-j)
    return {k: v for k, v in out.items() if v}


def flip(coeff):
    return {(j, i): c for (i, j), c in coeff.items()}


def close(a, b, factor):
    return bool(a and b and abs(a) <= factor*abs(b) and abs(b) <= factor*abs(a))


def largest(terms, gap):
    terms = sorted(((abs(c), i) for i, c in terms.items() if c), reverse=True)
    if len(terms) >= 2 and terms[0][0] < gap*terms[1][0]:
        return -1
    return terms[0][1] if terms else None


def corner(data, pure, u, v, depth):
    h = 100*(depth+1)*2**depth
    gap = h**4
    pivot = {}
    high = max(abs(c*u**i*v**j) for (i, j), c in data.items())
    for j in range(depth+1):
        terms = {i: c*u**i for (i, k), c in data.items() if k == j}
        pivot[j] = largest(terms, gap)
        if pivot[j] == -1:
            return '起点两项可比'
    n = largest({j: c*(-v)**j for j, c in pure.items()}, gap)
    if n == -1:
        return '末端两项可比'
    assert n is not None
    matches = []
    for j in range(depth+1):
        c1 = sum(c*u**i for (i, k), c in data.items() if k == j)
        c2 = sum(c*comb(l, j)*(-v)**(l-j) for l, c in pure.items() if l >= j)
        assert c1 == c2
        i = pivot[j]
        if i is not None:
            assert close(c1, data[i, j]*u**i, Q(11, 10))
            large = abs(data[i, j]*u**i*v**j) >= high / h**2
            assert large == (j <= n)
            if large:
                matches.append((i, j))
        if j <= n:
            assert close(c1, comb(n, j)*pure[n]*(-v)**(n-j), Q(11, 10))
    assert len(matches) == n+1
    return n, matches


def classify(data, endpoint, u, v):
    d = max(sum(k) for k in data)
    b = {i: c for (i, j), c in endpoint.items() if not j}
    e = {j: c for (i, j), c in endpoint.items() if not i}
    first = corner(data, e, u, v, d)
    other = corner(flip(data), b, v, u, d)
    if isinstance(first, str):
        return first
    if isinstance(other, str):
        return other
    n, pairs = first
    m, reverse_pairs = other
    assert n == m and n > 0
    assert set(pairs) == {(j, i) for i, j in reverse_pairs}
    i, j = pairs[-1][0], reverse_pairs[-1][0]
    assert close(data[i, n]*u**i, e[n], 4)
    assert close(data[n, j]*v**j, b[n], 4)
    if i or j:
        return '最高项给出长度'
    assert close((u/v)**n, data[0, n]/data[n, 0], 8)
    assert close((u/v)**n, e[n]/b[n], 32)
    for i, j in pairs:
        if i+j != n:
            assert close(data[i, j]*u**i*v**j, e[n]*v**n, 4*2**d)
            return '排列偏离反对角线'
    return '两端同阶方向'


def signed_test(data, endpoint, u, v):
    d = max(sum(idx) for idx in data)
    l = 2**(10*d+18)
    scale = lambda c, i, j: c.get((i, j), Q(0))*u**i*v**j
    bounds = [max(abs(scale(c, i, n-i)) for c in (data, endpoint)
                  for i in range(n+1)) for n in range(d+1)]
    n = max(range(1, d+1), key=lambda j: l**j*bounds[j])
    t = bounds[n]
    assert t > 0 and bounds[n-1] <= (d+1)**2*l*t
    for order in (n-1, n):
        for i in range(order+1):
            j = order-i
            diff = scale(endpoint, i, j)-scale(data, i, j)
            if order == n-1:
                diff -= (i+1)*scale(data, i+1, j)+(j+1)*scale(data, i, j+1)
            assert abs(diff) <= (d+1)**2*2**d*t/l
    if bounds[n-1] <= t / (2**(4*d+8)):
        a = scale(data, 0, n)
        assert a
        for c in (data, endpoint):
            for i in range(n+1):
                assert abs(scale(c, i, n-i)-(-1)**i*comb(n, i)*a) <= abs(a)/4


def test_tables():
    cases = Counter()
    rng = Random(1977)
    for d in range(1, 7):
        for _ in range(80):
            data = {(i, j): Q(rng.randint(-3, 3))*2**rng.randint(0, 55)
                    for i in range(d+1) for j in range(d+1-i) if i+j}
            data = {k: c for k, c in data.items() if c}
            u, v = [Q(rng.choice((-1, 1)))*Q(2)**rng.randint(-45, 45) for j in range(2)]
            last = translate(data, u, v)
            if not last.get((0, 0)):
                continue
            if rng.randrange(2):
                data[0, 0] = -last[0, 0]/2
                last[0, 0] /= 2
            assert translate(last, -u, -v) == data
            assert Q(data.get((0, 0), 0))*last[0, 0] <= 0
            cases[classify(data, last, u, v)] += 1
            signed_test(data, last, u, v)
    # 抛物线两端对应极小法向偏差，检验两个纯方向的分支。
    for a in (50, 60, 90, 120):
        u = Q(1, 2**a)
        eta = u**4
        v = 2*u+u*u-2*eta
        data = {(0, 0): eta, (1, 0): Q(-2), (0, 1): Q(1), (2, 0): Q(-1)}
        last = translate(data, u, v)
        assert last[0, 0] == -eta
        assert classify(data, last, u, v) == '两端同阶方向'
        signed_test(data, last, u, v)
        cases['两端同阶方向'] += 1
    # 四次式的大项位置是一份含固定点的排列，商给出后还能读出长度。
    eps = Q(1, 2**90)
    data = {(0, 0): eps-eps**2, (0, 4): Q(1), (4, 0): Q(1), (1, 1): -4-eps,
            (2, 2): Q(6), (3, 3): Q(-4)}
    last = translate(data, Q(1), Q(1))
    assert last[0, 0] == -eps**2
    branch = classify(data, last, Q(1), Q(1))
    assert branch == '排列偏离反对角线'
    cases[branch] += 1
    data = {(0, 0): Q(1), (1, 1): -(1+eps)}
    last = translate(data, Q(1), Q(1))
    branch = classify(data, last, Q(1), Q(1))
    assert branch == '最高项给出长度'
    cases[branch] += 1
    for n in range(2, 7):
        data = {(n-i, i): Q(comb(n, i)*(-1)**i) for i in range(n+1)}
        data.update({(0, 0): eps**2, (1, 0): eps, (0, 1): -eps*(1+eps)})
        last = translate(data, Q(1), Q(1))
        assert (0, 0) not in last
        branch = classify(data, last, Q(1), Q(1))
        assert branch == '两端同阶方向'
        signed_test(data, last, Q(1), Q(1))
        cases[branch] += 1
    return cases


def substitution_test():
    # 两个输出坐标的自由方向与两列线性部分固定，检查平移消去仿射常数。
    count = 0
    for s, t, c, d, z in product(range(-2, 3), repeat=5):
        y = (c+2*z+3*s+t, d-z+s+2*t)
        assert (c+3*s+t, d+s+2*t) == (y[0]-2*z, y[1]+z)
        count += 1
    for d, k, target in ((10, 3, 7), (12, 4, 9), (15, 5, 11), (18, 6, 13)):
        t = d-k
        assert max(Q(d, 2), t, 2*k-3, k+(t+2)//2) == target
        assert all(h+(d+2-h)//2 <= target for h in range(k+1))
    return count


if __name__ == '__main__':
    counts = test_tables()
    print('两端平移和纯偏导已核对', sum(counts.values()), '组，其中同阶方向',
          counts['两端同阶方向'], '组。末端去掉平移常数已核对', substitution_test(), '组。')
