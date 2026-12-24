"""对 1348–1356 的切换构造、分支质量、取键和共线登记作独立有限核验。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product


def switches():
    """在小字母表中遍历可用的切换和所有严格前缀。"""
    pencils = nodes = 0
    for h in range(1, 6):
        for k in (1, 2, 3):
            x = 2**k
            base = 2**(10*(6+3+1))
            for digits in product((0, 1, 2), repeat=h):
                y = sum(8 * base**j * 2**(digits[j]+k) for j in range(h))
                pieces = []
                lines = set()
                for d in range(h+1):
                    for word in product((0, 1), repeat=d):
                        a = b = 0
                        for bit, j in zip(word, range(h-1, h-1-d, -1)):
                            if bit:
                                a += 8 * base**j * 2**digits[j]
                            else:
                                b += 8 * base**j * 2**(digits[j]+k)
                        if d < h:
                            j = h-1-d
                            a += base**j
                            b += base**j
                        assert (a, b) not in lines
                        lines.add((a, b))
                        right = F(1024*(y-b)+1, 1024*x)
                        assert right > a
                        if d == h:
                            assert a*x+b == y
                        else:
                            target = 8 * base**j * 2**digits[j]
                            assert F(target, 2) < right-a < 2*target
                        pieces.append((a, right))
                pieces.sort()
                assert len(pieces) == 2**(h+1)-1
                assert all(p[1] < q[0] for p, q in zip(pieces, pieces[1:]))
                pencils += 1
                nodes += len(pieces)
    # 检查随机字的边缘密度估计，含随横档改变的常数下标。
    tests = 0
    for kmax in range(2, 6):
        for d in range(4):
            for pattern in product((0, 1), repeat=d):
                table = Counter()
                for k in range(1, kmax+1):
                    for idx in product(range(kmax), repeat=d):
                        word = tuple(i+(1-b)*k for i, b in zip(idx, pattern))
                        table[word, k] += 1
                counts = Counter(w for w, _ in table)
                for cap in range(1, kmax):
                    worst = sum(min(cap, v) for v in counts.values())
                    assert max(table.values()) == 1
                    assert worst <= (2*kmax)**d * cap
                    tests += 1
    return pencils, nodes, tests


def mass_checks():
    """测试两端落在同侧的真实联合质量与条件边缘概率。"""
    cases = 0
    for total in range(2, 61):
        for a, b, c in combinations_with_replacement(range(total+1), 3):
            ll, lr, rl, rr = a, b-a, c-b, total-c
            p, q = ll+lr, ll+rl
            charge = max(p*q, (total-p)*(total-q))
            assert total*(p+q) == total**2+p*q-(total-p)*(total-q)
            if 16*charge <= total**2:
                assert total * max(ll, rr) <= 16*charge
                cases += 1
    # 枚举父投影与小球。夹在二者之间的质量用同一条件集归一。
    values = (0, 1, 3, 6)
    grid = tuple(product(values, repeat=2))
    masses = tuple(1+(5*y+7*x)%9 for x, y in grid)
    boxes = tuple((a, b) for a in values for b in values if a <= b)
    checked = 0
    for left, right in boxes:
        for bottom, top in boxes:
            for z, w in grid:
                if not (left <= z <= right and bottom <= w <= top):
                    continue
                for small in range(0, min(z-left, right-z)+1):
                    cond = [(x, wt) for (x, y), wt in zip(grid, masses)
                            if bottom <= y <= top]
                    inside = sum(wt for x, wt in cond if abs(x-z) <= small)
                    parent = sum(wt for x, wt in cond if left <= x <= right)
                    large = max(right-z, z-left)
                    outer = sum(wt for x, wt in cond if abs(x-z) <= large)
                    assert 0 < inside <= parent <= outer
                    assert 1-F(inside, parent) <= 1-F(inside, outer)
                    checked += 1
    return cases, checked


def intervals():
    """对有并列、有重复、不相交以及只在闭端点相交的输入作精确计算。"""
    pool = tuple(combinations_with_replacement(range(4), 2))
    tests = 0
    for family in combinations_with_replacement(pool, 4):
        for raw in ((1, 1, 1, 1), (7, 1, 2, 5), (0, 3, 2, 8)):
            for m in (1, 2, 3, 5):
                limit = sum(raw)
                # 在同一标号处，最后一份额外概率对应行未使用该标号。
                total = limit+3
                blocks = []
                keys = []
                cur = []
                for j in sorted(range(4), key=lambda t: family[t][1]):
                    a, b = family[j]
                    if keys and a <= keys[-1]:
                        continue
                    cur.append(j)
                    if m*sum(raw[t] for t in cur) >= total:
                        keys.append(b)
                        blocks.append(cur)
                        cur = []
                lost = sum(raw[j] for j, (a, b) in enumerate(family)
                           if not any(a <= k <= b for k in keys))
                assert m*lost < (len(keys)+1)*total
                for before, after in combinations(blocks, 2):
                    assert all(family[i][1] < family[j][0] for i in before for j in after)
                # 子集反演给出每个支撑恰好出现的样本权，无需枚举有序样本。
                ways = {}
                packing_sum = 0
                for mask in range(16):
                    active = [i for i in range(4) if mask & (1 << i)]
                    ways[mask] = (3+sum(raw[i] for i in active))**m-sum(
                        count for sub, count in ways.items() if sub & mask == sub)
                    assert ways[mask] >= 0
                    best = 0
                    for code in range(mask+1):
                        if mask & code != code:
                            continue
                        chosen = [family[i] for i in active if code & (1 << i)]
                        if all(x[1] < y[0] for x, y in combinations(chosen, 2)):
                            best = max(best, len(chosen))
                    packing_sum += ways[mask]*best
                assert sum(ways.values()) == total**m
                assert 2*packing_sum >= len(blocks)*total**m
                tests += 1
    # 任意连续闭区间上的半质量取整。
    checks = 0
    for masses in product(range(5), repeat=5):
        marks = set()
        cum = 0
        for i, val in enumerate(masses):
            if (cum+val)//3 > cum//3:
                marks.add(i)
            cum += val
        assert 3*len(marks) <= cum
        for a, b in combinations_with_replacement(range(5), 2):
            if sum(masses[a:b+1]) >= 3:
                assert any(a <= i <= b for i in marks)
            checks += 1
    return tests, checks


def paths():
    """截断中位树允许任意查找值、重复值和恰好等于阈值的叶子。"""
    def search(values, d, target):
        out = set()
        while 8*len(values) > d:
            key = values[len(values)//2]
            out.add(key)
            if key == target:
                break
            values = ([v for v in values if v < key] if target < key
                      else [v for v in values if v > key])
        return out

    tests = 0
    for dist in product((0, 1, 2, 5), repeat=5):
        values = [2*i for i, cnt in enumerate(dist) for _ in range(cnt)]
        if not values:
            continue
        for d in {1, len(values), (len(values)+1)//2}:
            paths_by_value = {v: search(values, d, v) for v in range(-1, 10)}
            for t, route in paths_by_value.items():
                errors = sum(not any(min(v, t) <= x <= max(v, t)
                                     for x in route & paths_by_value[v]) for v in values)
                assert 8*errors <= d
                tests += 1
    return tests


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    pencil, nodes, marginal = switches()
    cases, projections = mass_checks()
    blocks, cuts = intervals()
    print(f"核对 {pencil:,} 个共点线束、{nodes:,} 个树节点、{marginal:,} 组档号边缘界。")
    print(f"核对 {cases:,} 组二元联合质量、{projections:,} 组条件投影。")
    print(f"核对 {blocks:,} 组分块和样本装填、{cuts:,} 个半质量区间、{paths():,} 组截断搜索路径。")
