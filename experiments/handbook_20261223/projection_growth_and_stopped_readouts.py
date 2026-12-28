"""手册第二问 1911 至 1915。核对投影、逆序基、停读次数和相位。"""
from fractions import Fraction as Q
from itertools import combinations_with_replacement
from math import ceil, log, pi, sqrt

import numpy as np


def evaluation(z, d):
    """按总次数枚举，各单项式恰出现一次。"""
    n, s = z.shape
    columns = [np.ones(n, dtype=np.complex128)]
    for j in range(1, d+1):
        for u in combinations_with_replacement(range(s), j):
            columns.append(z[:, u].prod(axis=1))
    return np.stack(columns, axis=1)


def ridge(z, d):
    """对照两种等价公式，分别在行空间和列空间计算。"""
    phi = evaluation(z, d)
    h = phi @ phi.conj().T
    v = phi.conj().T @ phi
    k = np.linalg.solve(np.eye(len(h))+h, h)
    alt = phi @ np.linalg.solve(np.eye(len(v))+v, phi.conj().T)
    assert np.max(np.abs(k-alt)) < 1e-10
    return k


def positive(q):
    assert np.max(np.abs(q-q.conj().T)) < 1e-9
    assert np.linalg.eigvalsh(q)[0] >= -1e-9


def log_volume(q):
    sign, value = np.linalg.slogdet(q)
    assert abs(1-sign) < 1e-8
    return value


