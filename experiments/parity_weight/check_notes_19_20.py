"""复核第 19、20 篇中的两个最坏情形断言。原笔记及实验保持不变。"""
from collections import Counter, defaultdict
from itertools import combinations
from math import comb, log
from pathlib import Path
from random import Random
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from src.kikuchi_concentration_and_high_girth import (
    build_cubic_dual_port_gadget, build_heawood_6cage, build_k33_bipartite_cage,
    build_leaf_free_high_girth_maxcut_hypergraph, build_tutte_coxeter_8cage,
    poljak_odd_subdivide_graph,
)


def read_source(n, triples):
    """只读无标签三元边。用三个局部步骤恢复构造中的源图。"""
    degree = [0] * n
    for edge in triples:
        for v in edge:
            degree[v] += 1
    connectors = [e for e in triples if all(degree[v] >= 3 for v in e)]
    outer_degree = Counter(v for e in connectors for v in e)
    sources = {v for v, d in outer_degree.items() if d >= 3}
    edges = set()
    for e in connectors:
        ends = tuple(sorted(v for v in e if v in sources))
        assert len(ends) in (1, 2)
        if len(ends) == 2:
            edges.add(ends)
    return sources, edges


def shuffled_trials():
    rng = Random(192020)
    prism = [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3),
             (0, 3), (1, 4), (2, 5)]
    cycle = [(i, (i+1) % 11) for i in range(11)]
    for g, cage in [(4, build_k33_bipartite_cage), (6, build_heawood_6cage),
                    (8, build_tutte_coxeter_8cage)]:
        block = build_cubic_dual_port_gadget(str(g), *cage())
        for v, es in [(11, cycle), poljak_odd_subdivide_graph(6, prism, odd_len=3)[:2]]:
            n, triples, _ = build_leaf_free_high_girth_maxcut_hypergraph(v, es, block)
            for _ in range(8):
                perm = list(range(n))
                rng.shuffle(perm)
                mapped = [[perm[a] for a in e] for e in triples]
                for e in mapped:
                    rng.shuffle(e)
                rng.shuffle(mapped)
                observed = read_source(n, mapped)
                # 置换表仅供核对答案使用，恢复过程无权读取。
                expected = (set(perm[:v]), {tuple(sorted((perm[a], perm[b]))) for a, b in es})
                assert observed == expected
            print(f"装置围长 {g}，超图 {n} 点，八次打乱均恢复全部 {v} 个源点和 {len(es)} 条边。")


def check_reported_budgets():
    """穷举小源图的割并应用端口等式，独立核对两条预算记录。"""
    prism = [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3),
             (0, 3), (1, 4), (2, 5)]
    cage = build_cubic_dual_port_gadget("六笼", *build_heawood_6cage())
    for v, es, length, w, expected in [
        (6, prism, 3, 2251, 3), (7, [(i, (i+1)%7) for i in range(7)], 1, 631, 2)
    ]:
        cut = max(sum(((mask >> a) ^ (mask >> b)) & 1 for a, b in es) for mask in range(1 << v))
        cut += (length-1)*len(es)
        n_src, sub_es = v+(length-1)*len(es), length*len(es)
        base = 2*cage.num_hyperedges*n_src + (cage.num_hyperedges-1)*sub_es
        assert w <= base + sub_es + n_src//2
        assert max(0, w-base-cut) == expected
        print(f"穷举源图的割并代入端口等式，重量门槛 {w} 得到最小残差 {expected}。")


def cs_rows(n, eqs):
    """直接按两个交叉配对累加整数矩阵。未出现的行和列隐含为零。"""
    by_vertex = defaultdict(list)
    for a, b, c, sign in eqs:
        assert 0 <= min(a, b, c) <= max(a, b, c) < n
        for w, i, j in ((a, b, c), (b, a, c), (c, a, b)):
            by_vertex[w].append((i, j, sign))
    rows = defaultdict(Counter)
    for items in by_vertex.values():
        for (a, b, s), (c, d, t) in combinations(items, 2):
            assert len({a, b, c, d}) == 4
            for u, v, x, y in [(a, c, b, d), (a, d, b, c)]:
                i, j = tuple(sorted((u, v))), tuple(sorted((x, y)))
                rows[i][j] += s*t
                rows[j][i] += s*t
    return rows


