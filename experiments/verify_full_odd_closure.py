"""精确校验高围长固定实例的局部奇偶行、指定奇割和全割最优值。"""
from __future__ import annotations

import ast
from fractions import Fraction
import hashlib
from itertools import product
import json
from pathlib import Path
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from src.path_d_beyond_sos import build_unavoidable_noise_3lin_hypergraph

BUNDLE = ROOT / "paper/geometric-transversals/checks/foundations-bdcb7db.zip"
RECEIPT = ROOT / "experiments/certificates/odd_closure_no_8.json"


def boundary(edges, indices):
    """奇数条不同超边的模二边界。"""
    assert len(indices) % 2 == 1 and len(set(indices)) == len(indices)
    vertices = set()
    for i in indices:
        assert 0 <= i < len(edges)
        vertices.symmetric_difference_update(edges[i])
    return vertices


def inequalities(n, edges, budget, cuts):
    """统一写成小于等于。坐标先放顶点变量，再放残差。"""
    yield [(i, -1) for i in range(n)], budget - n
    for i, e in enumerate(edges):
        for signs in product((-1, 1), repeat=4):
            ones = signs.count(1)
            if ones % 2:
                yield list(zip((*e, n+i), signs)), ones-1
    for indices in cuts:
        vertices = boundary(edges, indices)
        row = [(j, 1) for j in vertices] + [(n+i, -1) for i in indices]
        yield row, len(vertices)-1


def multipliers(entries, end):
    """下标必须唯一，所有对偶乘子均非负。"""
    weights = {}
    for j, s in entries:
        assert 0 <= j < end and j not in weights
        weights[j] = Fraction(s)
        assert weights[j] >= 0
    return weights


def check_receipt(equations, data, cut_count, integral):
    n, _, edges, budget = build_unavoidable_noise_3lin_hypergraph(21, equations, 2)
    assert (n, len(edges), budget) == (520, 468, 90) == (data["n"], data["m"], data["K"])
    cuts = data["cuts"]
    assert len(cuts) == cut_count == len(set(tuple(sorted(c)) for c in cuts))
    x = list(map(Fraction, data["x"]))
    assert len(x) == n+len(edges) and all(0 <= a <= 1 for a in x)
    count = 1+8*len(edges)+cut_count
    weights = multipliers(data["weights"], count)
    lower = multipliers(data["lower"], len(x))
    upper = multipliers(data["upper"], len(x))
    cost = [lower.get(i, 0)-upper.get(i, 0) for i in range(len(x))]
    bound = -sum(upper.values())
    for i, (row, rhs) in enumerate(inequalities(n, edges, budget, cuts)):
        assert sum(x[j]*a for j, a in row) <= rhs
        if i in weights:
            w = weights[i]
            for j, a in row:
                cost[j] -= w*a
            bound -= w*rhs
    assert i+1 == count
    assert cost == [0]*n+[1]*len(edges)
    assert sum(x[n:]) == bound
    if integral:
        # 整数原解对任意奇割都可行，故同一对偶界也证明全割闭包与整数最优。
        assert all(v in (0, 1) for v in x)
        assert all(x[n+i] == sum(x[j] for j in e) % 2 for i, e in enumerate(edges))
    return bound


def verify():
    """同时保留原两份有限割证书和新增的全闭包证书。"""
    with zipfile.ZipFile(BUNDLE) as archive:
        fixture = archive.read("b2_pinned_lp/fixture")
        assert hashlib.sha256(fixture).hexdigest() == "15732e45e6dff04227823816b66906f4db57873bed0ddc1ab7d445180c3c151a"
        source = ast.literal_eval(fixture.decode("utf-8"))
        yes = json.loads(archive.read("b2_pinned_lp/yes.json"))
        no = json.loads(archive.read("b2_pinned_lp/no.json"))
    assert len(source) == 28
    systems = [[(*e[:3], e[i]) for e in source] for i in (3, 4)]
    full = json.loads(RECEIPT.read_text(encoding="utf-8"))
    return (
        check_receipt(systems[0], yes, 9, True),
        check_receipt(systems[1], no, 57, False),
        check_receipt(systems[1], full, 41, True),
    )


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("核验必须启用断言")
    values = verify()
    assert values == (4, Fraction(20, 3), 8)
    print("精确核验通过。是例全割值为 4，否例原 57 条割为 20/3，否例全割值为 8。")
