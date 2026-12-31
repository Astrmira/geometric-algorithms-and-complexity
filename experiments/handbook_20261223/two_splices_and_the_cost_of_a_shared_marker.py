"""复核单层两种拼接、分解余量、重抽后的投影数和压缩损失。"""
from collections import Counter
from itertools import product
from math import comb, log, isclose
from random import Random


def close(x, y):
    assert isclose(x, y, abs_tol=2e-10, rel_tol=2e-10), (x, y)


def check(records, modulus, weights):
    r = 0.35330824575019004
    n = len(records)
    mass = sum(weights)
    u, *ys = [tuple(a) for a in zip(*records)]

    def plus(*cols):
        return tuple(sum(row) % modulus for row in zip(*cols))

    def h(*cols):
        counts = Counter()
        for key, wgt in zip(zip(*cols), weights):
            counts[key] += wgt
        return log(mass) - sum(t * log(t) for t in counts.values()) / mass

    def card(*cols):
        return len(set(zip(*cols)))

    xs = [plus(u, y) for y in ys]
    b, w, f = plus(*ys), plus(u, *ys), plus(u, u, *ys)
    assert card(f) == n
    table = dict(zip(f, records))
    hu, s = h(u), h(f)
    x, y = sum(h(v) for v in xs), sum(h(v) for v in ys)
    d0, d1 = hu + y - s, x + y - 2*s
    iw, ib = hu + h(w) - s, hu + h(b) - s
    d = (1-2*r)*d0 + r*d1
    j = -hu - 2*s
    k = sum(h(w, v)-h(w) for v in ys) - s + h(w)
    ell = m = pp = rr = hits = 0
    for i in range(3):
        a, e = [t for t in range(3) if t != i]
        z = plus(u, ys[a], ys[e])
        q = tuple(zip(u, ys[a], ys[e]))
        p0 = h(xs[i])+h(z)-s
        r0 = h(ys[i])+h(q)-s
        d00 = hu+y-h(ys[i])-h(q)
        d10 = x+y-h(xs[i])-h(ys[i])-h(z)-h(q)
        close(d, r*p0+(1-r)*r0+(1-2*r)*d00+r*d10)
        assert min(d00, d10) > -1e-9
        pp += p0
        rr += r0
        j += h(q)
        ell += d10
        m += h(ys[i])+h(z)-h(w, ys[i])
        assert card(w, ys[a], ys[e]) == card(xs[i], ys[a], ys[e])
        assert card(w, ys[a], ys[e]) <= card(xs[i])*card(ys[a])*card(ys[e])
        if n != mass:
            continue
        support_x = set(zip(xs[i], z))
        support_y = set(zip(ys[i], q))
        keys = set()
        p = t = 0
        for l, v in product(range(n), repeat=2):
            first = (xs[i][l], z[v]) in support_x
            second = (ys[i][l], q[v]) in support_y
            p += first
            t += second
            if first and second:
                mid = (ys[i][l]+u[v]) % modulus
                key = (u[l], ys[a][l], ys[e][l], mid, ys[a][v], ys[e][v], ys[i][v])
                assert key not in keys and mid in xs[i]
                keys.add(key)
                output = (mid+u[l]+ys[a][v]+ys[e][v]) % modulus
                row = table[output]
                value = (row[0]+row[i+1]-u[l]) % modulus
                assert value == ys[i][l] and (mid-value) % modulus == u[v]
        assert p+t-n*n <= len(keys) <= card(u)*card(xs[i])*card(ys[i])*(card(ys[a])*card(ys[e]))**2
        assert p0+1e-10 >= -log(p/(n*n)) and r0+1e-10 >= -log(t/(n*n))
        hits += len(keys)
    close(3*d1-d0, pp+j+ell)
    close(2*d1+d0-2*iw, j+ell+k+m)
    close(rr, d0+j)
    assert min(j, k, ell, m) >= -1e-9
    t = 2*(1-2*r)/3
    c = (r-t)/3
    close(d-t*(iw+ib)-c*(pp+rr), t*(d0-ib)+t*(j+ell+k+m)/2+c*ell)
    return hits


def main():
    rng = Random(828001)
    hits = tables = 0
    for modulus in (2, 3, 4, 7, 17, 41, 73):
        for _ in range(40):
            data = {}
            for _ in range(3*modulus):
                row = tuple(rng.randrange(min(modulus, 11)) for _ in range(4))
                data[(sum(row)+row[0]) % modulus] = row
            rows = list(data.values())
            hits += check(rows, modulus, [1]*len(rows))
            check(rows, modulus, [rng.randint(2, 13) for _ in rows])
            tables += 1
    print(f"随机表 {tables} 份，均匀律和非均匀律的恒等式通过，双测试共同成功 {hits} 对次。")
    r = 1-1.94007526274943/3
    for p in (r, 0.37):
        lower = 4*(4-5*p)*log(2)/9
        cost = -p*log(p)-(1-p)*log(1-p)
        assert lower > cost
        print(f"参数 {p:.10f}，两列下限 {lower:.10f}，一列费用 {cost:.10f}。")
    for n in range(8, 501):
        k = round(r*(n+1))
        a = comb(n, k)
        b = comb(n, k-1)
        assert a*k == b*(n-k+1)
        value = log(n)+r*log(a)+(1-r)*log(b)-log(k*a)
        residual = value + r*log(r)+(1-r)*log(1-r)+log(1+1/n)
        assert -1e-10 < residual < 2/n**2
    print("截层例子逐项计数和二阶余量通过。")


if __name__ == "__main__":
    main()
