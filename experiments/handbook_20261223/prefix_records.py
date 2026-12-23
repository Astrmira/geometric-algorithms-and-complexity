"""前缀平移、反向输出删边与第一次例外重编码的精确核对。"""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import comb, prod
from random import Random


def reflected(edges, x, modulus, h, gap):
    """分两次删反向输出。步号相同的边在两岸都是匹配。"""
    n = len(x)
    outputs = Counter((u+x[j]) % modulus for u, j in edges)
    high = {y for y, a in outputs.items() if a > h}
    left = defaultdict(set)
    right = defaultdict(set)
    for u, j in edges:
        if (u+x[j]) % modulus not in high:
            left[u].add(j)
            right[(u-x[j]) % modulus].add(j)
    seen = Counter()
    expensive = set()
    for u, colors in left.items():
        for i in colors:
            v = (u-x[i]) % modulus
            for j in colors & right[v]:
                other = (v+x[j]) % modulus
                assert (other+x[i]) % modulus == (u+x[j]) % modulus
                assert (other, j) in edges
                seen[other, i] += 1
            if len(colors)+len(right[v]) > n+gap:
                expensive.add((u+x[i]) % modulus)
    assert all(a <= h for a in seen.values())
    assert len(expensive)*gap <= sum(seen.values())
    assert len(high)*h <= len(edges)
    killed = high | expensive
    a = Counter()
    b = Counter()
    kept = []
    for u, j in edges:
        if (u+x[j]) % modulus not in killed:
            v = (u-x[j]) % modulus
            kept.append((u, v))
            a[u] += 1
            b[v] += 1
    assert all(4*a[u]*b[v] <= (n+gap)**2 for u, v in kept)
    return killed, (len(high), len(expensive), len(kept))


def all_graphs():
    cases = 0
    counts = [0, 0, 0]
    for modulus in (3, 4):
        for x in ((0, 1, 2), (1, 1, 2), (2, 0, 2)):
            domain = list(product(range(modulus), range(len(x))))
            for mask in range(1 << len(domain)):
                edges = {e for i, e in enumerate(domain) if mask >> i & 1}
                for h, gap in ((1, 1), (2, 1)):
                    _, amounts = reflected(edges, x, modulus, h, gap)
                    for i, d in enumerate(amounts):
                        counts[i] += d
                    cases += 1
    assert min(counts) > 0
    print(f"穷举 {cases} 张带步号图及阈值组合，首次删除、再次删除、保留累计为 {counts}。")


def recode(tables, positions, words, mod, stats):
    """每次重编码后，重新依当前各层位置表建图。"""
    def output(z, r):
        return (z+sum(x[j] for x, j in zip(tables, r))) % mod

    k = len(tables)
    assert len(set(output(z, r) for z, r in words)) == len(words)
    if not k:
        assert all(z in positions[0] and not r for z, r in words)
        return
    banned = []
    for i, x in enumerate(tables):
        edges = {(u, j) for u in positions[i] for j in range(len(x))
                 if (u-x[j]) % mod in positions[i+1]}
        banned.append(reflected(edges, x, mod, 1, 1)[0])
    groups = defaultdict(list)
    safe = 0
    for z, r in words:
        u = z
        assert z in positions[0]
        for i, j in enumerate(r):
            x = tables[i][j]
            y = (u+x) % mod
            u = (u-x) % mod
            assert u in positions[i+1]
            if y in banned[i]:
                groups[r[:i]].append((y, r[i+1:], output(z, r)))
                stats["例外"] += 1
                break
        else:
            safe += 1
    # 用实际合法步重算所有普通路径的条数。
    paths = Counter({u: 1 for u in positions[0]})
    for i, layer in enumerate(tables):
        more = Counter()
        for u, count in paths.items():
            for x in layer:
                if (u+x) % mod not in banned[i] and (u-x) % mod in positions[i+1]:
                    more[(u-x) % mod] += count
        paths = more
    assert safe <= sum(paths.values())
    assert safe+sum(map(len, groups.values())) == len(words)
    stats["普通"] += safe
    for prefix, group in groups.items():
        i = len(prefix)
        q = sum(x[j] for x, j in zip(tables, prefix))
        layers = tables[i+1:]
        new = []
        for y, r, old in group:
            w = y+sum(x[j] for x, j in zip(layers, r))
            assert (w+2*q-old) % mod == 0
            new.append((y, r))
        states = [{y for y, _ in new}]
        for s in positions[i+2:]:
            states.append({(a+2*x) % mod for x in tables[i] for a in s})
        assert max(map(len, states)) <= max(map(len, positions))*len(tables[i])
        assert len(layers) < k
        recode(layers, states, new, mod, stats)


def selected_paths():
    rng = Random(21040)
    stats = Counter()
    cases = 0
    for mod in (7, 12, 19, 37, 101):
        for k in range(1, 6):
            for _ in range(10):
                tables = [tuple(rng.randrange(mod) for _ in range(rng.randrange(2, 5)))
                          for _ in range(k)]
                positions = [{z for z in range(mod) if rng.randrange(5)} for _ in range(k+1)]
                words = {}
                for z in sorted(positions[0]):
                    for steps in product(*(range(len(t)) for t in tables)):
                        u = z
                        for i, j in enumerate(steps):
                            u = (u-tables[i][j]) % mod
                            if u not in positions[i+1]:
                                break
                        else:
                            words[(2*z-u) % mod] = z, steps
                recode(tables, positions, list(words.values()), mod, stats)
                cases += 1
    assert min(stats["例外"], stats["普通"]) > 0
    print(f"复算 {cases} 份变位置表，递归重编码 {stats['例外']} 条，保留普通记录 {stats['普通']} 条。")


