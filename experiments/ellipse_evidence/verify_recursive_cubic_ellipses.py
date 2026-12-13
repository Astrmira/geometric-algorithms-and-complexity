"""用全轴三次式和真实椭圆逐项复核 38jl、38jm。

所有运算均在有理数上。可选的 gmpy2 只用于加速。
默认用有限的非平凡递归检查整表，包括所有假项。
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
from functools import cache
from itertools import combinations
from typing import NamedTuple

try:
    from gmpy2 import mpq as Q
except ImportError:
    from fractions import Fraction as Q


class Column(NamedTuple):
    b: Q
    a: Q
    c: Q

    def q(self, x: Q) -> Q:
        return self.b - x * (self.a + x * self.c)

    def value(self, x: Q, kappa: Q) -> Q:
        # 按原三次式重新求值，未引入任何活动域。
        b, a, c = self
        return -c * x**3 - a * x**2 + b * x - kappa * b**2


class Row(NamedTuple):
    x: Q
    members: tuple[int, ...]
    active: bool


@dataclass
class Table:
    cols: list[Column]
    rows: list[Row]

    @property
    def ports(self) -> list[Row]:
        return [row for row in self.rows if row.active]


def small(q: Q) -> Q:
    """下舍入到二的整次幂，避免不必要的分母增长。"""
    q = Q(q)
    assert q > 0
    e = q.numerator.bit_length() - q.denominator.bit_length()
    a = Q(2) ** e
    return a if a <= q else a / 2


def chunks(n: int, width: int) -> tuple[tuple[int, ...], ...]:
    return tuple(tuple(range(j, min(j + width, n))) for j in range(0, n, width))


@cache
def pattern(d: int, m: int, width: int) -> tuple[tuple[bool, tuple[int, ...]], ...]:
    """不读取几何参数，仅用成员的活动端口编号和名次生成预期序列。"""
    if d == 1 or m == 1:
        return tuple(
            (j == 0, tuple(range(i * m, (i + 1) * m)))
            for i in range(2)
            for j in range(d)
        )
    inner = pattern(d, m - 1, width)
    f = sum(active for active, _ in inner)
    rows = []
    for active, group in pattern(d - 1, f, width):
        ids = tuple((v + 1) * m - 1 for v in group)
        if active:
            for flag, members in inner:
                local = tuple(ids[v // (m - 1)] - (m - 1) + v % (m - 1) for v in members)
                rows.append((flag, local + ((local[-1] + 1,) if flag else ())))
            for start in reversed(range(0, f, width)):
                rows.append((False, ids[start : start + width]))
        else:
            rows.append((False, ids))
    return tuple(rows)


def min_margin(tab: Table, kappa: Q) -> Q:
    """冻结行分数上最小的严格余量，含全部非成员。"""
    ans = Q(1)
    for x, members, active in tab.rows:
        if active or len(members) == len(tab.cols):
            continue
        sel = set(members)
        values = [v.value(x, kappa) for v in tab.cols]
        gap = min(values[i] for i in members) - max(
            y for i, y in enumerate(values) if i not in sel
        )
        assert gap > 0
        ans = min(ans, gap / x**2)
    return ans


def check_interface(tab: Table, lam: tuple[Q, ...], eta: Q, sep: Q) -> None:
    assert 0 < tab.rows[0].x and tab.rows[-1].x <= 1
    assert all(l.x < r.x for l, r in zip(tab.rows, tab.rows[1:]))
    for j, row in enumerate(tab.rows):
        t, group, active = row
        if not active:
            continue
        if j:
            assert t >= sep * tab.rows[j - 1].x
        if j + 1 < len(tab.rows):
            assert tab.rows[j + 1].x >= sep * t
        assert len(group) == len(lam)
        for i, v in enumerate(group):
            col = tab.cols[v]
            assert col.q(t) == tab.cols[group[0]].q(t)
            assert col.a > 0 and col.b > 0
            assert abs(col.b / t - lam[i]) <= eta
            assert abs(col.a - lam[i]) <= eta
            assert 0 <= col.c * t <= eta


def realize(
    d: int, lam: tuple[Q, ...], width: int, kappa: Q, eta: Q, sep: Q
) -> Table:
    """按 38jl 的量词次序构造，先内表后外表。"""
    m = len(lam)
    assert lam[-1] == 1 and all(100 * a <= b for a, b in zip(lam, lam[1:]))
    assert 0 < kappa <= lam[0] / 1000 and 0 < eta <= lam[0] / 1000
    sep = 1 / small(1 / max(sep, 100 / (kappa * lam[0])))
    if d == 1 or m == 1:
        base = Table([], [])
        for g in range(2):
            x = sep ** (g * d + 1 - 2 * d)
            ids = tuple(range(g * m, (g + 1) * m))
            base.cols.extend(Column(a * x, a, Q(0)) for a in lam)
            base.rows.extend(Row(x * sep**i, ids, i == 0) for i in range(d))
        check_interface(base, lam, eta, sep)
        return base

    alpha = lam[-2]
    inner = realize(
        d, tuple(v / alpha for v in lam[:-1]), width, kappa * alpha, eta / 100,
        max(sep, Q(1000)),
    )
    active_a = inner.ports
    f = len(active_a)
    rate = [inner.cols[p.members[0]].q(p.x) / p.x for p in active_a]
    scale = tuple(p.x * (1 + alpha * r) for p, r in zip(active_a, rate))
    end = scale[-1]
    law = tuple(u / end for u in scale)
    parts = chunks(f, width)
    omega = Q(1)
    for group in parts:
        tau = law[group[0]] + law[group[-1]]
        vals = [v * (tau - v) for v in law]
        for j in range(f):
            if j not in group:
                omega = min(omega, min(vals[i] for i in group) - vals[j])
    rho = min_margin(inner, kappa * alpha)
    xi = small(min(eta, alpha * rho) / 100)
    delta = small(min(xi / 100, 1 / (100 * sep), law[0] / (10000 * kappa),
                      omega / (1000 * kappa)))
    factor = delta * end
    eta_o = small(min(law[0] / 1000, xi * active_a[0].x / (100 * end), omega / 1000))
    ko = kappa * factor
    outer = realize(d - 1, law, width, ko, eta_o, 4 * sep / (delta * active_a[0].x))

    cols: dict[int, Column] = {}
    rows: list[Row] = []
    for t, members, active in outer.rows:
        idx = tuple(m * v + m - 1 for v in members)
        if not active:
            rows.append(Row(t, idx, False))
            continue
        h = delta * t
        shifts = []
        for i, v in enumerate(members):
            old = outer.cols[v]
            col = Column(factor * old.b, 1 + factor * old.a, factor * old.c)
            cols[idx[i]] = col
            u = h * active_a[i].x
            shifts.append(col.q(u) / u - alpha * rate[i] + 4 * u / t)
            assert abs(shifts[-1]) <= xi
        first = m * members[0]
        loc = [first + i + i // (m - 1) for i in range(len(inner.cols))]
        for j, w in enumerate(inner.cols):
            cols[loc[j]] = Column(
                alpha * h * w.b, alpha * w.a - shifts[j // (m - 1)],
                alpha * w.c / h + 4 / t,
            )
        for x, grp, flag in inner.rows:
            group = tuple(loc[i] for i in grp)
            if flag:
                group += (idx[grp[0] // (m - 1)],)
            rows.append(Row(h * x, group, flag))
        for segment in reversed(parts):
            tau = law[segment[0]] + law[segment[-1]]
            rows.append(Row(t * (1 - ko * tau), tuple(idx[i] for i in segment), False))

    table = Table([cols[i] for i in range(len(outer.cols) * m)], rows)
    check_interface(table, lam, eta, sep)
    return table


def check_cubics(
    table: Table, d: int, m: int, width: int, kappa: Q
) -> tuple[list[Q], Q]:
    """只用多项式系数和预期成员集重建每行门槛。"""
    expected = pattern(d, m, width)
    assert tuple((r.active, r.members) for r in table.rows) == expected
    hits = [0] * len(table.cols)
    pairs: set[tuple[int, int]] = set()
    ys = []
    margin = Q(1)
    for row, (flag, grp) in zip(table.rows, expected):
        x = row.x
        if not flag:
            assert len(grp) <= width
        assert len(set(grp)) == len(grp)
        for i in grp:
            hits[i] += 1
        for pair in combinations(sorted(grp), 2):
            assert pair not in pairs
            pairs.add(pair)
        vals = [col.value(x, kappa) for col in table.cols]
        yes = set(grp)
        high = min(vals[i] for i in yes)
        assert high >= -2 * x**2
        low = max([-3 * x**2] + [v for i, v in enumerate(vals) if i not in yes])
        assert low < high
        y = (low + high) / 2
        assert all((v > y) if i in yes else (v < y) for i, v in enumerate(vals))
        ys.append(y)
        margin = min(margin, (high - low) / 2)
    assert all(h == d for h in hits)
    return ys, margin


def check_ellipses(table: Table, ys: list[Q], margin: Q, kappa: Q) -> None:
    """按展开的隐式二次式复核桶、公共内点和每一个真假项。"""
    max_coeff = max(max(col.a, col.b, col.c, kappa * col.b**2) for col in table.cols)
    size = 1 + max_coeff + max(abs(y) for y in ys)
    t = small(margin / (10**10 * size**2))
    ratio = 1 + Q(1, 2_000_000)
    points = []
    for row, y in zip(table.rows, ys):
        u = t * row.x
        points.append((ratio * (1 + u), 1 - u - u**2 - u**3 - Q(3, 2) * u**4 + t**4 * y))
    assert all(a[0] < b[0] for a, b in zip(points, points[1:]))
    for j, col in enumerate(table.cols):
        p0, p1, p2, p3 = -kappa * col.b**2, col.b, -col.a, -col.c
        a = (1 - 2 * t**2 * p2 + 2 * t * p3) / ratio**2
        b = (-2 * t**3 * p1 + 4 * t**2 * p2 - 2 * t * p3) / ratio
        c = 2 * t * p3
        const = -2 - 2 * t**4 * p0 + 2 * t**3 * p1 - 2 * t**2 * p2 - 2 * t * p3
        assert a > 0 and const < 0
        assert 1 < 1 / a < (1 + Q(1, 1_000_000)) ** 2
        for row, (x, y) in zip(table.rows, points):
            signed = (a * x + b) * x + (y + c) * y + const
            assert signed < 0 if j in row.members else signed > 0


def check_counts() -> None:
    """在可直接展开的范围对照整数计数与独立递归。"""
    @cache
    def counts(d: int, m: int) -> tuple[int, int]:
        if d == 1 or m == 1:
            return 2, 2 * (d - 1)
        f, n = counts(d, m - 1)
        g, k = counts(d - 1, f)
        return f * g, k + g * (1 + n)

    for d, m in [(2, 6), (3, 3), (4, 2), (8, 2)]:
        s, n = counts(d, m)
        rows = pattern(d, m, max(s * m, 1))
        assert s == sum(live for live, _ in rows)
        assert n == sum(not live for live, _ in rows)
        assert n <= d**2 * s and s >= 2**m
        assert sum(len(grp) for _, grp in rows) == d * s * m
        for w in (1, 2, 3, 7):
            frozen = [grp for live, grp in pattern(d, m, w) if not live]
            assert len(frozen) * w <= n * w + (d - 1) * s * m
            assert all(1 <= len(grp) <= w for grp in frozen)


def run_case(d: int, m: int, width: int, ellipses: bool) -> None:
    law = tuple(Q(1, 128 ** (m - i - 1)) for i in range(m))
    kappa = law[0] / 2048
    tab = realize(d, law, width, kappa, law[0] / 4096, Q(2))
    ys, margin = check_cubics(tab, d, m, width, kappa)
    if ellipses:
        check_ellipses(tab, ys, margin, kappa)
    size = len(tab.cols) * len(tab.rows)
    print(
        f"参数 ({d}, {m})，切长 {width}：{len(tab.cols)} 列，{len(tab.rows)} 行，"
        f"完整三次比较 {size} 项，真实椭圆比较 {size if ellipses else 0} 项，通过。",
        flush=True,
    )


def main() -> None:
    if not __debug__:
        raise RuntimeError("请使用启用断言的解释器运行本核验。")
    parser = argparse.ArgumentParser(description="精确核验递归切表的三次式与真实椭圆。")
    parser.add_argument("--case", nargs=3, type=int, help="指定次数、端口宽度与切长。")
    parser.add_argument("--cubic-only", action="store_true", help="仅核对三次式。")
    args = parser.parse_args()
    check_counts()
    cases = [args.case] if args.case else [
        (1, 5, 1), (4, 1, 1), (2, 2, 1), (2, 3, 2), (3, 2, 1), (3, 2, 2),
    ]
    for d, m, width in cases:
        if min(d, m, width) < 1:
            raise ValueError("三个输入都应当是正整数。")
        run_case(d, m, width, not args.cubic_only)
    print("整数计数和所选各组严格真假项全部通过。")


if __name__ == "__main__":
    main()
