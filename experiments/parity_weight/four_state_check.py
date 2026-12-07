"""核对定理 16.6 在原重量门槛上的四状态等式。"""
from itertools import product
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from src.path_d_beyond_sos import build_unavoidable_noise_3lin_hypergraph, _solve_exact_min_f2_residual_ilp


def check(rhs, blocks):
    equations = [(0, 1, 2, b) for b in rhs]
    n, k, edges, k0 = build_unavoidable_noise_3lin_hypergraph(3, equations, blocks)
    assert k == k0
    pure = [e for e in edges if max(e) < 2*k]
    links = [(u, v) for u, v, w in edges if w >= 2*k and u//2 != v//2]
    best = len(edges) + 1
    for x in product(range(2), repeat=2*k):
        if sum(x) < k:
            continue
        triples = sum(x[u] ^ x[v] ^ x[w] for u, v, w in pure)
        zero = sum(x[j] == x[j+1] == 0 for j in range(0, 2*k, 2))
        equal = sum(x[u] == x[v] for u, v in links)
        best = min(best, triples + 2*zero + equal)
    original, witness = _solve_exact_min_f2_residual_ilp(n, edges, n-k0)
    assert sum(witness) >= n-k0
    assert sum(witness[u] ^ witness[v] ^ witness[w] for u,v,w in edges) == original == best
    return best


if __name__ == "__main__":
    for rhs, blocks, expected in [([],1,2), ([0],0,0), ([0,1],0,2),
                                  ([0,0],0,0), ([0],1,2), ([0,1],1,4)]:
        assert check(rhs, blocks) == expected
        print(f"右端 {rhs}，坏块 {blocks}，共同最优值 {expected}。")

