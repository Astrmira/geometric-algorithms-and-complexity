"""从无标签的归约超图构造模二纠错映射，并在三正则源图对应的子族上构造近似见证。"""
from collections import Counter, defaultdict


def syndrome(rows, z):
    return sum((((z >> i) ^ (z >> j) ^ (z >> k)) & 1) << r
               for r, (i, j, k) in enumerate(rows))


def make_repair(rows):
    """输入实际残差比特，返回重量不超过残差重量的修正向量。仅针对文中构造族。"""
    degrees = Counter(i for row in rows for i in row)
    private, dense = {}, []
    incidence = defaultdict(list)
    for r, row in enumerate(rows):
        leaves = [i for i in row if degrees[i] == 1]
        if leaves:
            private[r] = min(leaves)
        else:
            dense.append(r)
            for i in row:
                incidence[i].append(r)
    unseen = set(dense)
    tables = []
    while unseen:
        start = unseen.pop()
        stack, comp = [start], [start]
        while stack:
            for i in rows[stack.pop()]:
                for r in incidence[i]:
                    if r in unseen:
                        unseen.remove(r)
                        stack.append(r)
                        comp.append(r)
        vs = sorted({v for r in comp for v in rows[r]})
        if len(vs) != 7 or not 29 <= len(comp) <= 35:
            raise ValueError("输入中含有承诺范围以外的稠密分量")
        loc = {v: j for j, v in enumerate(vs)}
        local_rows = [tuple(loc[v] for v in rows[r]) for r in comp]
        table = {}
        for word in range(128):
            s = syndrome(local_rows, word)
            assert s not in table and word.bit_count() <= s.bit_count()
            table[s] = sum(((word >> j) & 1) << v for j, v in enumerate(vs))
        tables.append((comp, table))

    def repair(s):
        corr = sum(1 << i for r, i in private.items() if (s >> r) & 1)
        for comp, table in tables:
            local = sum(((s >> r) & 1) << j for j, r in enumerate(comp))
            if local not in table:
                raise ValueError("输入残差不属于关联矩阵的像")
            corr |= table[local]
        return corr
    return repair


def cubic_witness(rows):
    """从超图恢复三正则源图，做单点翻转局部搜索，再将所得割转成 4v 重量见证。"""
    degree = Counter(i for row in rows for i in row)
    orig = sorted(i for i in degree if degree[i] == 4)
    if not orig:
        raise ValueError("没有找到三正则源图对应的顶点")
    at = {i: [] for i in orig}
    unary, binary = {}, []
    for row in rows:
        xs = [i for i in row if i in at]
        aux = sorted(i for i in row if i not in at)
        if len(xs) == 1:
            unary[xs[0]] = aux
        elif len(xs) == 2:
            i, j = xs
            at[i].append(j)
            at[j].append(i)
            binary.append((i, j, aux[0]))
    assert set(unary) == set(orig) and all(len(at[i]) == 3 for i in orig)
    side = set()
    while True:
        for i in orig:
            if sum((i in side) != (j in side) for j in at[i]) < 2:
                side.symmetric_difference_update([i])
                break
        else:
            break
    if 2*len(side) < len(orig):
        side = set(orig) - side
    chosen, spare = set(side), []
    for i in orig:
        a, b = unary[i]
        chosen.add(a)
        if i in side:
            spare.append(b)
        else:
            chosen.add(b)
    cut = 0
    for i, j, w in binary:
        if (i in side) != (j in side):
            chosen.add(w)
            cut += 1
        else:
            spare.append(w)
    need = 4*len(orig) - len(chosen)
    assert 0 <= need <= len(spare)
    chosen.update(spare[:need])
    word = sum(1 << i for i in chosen)
    assert word.bit_count() == 4*len(orig)
    assert syndrome(rows, word).bit_count() == 2*len(orig)-cut
    return word