def projective_union():
    # 二十个等大分量，一个保留可满足右端，另外十九个允许任意右端。
    rng = Random(1903)
    for k in (3, 4, 5):
        s = 2**k-1
        lines = [(a-1, b-1, (a^b)-1) for a, b in combinations(range(1, s+1), 2) if b < a^b]
        eqs = [(a+j*s, b+j*s, c+j*s, 1 if j == 0 else rng.choice((-1, 1)))
               for j in range(20) for a, b, c in lines]
        rows = cs_rows(20*s, eqs)
        for i, row in rows.items():
            block = i[0]//s
            assert all(v//s == block for v in i)
            assert all(all(v//s == block for v in j) for j in row)
            assert sum(abs(w) for w in row.values()) <= s-3
        for i in combinations(range(s), 2):
            assert sum(rows[i].values()) == s-3
        print(f"二十个 {s} 点分量，共 {len(eqs)} 条方程，最大特征值由整数行和认证为 {s-3}。")
    # 下列并集界证明存在真正的 45% NO。小实例只检验谱恒等式。
    s = 2**14-1
    m = comb(s, 2)//3
    failure_log = 19*s*log(2)-2*19*m*(0.5-9/19)**2
    assert failure_log < -1000
    print(f"每块 {s} 点时，随机部分存在破坏整体 NO 承诺赋值的概率至多 exp({failure_log:.0f})。")


def projective_quotient():
    """单一连通射影系也能使最坏情形 NO 保留可满足实例的最大特征值。

    取核为 {0,h} 的线性商。穿过 h 的直线右端取零，每条商直线的四个原像使用
    同一右端。任一线性截面读出一个商赋值，而均匀截面等概率选中四个原像之一，
    故任何赋值至少违反四倍于商最优值的方程。反向拉回商最优赋值即可取等。
    行指标 {u,u+h} 构成不变子块，其中每项由两条投影相同的直线相乘，故符号为正。
    """
    def lines(s):
        return [(a, b, a^b) for a, b in combinations(range(1, s+1), 2) if b < a^b]

    def exact(s, rhs):
        checks = [(sum(1 << (v-1) for v in line), bit) for line, bit in rhs.items()]
        return min(sum(((mask & row).bit_count() & 1) != b for row, b in checks)
                   for mask in range(1 << s))

    rng = Random(21903)
    for s in (7, 15, 31):
        h, n = s+1, 2*s+1
        base = {line: rng.getrandbits(1) for line in lines(s)}
        lifted = {line: 0 if h in line else base[tuple(sorted(v & s for v in line))]
                  for line in lines(n)}
        eqs = [(a-1, b-1, c-1, 1-2*t) for (a, b, c), t in lifted.items()]
        rows = cs_rows(n, eqs)
        for row in rows.values():
            assert sum(abs(w) for w in row.values()) <= n-3
        block = {(v-1, (v^h)-1) for v in range(1, h)}
        for i in block:
            assert set(rows[i]) <= block
            assert min(rows[i].values()) > 0 and sum(rows[i].values()) == n-3
        print(f"连通的 {n} 点射影系具有全正不变子块，精确最大特征值为 {n-3}。")
        if s == 7:
            opt, lifted_opt = exact(s, base), exact(n, lifted)
            assert lifted_opt == 4*opt
            print(f"商与提升均穷举全部赋值，最少违反数由 {opt} 变为 {lifted_opt}。")
    s = 8191
    m = s*(s-1)//6
    assert s*log(2)-2*(0.5-0.47)**2*m < -1000
    assert 4*0.47*m > 0.45*(4*m+s)


if __name__ == "__main__":
    shuffled_trials()
    check_reported_budgets()
    projective_union()
    projective_quotient()
