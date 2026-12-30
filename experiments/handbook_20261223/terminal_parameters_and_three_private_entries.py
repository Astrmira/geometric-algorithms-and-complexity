"""2126 至 2129 的隐函数微分、坐标代换和逐边删除核验。"""

import itertools

import sympy as sp


def check_differentials():
    """两种不同表示共用末点参数，内部参数取不同变量。"""
    x, y, t, b, z, a, c, k, w, d, s, q, v = sp.symbols("x y t b z a c k w d s q v")
    # w 是内部输入的一阶变化。消去标记主列后，固定点的几何项相抵。
    change = (a + s * c) * x + (q + c * t) * y + (v + c) * b + d + k * z
    moved = change.subs(d, -q * y - v * b).subs(b, w - t * y - s * x)
    assert sp.expand(moved - a * x - c * w - k * z) == 0
    e, f, r = sp.symbols("e f r")
    other = e * x + f * w + k * z
    diff = sp.expand(moved - other)
    assert diff.diff(z) == diff.diff(y) == 0
    assert diff.diff(x) == a - e and diff.diff(w) == c - f
    # 将两边的局部标记变量视为独立，只有最后的 z 共用。
    simple = sp.Matrix([[2, 0, x], [0, 3, w], [1, -1, r]])
    assert sp.cancel(simple.det() / 6 - (r - x / 2 + w / 3)) == 0
    assert (simple.inv() * sp.Matrix([2 * k, 3 * k, 0])).applyfunc(sp.cancel) == sp.Matrix([k, k, 0])
    print("内部变量消去、末点共同参数方向、两式相减及末行 Schur 补通过。")


def path_check():
    """反向几何换元与每加一步可多保留一项的维数。"""
    x, y, s, t, b, q, e, f = sp.symbols("x y s t b q e f")
    actual = b + t * q + s * (x - q) + e + f
    reverse = (y - b - s * x) / (t - s)
    assert sp.cancel(reverse.subs(y, actual) - q - (e + f) / (t - s)) == 0
    assert sp.cancel(actual.subs({q: reverse, e: 0, f: 0}) - y) == 0
    for length in range(1, 51):
        for marked in range(1, length + 1):
            tail = length - 1 + marked - 1
            assert 2 + tail + 1 == 2 + marked + length - 1
            assert 1 + tail + 1 == length + marked
    for shared in range(51):
        trials = shared + 1
        for arity in range(2, 20):
            assert trials * arity + shared < trials * (arity + 1)
    print("反向三步换元、五十个长度及五十一种公共参数数目通过。")


def peel(edges):
    """每次选择一个非孤立的低度端，核对两端还需读的项数。"""
    remaining = set(edges)
    while remaining:
        entries = [(0, i) for i, _ in remaining] + [(1, j) for _, j in remaining]
        direction, label = min(set(entries), key=lambda k: (entries.count(k), k))
        if entries.count((direction, label)) > 4:
            return False
        edge = min(pair for pair in remaining if pair[direction] == label)
        remaining.remove(edge)
        assert sum(pair[direction] == label for pair in remaining) <= 3
        assert all(len([i for i in (0, 1) if pair[i] == edge[i]]) <= 1 for pair in remaining)
    return True


def deletion_check():
    for t in (1, 4, 5, 9, 20):
        assert peel(itertools.product(range(4), range(t)))
    full = set(itertools.product(range(5), repeat=2))
    assert not peel(full)
    assert all(peel(full - {e}) for e in full)
    print("逐边删除核对通过，完整五乘五表不能起步，任删一边即可。")


if __name__ == "__main__":
    check_differentials()
    path_check()
    deletion_check()
