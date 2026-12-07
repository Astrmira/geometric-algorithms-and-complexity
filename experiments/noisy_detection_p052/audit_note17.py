"""笔记 17 的独立核验。默认用有理数穷举，传入 --recovery 可重复两种模型的恢复实验。"""
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb
from pathlib import Path
import sys


def audit_block():
    edges = list(product((0, 1), (2, 3), (4, 5))) + [(0, 1, 6), (2, 3, 7), (4, 5, 8)]
    old_z = [Q(1, 2)] * 6 + [Q(1)] * 3
    old_d = [Q(1, 4)] * 8 + [Q(0)] * 3
    # 九个赋值各自重量六、残差二。平均后得到修补点，并同时证明所有局部凸包可行。
    atoms = []
    for zero_pair, zero_private in product(range(3), repeat=2):
        z = [int(v // 2 != zero_pair) for v in range(6)] + [int(v != zero_private) for v in range(3)]
        d = [sum(z[v] for v in e) % 2 for e in edges]
        assert sum(z) == 6 and sum(d) == 2
        atoms.append(z + d)
    means = [Q(sum(values), len(atoms)) for values in zip(*atoms)]
    assert means == [Q(2, 3)] * 9 + [Q(0)] * 8 + [Q(2, 3)] * 3
    for label, z, d, expected in [
        ("笔记原分数点", old_z, old_d, (16, Q(1, 2))),
        ("同预算修补点", means[:9], means[9:], (0, Q(1))),
    ]:
        assert sum(z) == 6 and sum(d) == 2
        values = []
        for size in range(1, len(edges) + 1, 2):
            for rows in combinations(range(len(edges)), size):
                boundary = set()
                for row in rows:
                    boundary.symmetric_difference_update(edges[row])
                lhs = sum(d[i] for i in rows) + sum(1 - z[v] for v in boundary)
                values.append(lhs)
                if rows == (0, 1, 10):
                    assert boundary == {8}
                    assert lhs == (Q(1, 2) if z is old_z else 1)
        assert len(values) == 1024 and (sum(x < 1 for x in values), min(values)) == expected
        print(f"{label}：1024 个奇行集，违反 {expected[0]} 个，最小左端 {expected[1]}")


def audit_pasch():
    triples = list(combinations(range(6), 3))
    shapes = []
    for edges in combinations(triples, 4):
        if all(sum(v in e for e in edges) == 2 for v in range(6)) and all(
            len(set(e) & set(f)) == 1 for e, f in combinations(edges, 2)
        ):
            shapes.append(edges)
    assert len(shapes) == 30
    cover = [min(len(set().union(*part)) for edges in shapes for part in combinations(edges, j)) for j in range(1, 5)]
    assert cover == [3, 5, 6, 6]
    p = Q(3, 5)
    a = (1 - p) / p
    # 固定六个顶点，逐一积分 64 种标签。单边 L-1 = (-1)^(3-k) a^k，k 为正标签数。
    for edges in shapes:
        total = Q(0)
        for z in product(range(2), repeat=6):
            val = p ** sum(z) * (1 - p) ** (6 - sum(z))
            for e in edges:
                k = sum(z[v] for v in e)
                val *= (-1) ** (3 - k) * a ** k
            total += val
        assert total == a ** 6
    print(f"六点上的 Pasch 构型共 {len(shapes)} 个，共有边的最少顶点数 {cover}，单构型标准化矩 {total}")


def recovery():
    import numpy as np
    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
    from src.noisy_parity_dichotomy import (
        run_zero_prior_diamond_kikuchi_blind_recovery as recover,
        sample_planted_2wise_mu_p_hypergraph as sample_fixed,
    )
    for n, pct, m in [(140, 55, 560), (140, 52, 4141), (140, 58, 5798), (140, 65, 9939), (150, 75, 33068)]:
        p = pct / 100
        tri = np.array(list(combinations(range(n), 3)), dtype=np.int32)
        q = m / comb(n, 3)
        a = (1 - p) / p
        weights = np.array([1 + (-1) ** (3 - k) * a ** k for k in range(4)])
        assert min(weights) >= 0 and q * max(weights) <= 1
        for bern in (False, True):
            exact = correct = 0
            for idx in range(16):
                seed = 781000 + pct * 100 + 2 * idx + int(bern)
                if bern:
                    rng = np.random.default_rng(seed)
                    truth = (rng.random(n) < p).astype(np.int8)
                    probs = q * weights[truth[tri].sum(axis=1)]
                    edges = list(map(tuple, tri[rng.random(len(tri)) < probs].tolist()))
                else:
                    edges, truth, _ = sample_fixed(n, m, p, seed)
                _, _, answer = recover(n, edges)
                hits = int(np.count_nonzero(np.array(answer) == truth))
                exact += int(hits == n)
                correct += hits
            model = "独立伯努利" if bern else "固定边数"
            print(f"{model}，点数 {n}，边数或期望边数 {m}，比例 {p:.2f}，整图恢复 {exact}/16，逐点正确率 {correct/(16*n):.3f}", flush=True)


if __name__ == "__main__":
    audit_block()
    audit_pasch()
    if "--recovery" in sys.argv:
        recovery()