def boolean():
    # 比特分组重叠，每层方向各异，端表可任意稀疏。
    rng = Random(1037)
    cases = 0
    for d in range(2, 8):
        for k in range(1, 8):
            for _ in range(15):
                left = [rng.randrange(2) for _ in range(1 << d)]
                right = [rng.randrange(2) for _ in range(1 << d)]
                bound = sum(left)*sum(right)
                a = left
                for i in range(k):
                    n = rng.randint(1, d)
                    active = [(1 << j, rng.randrange(2)) for j in rng.sample(range(d), n)]
                    after = [0]*(1 << d)
                    for state, count in enumerate(a):
                        for bit, direction in active:
                            if bool(state & bit) == direction:
                                after[state ^ bit] += count
                    a = after
                    bound *= (n+1)**2//4
                assert sum(x*y for x, y in zip(a, right))**2 <= bound
                cases += 1
    for n in range(1, 100):
        for s in range(1, n+1):
            j = (n+s)//2
            assert comb(j, s)*comb(n-j+s, s) == max(
                comb(i, s)*comb(n-i+s, s) for i in range(s, n+1))
    print(f"重叠且定向的二进制路径核对 {cases} 份，另核对 4950 组多位翻转的精确块范数平方。")


def arithmetic():
    tested = 0
    for k in range(1, 9):
        delta = [Fraction(1, i+2) for i in range(k)]
        p = [prod(1+t for t in delta[i:]) for i in range(k+1)]
        e = [0]*(k+1)
        for i in reversed(range(k)):
            # 除去共同的根号二再算，避免根式近似。
            e[i] = 2*delta[i]*p[i+1]+4*e[i+1]
            assert e[i] == sum(2**(j-i+1)*(delta[j]*p[j+1]+e[j+1]) for j in range(i, k))
        assert e[0] == 2*sum(4**j*delta[j]*p[j+1] for j in range(k))
    for dims in ((1, 2), (2, 2, 2), (2, 3, 4), (4, 3, 1, 2)):
        d = sum(dims)
        words = {sum(3**j for j in range(d) if code >> j & 1) for code in range(1 << d)}
        layers = [range(sum(dims[:j]), sum(dims[:j+1])) for j in range(len(dims))]
        outputs = set()
        for start in words:
            for ids in product(*layers):
                z = start
                for i in ids:
                    z -= 3**i
                    if z not in words:
                        break
                else:
                    assert 2*start-z not in outputs
                    outputs.add(2*start-z)
        assert len(outputs)*2**len(dims) == len(words)*prod(dims)
        tested += len(outputs)
    print(f"递推展开逐段一致，三进制实例精确恢复 {tested} 个互异输出，均达到每层一半。")


def distances():
    """核对带负号的私有数字、后缀与零辅助平移的位置分离。"""
    widths = (2, 3, 2)
    bases = [3**n for n in widths]
    s = [(1 << n)*n-1 for n in widths]
    end = [a*b**3 for a, b in zip(bases, s)]
    shifts = [1]
    for v, n in zip(end, widths):
        shifts.append(shifts[-1]*v*n*n)
    choices = [range(n) for n in widths]
    aux = [range(n) for n in widths]
    ports = 0
    for slot, sign in enumerate((-1, 1, 1)):
        seen = set()
        for j in range(len(widths)+1):
            for v in product(*aux[:j]):
                for r in product(*choices[j:]):
                    for d in product(*(range(min(3, b)) for b in s)):
                        pos = sum(sign*di*a*b**slot*x for di, a, b, x in zip(d, bases, s, shifts))
                        pos += sum(3**ri*x for ri, x in zip(r, shifts[j:]))
                        pos -= sum(vi*h*x for vi, h, x in zip(v, end, shifts))
                        assert pos not in seen
                        seen.add(pos)
                        acc = pos
                        for i in range(len(widths)):
                            marker = acc % bases[i]
                            assert marker == (0 if i < j else 3**r[i-j])
                            acc = (acc-marker)//bases[i]
                            for t in range(3):
                                digit = (sign*acc) % s[i]
                                assert digit == (d[i] if t == slot else 0)
                                acc = (acc-sign*digit)//s[i]
                            assert (-acc) % (widths[i]**2) == (v[i] if i < j else 0)
                            acc = (acc+(v[i] if i < j else 0))//(widths[i]**2)
                        assert acc == 0
        ports += len(seen)
    print(f"三种私有槽合计复原 {ports} 个混合进制位置，全部识别到正确的前缀端。")


def grouped():
    rng = Random(1041)
    count = 0
    for steps in range(1, 81):
        for d in (1, 2, 7, 257):
            total = prev = part = 1
            j = 1
            for _ in range(steps):
                n = min(rng.getrandbits(rng.randint(0, 150))+1, d*total)
                part *= n
                total *= n
                if part >= 2**(16*j):
                    assert total <= d*prev**2*(1 << (32*j))
                    j += 1
                    prev = total
                    part = 1
            assert total < prev*(1 << (16*j))
            count += 1
    print(f"核对 {count} 份不均匀分层的截断、成段增长与未满尾段。")


if __name__ == "__main__":
    all_graphs()
    selected_paths()
    boolean()
    arithmetic()
    distances()
    grouped()
