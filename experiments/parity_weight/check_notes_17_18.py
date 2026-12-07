"""复核笔记 17.5 的局部舍入、18.3 的最坏情形谱主张与原实验的承诺标签。"""
from collections import Counter
from contextlib import redirect_stdout
from io import StringIO
from itertools import combinations, product
from math import comb, isclose
from pathlib import Path
from random import Random
import sys
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from experiments import exp17_pure_binary_anatomy as original
from src.pure_binary_system import signed_diamond_kikuchi_hastad_refuter as spectrum


def rounding():
    bits = (0, 1)
    states = list(product(bits, repeat=2))

    def project(pair, b):
        return (b, 1-b) if pair[0] == pair[1] else pair

    def rows(state, rhs):
        return sum(state[0][i] ^ state[1][j] ^ state[2][k]
                   for i, j, k in product(bits, repeat=3) if i ^ j ^ k == rhs)

    def link(p, q):
        return int(p[0] == q[1]) + int(p[1] == q[0])

    for state in product(states, repeat=3):
        for rhs in bits:
            before = rows(state, rhs) + 2 * state.count((0, 0))
            after = sum(rows(tuple(project(p, b) for p, b in zip(state, coins)), rhs)
                        for coins in product(bits, repeat=3))
            assert after <= 8 * before
    for p, q in product(states, repeat=2):
        assert sum(link(project(p, b), project(q, b)) for b in bits) <= 2 * link(p, q)
    print("舍入不等式通过全部 128 种方程输入与 16 种连接输入。")


def designs():
    rng = Random(1803)
    for k in range(3, 8):
        n = 2**k - 1
        edges = [(a-1, b-1, (a^b)-1) for a, b in combinations(range(1, n+1), 2)
                 if b < (a^b)]
        degree = Counter(pair for e in edges for pair in combinations(e, 2))
        assert len(edges) == n*(n-1)//6 and len(degree) == comb(n, 2)
        assert set(degree.values()) == {1}
        for labels in [[0]*len(edges), [rng.getrandbits(1) for _ in edges]]:
            assert spectrum(n, [(*e, s) for e, s in zip(edges, labels)]) == (0.0, 0.0)
    print("五个射影 Steiner 三元系中，所有点对度数都为 1，两组右端的钻石矩阵都为零。")
    for n in (6, 12, 24):
        family = [(*e, 0) for e in combinations(range(n), 3)]
        observed, _ = spectrum(n, family)
        assert isclose(observed, (n-1)*comb(n-2, 2), rel_tol=1e-12)
    print("三个完全三元系的最大特征值均符合精确行和公式。")


def witness():
    # 位序对应原实验经盲反编译后的变量编号，最低位为变量 0。
    mask = 0x1AB1DEC00C418
    counts = []

    def intercept(n, eqs):
        counts.append(sum((((mask >> a) ^ (mask >> b) ^ (mask >> c)) & 1) != s
                          for a, b, c, s in eqs))
        assert (n, len(eqs)) == (50, 1200)
        return spectrum(n, eqs)

    with patch.object(original, "signed_diamond_kikuchi_hastad_refuter", intercept):
        with redirect_stdout(StringIO()):
            original.main()
    assert len(counts) == 2 and counts[1] == 475 < 540
    print(f"原实验第二组违反 {counts[1]}/1200 条，低于 5% 间隙的 NO 门槛 540 条。")


if __name__ == "__main__":
    rounding()
    designs()
    witness()
