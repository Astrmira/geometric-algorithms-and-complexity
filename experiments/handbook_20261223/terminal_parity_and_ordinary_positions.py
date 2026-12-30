"""笔记 2097 的整数区间证明及末层位置枚举。所有数值验证均向外取整。"""
from itertools import combinations
from math import comb

from critical_rotation_and_support_weights import (Interval, Jet, ONE, ZERO, dot, enclosed, inverse_midpoint,
                      log, mm, mv, number, root_data, decimal_string, SCALE)

CENTER = """
2.28217734602237411716248751789
4.758647586973236558732280747
1.48207775367232235145798215208
0.353247648286899740476768119417
0.123833776231837115321190408116
0.00310401210996401519901436928349
0.371021029773154791155850127578
"""


def equations(x, rho, w):
    tau, kap, t, b0, b1, b2, v = x
    a = [b0, b1, b2]
    mu = [rho * sum(a) + (1-rho) * s for s in a]
    u = v + dot(mu, a)
    y = [1 + u - 2*m for m in mu]
    costs = [log(z)/2 for z in y]
    p, h = log(u)/2-log(w)/4, log(v)/2-log(w)/4
    d = [s/(1-1/(tau*tau*tau)) for s in (ONE, 1/tau, 1/(tau*tau))]
    weights = [z*b/v for z, b in zip(y, a)]
    alpha = u*(1-sum(a))/v
    total = sum(d)
    eq = [total-kap*p] + [total-x-t-kap*yj for x, yj in zip(d, costs)]
    eq += [t+kap*h-tau, sum(weights)-1, h-alpha*p-dot(weights, costs)]
    return eq, (d, h, p, alpha, weights, y, u, mu)


def box_proof(rho, w):
    x = list(map(number, CENTER.split()))
    n = len(x)
    radius = number("1e-15")
    box = [Interval(z.lo-radius.hi, z.hi+radius.hi) for z in x]
    jets = [Jet(z, [ONE if i == j else ZERO for j in range(n)]) for i, z in enumerate(box)]
    jacobian = [e.d for e in equations(jets, rho, w)[0]]
    inv = inverse_midpoint(jacobian)
    error = mv(inv, equations(x, rho, w)[0])
    df = mm(inv, jacobian)
    norm = max(sum((e-int(i == j)).mag().hi for j, e in enumerate(row))
               for i, row in enumerate(df))
    shift = max(e.mag().hi for e in error)
    assert norm * 10**10 < SCALE
    assert shift * 10**17 < SCALE
    assert shift * 2 < radius.lo
    print("中心修正上界", decimal_string(shift), "导数无穷范数上界", decimal_string(norm))
    return box


def rates():
    beta = enclosed("1.94007526274942999305", "1.94007526274942999306")
    rho, w, p_star, h_star, v_star, _ = root_data(beta)
    box = box_proof(rho, w)
    d, h, p, alpha, weights, y, u, mu = equations(box, rho, w)[1]
    tau, kap, t, _, _, _, v = box
    r = 1-beta/3
    xi = 1+13*beta/12-(r*log(r)+(1-r)*log(1-r))/log(tau)
    print("无平方限制时的增长倍数", tau, "三重对数指数", xi)
    xi.inside("3.888861240964498", "3.888861240964500")
    kap.inside("4.75", "4.76")
    tau.inside("2.282177346022373", "2.282177346022376")
    t.inside("1.48", "1.49")
    v.inside("0.37", "0.38")
    h.inside("0.16", "0.18")
    p.inside("0.37", "0.38")
    alpha.inside("0.78", "0.79")
    f = [1+alpha-z for z in weights]
    for z in weights:
        z.inside("0.008", "0.69")
    for a, (l, b) in zip(f, (("1.09", "1.11"), ("1.47", "1.49"), ("1.77", "1.79"))):
        a.inside(l, b)
    p1, p2 = tau-f[0], (1+f[2])/tau
    p1.inside("1.179", "1.180")
    p2.inside("1.216", "1.217")
    print("三项估价", f, "左向量的末两项", p1, p2)
    end = number("0.16")*(1-1/(tau*tau*tau))
    end.inside("0.146", "0.15")
    (end*kap).inside("0.69", "0.70")
    (end*tau).inside("0.33", "0.34")
    for j in range(3):
        (p_star/3-end*d[j]).inside("0.24" if j == 2 else "0.10", "0.25")
    costs = [log((1+u/4-z)/yy)/2 for z, yy in zip(mu, y)]
    print("三种列序的平方额外成本", costs)
    costs[0].inside("0.00129", "0.00130")
    for k in [1, 2]:
        costs[k].negative()
    # 支撑势函数的选择损失。只对上一步未选首列的中列更新收费。
    assert 179*218 > 217*100 + 1000
    assert 216*9 > 1000


def subsets(n, weight):
    for idx in combinations(range(n), weight):
        yield sum(1 << j for j in idx)


def verify_marker(n, cutoff, weight):
    # 同时把向量按大底数写成标量，以便逐条测试原位、移后及两码。
    base = 8
    shift = [base**j for j in range(n)]
    def value(mask):
        return sum(h for j, h in enumerate(shift) if mask & (1 << j))
    vals = [value(i) for i in range(1 << n)]
    seen = set()
    c_set, sq_set, tail_c, tail_sq, left, right = [set() for _ in range(6)]
    for k in range(1, cutoff+1):
        for mask in subsets(n, k):
            w = 2*vals[mask]
            for i in range(n):
                if not mask & (1 << i):
                    continue
                x = 2*shift[i]
                for aux in subsets(n, weight):
                    if aux & (1 << i):
                        continue
                    a, b, z, c, t = x, x, w, x+vals[aux], x
                    code = b+c+z-a
                    assert code == code-a+t and code not in seen
                    seen.add(code)
                    left.add(w)
                    right.add(w-x)
                    c_set.add(c)
                    sq_set.add(2*c-t)
                    tail_c.add(c-x)
                    tail_sq.add(2*c-t-x)
    expected = sum(k*comb(n, k) for k in range(1, cutoff+1))*comb(n-1, weight)
    assert len(seen) == expected
    assert len(left) == sum(comb(n, k) for k in range(1, cutoff+1))
    assert len(right) == sum(comb(n, k) for k in range(cutoff))
    assert len(c_set) == n*comb(n-1, weight)
    assert len(sq_set) == comb(n, weight+1)
    assert len(tail_c) == len(tail_sq) == comb(n, weight)
    return expected


if __name__ == "__main__":
    rates()
    total = sum(verify_marker(n, max(1, n//3), n//2) for n in range(2, 11))
    print("末层奇偶编码核验通过，已逐条核对", total, "条记录。")