def growth():
    """复单位圆上的翻位配对，允许更早读数有极小误差。"""
    n, D = 4, 3
    vertices = 1 << n
    count = vertices * n
    z = np.array([[(-1 if p >> j & 1 else 1)*(1j)**j
                   for j in range(n)] for p in range(vertices)], dtype=complex)
    ends = np.repeat(z, n, axis=0)
    noise = (2*count)**(-D-5)
    for f in range(count):
        ends[f] *= np.exp(1j*noise*(f//n)/vertices)
    checks = increments = 0
    for i in range(n):
        old = [ridge(ends[:, :i], d) for d in range(D+1)]
        new = [ridge(ends[:, :i+1], d) for d in range(D+1)]
        for d in range(1, D+1):
            positive(new[d]-old[d])
            positive(new[d]-new[d-1])
        for p in range(vertices):
            if p >> i & 1:
                continue
            f, g = n*p+i, n*(p ^ (1 << i))+i
            if i:
                assert 0 < np.max(np.abs(ends[f, :i]-ends[g, :i])) <= noise
            d = next(j for j in range(1, D+1) if
                     old[j-1][f, f].real >= (count+1)**(-1/D)*old[j][f, f].real)
            v = np.zeros(count)
            v[f], v[g] = 1, -1
            delta = new[d]-old[d]
            assert (v @ delta @ v).real >= 0.5*old[d-1][f, f].real-1e-10
            a = max((f, g), key=lambda r: delta[r, r].real/old[d][r, r].real)
            b = slice(n*(a//n), n*(a//n+1))
            before = np.eye(n)+(count+1)*old[d][b, b]
            after = np.eye(n)+(count+1)*new[d][b, b]
            assert log_volume(after)-log_volume(before) >= (
                log((after[a % n, a % n]/before[a % n, a % n]).real)-1e-10)
            checks += 1
            increments += int(delta[a, a].real > 1e-10)
    return checks, increments


def deletion():
    """按截止时刻倒序取幂基，检验非基行、删行与行列式损耗。"""
    rng = np.random.default_rng(1913)
    comparisons = dropped = retained = 0
    for n in (7, 11, 15):
        s = np.linspace(-1, 1, n)
        order = rng.permutation(n)
        pars = s[order]
        coeff = rng.uniform(-0.3, 0.3, (n, 2))
        z = np.column_stack([a+b*pars for a, b in coeff])
        for d in (1, 2, 3):
            basis = np.vander(pars, d+1, increasing=True)
            lam = 1/((n+1)*np.max(np.linalg.norm(basis, axis=1))**2)
            def state(i, k):
                w = basis[i:]
                ix = slice(max(0, len(w)-d-1), len(w))
                rows = w[ix]
                return rows, lam*(rows @ rows.T)+k[ix, ix]
            for i in range(n):
                before = ridge(z[i:, :i], d)
                after = ridge(z[i:, :i+1], d)
                w, u = state(i, before)
                _, v = state(i, after)
                a = np.linalg.lstsq(w.T, basis[i], rcond=None)[0]
                assert np.max(np.abs(a @ w-basis[i])) < 1e-8
                direct = before[0, 0]+lam*(basis[i] @ basis[i])
                assert abs(a @ u @ a - direct) < 1e-8
                ratio = (a @ v @ a)/(a @ u @ a)
                assert log_volume(v)-log_volume(u) >= log(ratio.real)-1e-7
                comparisons += 1
                if n-i == 1:
                    post_vol = 0.
                else:
                    updated = ridge(z[i+1:, :i+1], d)
                    positive(updated-after[1:, 1:])
                    _, reduced = state(i+1, updated)
                    post_vol = log_volume(reduced)
                lost = int(n-i <= d+1)
                dropped += lost
                retained += 1-lost
                assert post_vol + lost*log(2) >= log_volume(v)-1e-7
    return comparisons, dropped, retained


def chebyshev(x, k):
    """用有理数递推，避免在区间外用浮点指数。"""
    u, v = Q(1), x
    for _ in range(k):
        u, v = v, 2*x*v-u
    return u


def cutoff():
    """取不同规模，检查每一对的旧读数与截止读数。"""
    total = tail = 0
    for m in (5, 11, 17, 23):
        k = ceil(5*sqrt(m)*log(2*m)**2)
        limit = Q(1, (4*m*m)**6)
        for i in range(1, m+1):
            if i <= m-2:
                def t(j):
                    return chebyshev(Q(2*j-i-1-m, m-i-1), k)
                base = t(i)
                assert base
                for j in range(1, m+1):
                    x = abs(t(j)/base)
                    if j < i:
                        assert x > 1
                        tail += 1
                    elif j == i:
                        assert x == 1
                    else:
                        assert x < limit
            total += m
        assert len({(u, (u+j) % m) for u in range(m)
                    for j in range(1, m+1)}) == m*m
    return total, tail


def phases():
    """相位平均用积分恒等式核对，另复算固定网格上的共用频率。"""
    rng = np.random.default_rng(1915)
    count = 0
    for _ in range(64):
        gap = rng.uniform(1/32, 0.81, 83)
        avg = (np.exp(201j*gap)-np.exp(1j*gap))/(200j*gap)
        assert np.all(np.abs(avg) < .32)
        assert np.all(2-2*avg.real > 1.36)
        freq = np.arange(1, 202)
        k = np.abs(np.exp(1j*freq[:, None]*gap)-1)
        ix = int(np.argmax((k >= .5).sum(axis=1)))
        assert (k[ix] >= .5).mean() > .25
        x, u, s = rng.uniform(-1, 1, (3, len(gap)))
        y = rng.uniform(-1, 1, len(gap))
        z = y-(x-u)*s-gap
        ph = np.exp(2j*pi*rng.uniform(size=len(gap)))
        a = ph*np.exp(1j*freq[ix]*(x*s-y))
        b = ph*np.exp(1j*freq[ix]*(u*s-z))
        assert np.allclose(np.abs(a-b), k[ix], atol=1e-10, rtol=0)
        count += len(gap)
    return count


if __name__ == "__main__":
    c, jumps = growth()
    print(f"核对 {c} 对复读数，检出 {jumps} 次投影对角元增长。")
    c, b, r = deletion()
    print(f"核对 {c} 次主子矩阵更新，删除基行 {b} 条，非基行 {r} 条。")
    c, old = cutoff()
    print(f"循环配对 {c} 对，核对已截止处读数模超过一的取值 {old} 次。")
    print(f"相位平均、共用频率及行公共因子核对 {phases()} 对。")
    assert (1-Q(8, 32)-Q(4, 8))/(2-Q(1, 8)) == Q(2, 15)
