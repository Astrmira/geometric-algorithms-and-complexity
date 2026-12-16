"""用整数检查笔记 275 的素数分支锚点、加法独立表和重方向的熵界。"""
from itertools import combinations


def anchors(values, prime):
    """逐层处理素数幂剩余类，统计最小子块。"""
    result = set()
    stack = [(values, 1)]
    while stack:
        group, power = stack.pop()
        if len(group) == 1:
            continue
        parts = [[] for _ in range(prime)]
        for v in group:
            parts[(v//power) % prime].append(v)
        if all(parts):
            result.update(min(parts, key=len))
        stack.extend((part, power*prime) for part in parts if part)
    n = len(values)
    assert prime**(prime*len(result)) <= n**n
    return result


def columns(values, q):
    for v in sorted({b-a for a, b in combinations(sorted(values), 2)}):
        seqs = []
        for a in sorted(values):
            seq = {a+i*v for i in range(q)}
            if seq <= values:
                seqs.append(seq)
        if seqs:
            yield v, seqs


def check(values, q, prime):
    n = len(values)
    marked = anchors(values, prime)
    weights = {}
    total = cases = 0
    for step, seqs in columns(values, q):
        covered = set()
        for seq in seqs:
            assert marked & seq
            if not covered & seq:
                covered.update(seq)
            total += 1
        assert len(set().union(*seqs)) <= 3*len(covered)
        weights[step] = len(covered)

    def visit(sums, start, mass):
        nonlocal cases
        for v in weights:
            if v <= start:
                continue
            enlarged = {x+i*v for x in sums for i in range(q)}
            if len(enlarged) != len(sums)*q:
                continue
            new_mass = mass+weights[v]
            assert q**new_mass <= n**n * 2**new_mass
            cases += 1
            visit(enlarged, v, new_mass)

    visit({0}, 0, 0)
    return total, cases


if __name__ == "__main__":
    total = cases = groups = 0
    for q, prime in ((4, 3), (6, 5), (8, 7), (12, 11)):
        for points in (set(range(-24, 25)),
                       {a+b*prime**15 for a in range(q) for b in range(q)},
                       {a+b*101 for a in range(q+1) for b in range(q)},
                       {a*prime**j for a in range(-q, q+1) for j in range(4)}):
            cnt, lists = check(points, q, prime)
            total += cnt
            cases += lists
            groups += 1
    print(f"稀疏与整段支撑 {groups} 组，等差列 {total} 条，数字独立表 {cases} 组，均通过。")
