"""五个连续方向块的有限排除，导出推导只需额外安装 python-sat。"""

from argparse import ArgumentParser
from itertools import combinations, product
from math import prod
from pathlib import Path

from sat_trace import exclude
from shadow_sat import Formula


def largest(row):
    return max(q[i:] + q[:i] for q in (row, row[::-1]) for i in range(len(row)))


def cases():
    seen = set()
    for k in product(range(1, 4), repeat=5):
        lo = tuple(max(k[i], 4 - k[i - 1]) for i in range(5))
        if any(lo[i] + lo[i - 2] > 5 for i in range(5)):
            continue
        for n in product(*(range(lo[i], k[i] + 4 - k[i - 1] + 1) for i in range(5))):
            seen.add(largest(n))
    return sorted(seen)


def signs(n):
    return tuple((-1) ** i for i in range(5) for _ in range(n[3 * i % 5]))


def build(n, insist=True):
    """三点变量为原平面按射影次序计算的转向。"""
    e = signs(n)
    U = range(len(e))
    Y = Formula()
    add = Y.clauses.append
    v = Y.var
    for i, j, k in combinations(U, 3):
        w = v((i, j, k))
        if e[i] == e[k] != e[j]:
            add([-w])
    for S in combinations(U, 4):
        z = tuple(prod(e[i] for i in T) * v(T) for T in combinations(S, 3))
        for a, b, c in combinations(z, 3):
            add([a, -b, c])
            add([-a, b, -c])

    blocks = [None] * 5
    start = 0
    for j in (0, 3, 1, 4, 2):
        blocks[j] = list(range(start, start + n[j]))
        start += n[j]

    def edges(S):
        return [v(tuple(sorted(T))) for T in zip(S, S[1:], S[2:])]

    # 一个开半圆至多取三个连续块，任意三个连续块都可以一起取。
    bad = set()
    for j, B in enumerate(blocks):
        window = B + blocks[(j + 1) % 5] + blocks[(j + 2) % 5]
        for T in combinations(window, 5):
            bad.add(tuple(edges(T)))
    for path in sorted(bad):
        add([-w for w in path])

    if insist:
        tagged = set()
        for j, B in enumerate(blocks):
            any_four = []
            for T in combinations(B + blocks[(j + 1) % 5], 4):
                w = v(T)
                any_four.append(w)
                if w not in tagged:
                    tagged.add(w)
                    for u in edges(T):
                        add([-w, u])
            add(any_four)
    return Y


def run(folder, first=0, step=1):
    rows = cases()
    if len(rows) != 125:
        raise ArithmeticError("规模组合数改变")
    folder.mkdir(exist_ok=True, parents=True)
    total = [0, 0, 0]
    count = 0
    for n in rows[first::step]:
        name = folder / ("b" + "".join(map(str, n)))
        Y = build(n)
        Y.save(name.with_suffix(".cnf"))
        r = exclude(Y, "cadical300", name.with_suffix(".proof"))
        count += 1
        print(
            "组合",
            n,
            "变量",
            len(Y.names),
            "子句",
            len(Y.clauses),
            "冲突",
            r["conflicts"],
            flush=True,
        )
        total[0] += len(Y.names)
        total[1] += len(Y.clauses)
        total[2] += r["conflicts"]
    print("已排除", count, "组，变量、子句、冲突合计", total, flush=True)


if __name__ == "__main__":
    args = ArgumentParser(description="排除五个方向块上的反例")
    args.add_argument("folder", type=Path)
    args.add_argument("--first", type=int, default=0)
    args.add_argument("--step", type=int, default=1)
    opt = args.parse_args()
    run(opt.folder, opt.first, opt.step)
