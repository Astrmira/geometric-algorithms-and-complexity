"""笔记 16.6 的预算与残差。此对照针对归约图，独立于种植盲测。

设 r 是互不相交的矛盾坏块数，K0 是拷贝对数，z 的重量门槛为 n-K0-j。
对于任意输入 Φ、整数 0≤j≤n-K0，有 D(K0+j)≥max(0,2r-j)。
若 Φ 完全可满足，则上式取等。这里 D 的矩阵包括所有私有辅助顶点的列。

下界：把每个普通拷贝对与它的私有检查顶点合成一组。三个比特的重量减去
该行的奇残差最多为 2。每个坏块单独计算：它包含三个拷贝对及三个私有
检查点。若某一对比特不同，八条坏块方程边有四条奇残差，于是该块的
重量减去总残差最多为 6-4=2。若三对分别相同，记各对比特为 a,b,c。
私有顶点的重量和它对应的行残差逐个抵消，剩下
2(a+b+c)-8((a+b+c) mod 2)≤4。故每个坏块相比三个普通对至少损失 2。
每个拷贝等式的私有顶点至多提供 1 单位重量，其边残差非负。普通方程边
的残差也非负。相加得到 |z|-|Bz|_0≤n-K0-2r，遂得所述下界。

上界：从 Φ 的满足赋值按定理构造普通对和等式检查顶点。每个坏块的三个
对依次设为 11、11、00，三个私有点都取 0。全图残差为零，重量恰为
n-K0-2r。若 0≤j<2r，任意选 2r-j 个坏块私有点从 0 翻为 1，每个翻转
只破坏它自己的那条边，重量也恰增 1。若 j≥2r，直接采用零残差向量。
"""

from itertools import product
from pathlib import Path
import sys


def check_bad_block():
    equation_edges = list(product((0, 1), (2, 3), (4, 5)))
    checks = [(2 * i, 2 * i + 1, 6 + i) for i in range(3)]
    values = [
        sum(z) - sum(sum(z[v] for v in e) % 2 for e in equation_edges + checks)
        for z in product((0, 1), repeat=9)
    ]
    assert len(values) == 512 and max(values) == 4
    print("单坏块 512 个状态，重量减残差最大值为 4。")


def check_whole_instances():
    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
    from src.path_d_beyond_sos import (
        build_unavoidable_noise_3lin_hypergraph,
        _solve_exact_min_f2_residual_ilp,
    )

    assignment = (1, 0, 1, 1)
    triples = [(0, 1, 2), (0, 1, 3), (0, 2, 3), (1, 2, 3)]
    for m, r in [(4, 1), (6, 2)]:
        source = []
        for i in range(m):
            e = triples[i % len(triples)]
            source.append((*e, sum(assignment[v] for v in e) % 2))
        n, _, edges, k0 = build_unavoidable_noise_3lin_hypergraph(4, source, r)
        residuals = []
        for j in range(2 * r + 2):
            optimum, witness = _solve_exact_min_f2_residual_ilp(n, edges, n - k0 - j)
            measured = sum(sum(witness[v] for v in e) % 2 for e in edges)
            assert sum(witness) >= n - k0 - j
            assert measured == optimum == max(0, 2 * r - j)
            residuals.append(measured)
        print(f"{m} 条方程，{r} 个坏块，随预算递增的最小残差为 {residuals}。")


if __name__ == "__main__":
    check_bad_block()
    check_whole_instances()

