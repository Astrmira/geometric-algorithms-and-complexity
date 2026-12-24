"""笔记 1207–1215。核验两套整数时刻表、实际重叠、三次范数与带进位的译码。"""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import comb, prod
from random import Random


def ceildiv(a, b):
    return (a+b-1)//b


def compressed(n):
    """按 1210 找出平方和过关的一组权，并保留每个反向输出的一个原像。"""
    c = 1 << n
    p = n*c//4+1
    v = n*n
    assert p % 2
    source = Random(63491+n)
    for _ in range(256):
        weights = [source.randrange(p) for _ in range(n)]
        sums = [0]
        for g in weights:
            sums += [s+g for s in sums]
        multi, kept = Counter(), {}
        for mask, r in product(range(c), range(n)):
            if mask & (1 << r):
                continue
            x = p+weights[r]
            z = (sums[mask]+weights[r]) % p
            y = (x+z) % p
            multi[y] += 1
            kept[y] = (x, z)
        if sum(t*t for t in multi.values()) <= 3*n*c//2:
            break
    else:
        raise AssertionError("没有在指定种子下命中低二次矩样本")
    assert 6*len(kept) >= n*c and sum(multi.values()) == n*c//2
    return p, v, tuple(kept.values())


def check_compression(n):
    p, v, kept = compressed(n)
    codes, zvals, stock = set(), set(), set()
    for (x, low), top in product(kept, range(v)):
        z = low+p*top
        zvals.add(z)
        f = (x+z) % (p*v)
        assert f not in codes
        codes.add(f)
    # 移后区间对所有最高位和所有辅助数取并，负的最高位也必须计入。
    for x, low in kept:
        for diff in range(1-n, v):
            stock.add(low-x+p*diff)
    assert 6*len(codes) >= n*(1 << n)*v
    assert len(zvals) <= (1 << n)*v
    assert len(zvals | stock) <= (1 << n)*(v+n+1)
    assert all(0 < x+p*(n-1) < p*v for x, _ in kept)
    return len(codes)


def high(n, length):
    """完整的 1207 高层数字。储存余数，只在小规模时枚举全部私有整数。"""
    w = (n-2)//3
    zcount, dcount = comb(n, w+1), comb(n, w)
    s = n*zcount
    s -= 1-s % 2
    v, p = n*n, 3**n
    base = p*s**3
    assert 2*(length-1) < s and 2*dcount <= zcount
    m = n
    records, terminals = [], set()
    for r in range(n):
        x = 3**r
        for subset in combinations([j for j in range(n) if j != r], w):
            d = sum(3**i for i in subset)
            for top in range(v):
                z = x+d+top*base
                terminals.add(z-x)
                records.append((x, z))
    assert len(records) == (w+1)*zcount*v
    # 单独固定负槽自己的平移指标后，其余私有平移与私人数字应可逆。
    shifts = [2*p*(i+s*j+s*s*k) for i, j, k in product(range(length), repeat=3)]
    terminal_centers = {z-t for z in terminals for t in shifts}
    assert len(terminal_centers) == len(terminals)*length**3
    overlaps = Counter(-p*a-t for a in range(s) for t in shifts)
    assert max(overlaps.values()) == length
    for sign, factor, step in ((-1, 1, 1), (1, 1, s), (1, 1, s*s),
                               (-1, 2, 1), (1, 2, s), (1, 2, s*s)):
        # 固定最高位后，按每个真实指数计数。再乘最高位的选择数。
        shifted = {sign*factor*p*a*step-t for a in range(s) for t in shifts}
        assert len(shifted)*m <= (s+2*length)*m*length**2
    assert len({z-t-base*u for z in terminals for t in shifts for u in range(m)}) <= (
        dcount*(v+m-1)*length**3)
    if n != 2:
        return len(records), len(terminal_centers)
    mod = base*v
    raw = [set(), set()]
    for (x, z), (a, b, c) in product(records, product(range(s), repeat=3)):
        av, bv, cv = x-p*a, x+p*s*b, x+p*s*s*c
        f = bv+cv+z-av
        for j, code in enumerate((f, f-av+x)):
            key = code % mod
            assert key not in raw[j]
            raw[j].add(key)
    # 把压缩低位、高位和顶位拼接，逐层用实际贡献还原，覆盖最高位进位。
    lp, lv, low = compressed(2)
    small = lp*lv
    seen = [set(), set()]
    for (x, z), (a, b, c), (i, j, k), (y, e), t in product(
            records, product(range(s), repeat=3), product(range(3), repeat=3),
            low, range(lv)):
        ta = x-p*a-mod*i
        tb = x+p*s*b+mod*3*j
        tc = x+p*s*s*c+mod*9*k
        av, bv, cv = y+small*ta, y+small*tb, y+small*tc
        zv, tv = e+lp*t+small*z, y+small*x
        f = bv+cv+zv-av
        for index, code in enumerate((f, f-av+tv)):
            key = code % (small*mod*27)
            assert key not in seen[index]
            seen[index].add(key)
    assert len(seen[0]) == len(seen[1]) == len(records)*s**3*27*len(low)*lv
    return len(seen[0]), len(terminal_centers)


def menus():
    """异构低位的真平移逐条重组。高位段检查跨段分离和七个槽的共同库存。"""
    ns = (2, 3, 2)
    src = [compressed(n) for n in ns]
    levels = [1]
    for p, v, _ in src:
        levels.append(levels[-1]*p*v)
    b = 5
    span = 8*b*levels[-1]*32
    offsets = sorted(sum(w*p*u for w, (p, v, _), u in zip(levels, src, us))
                     for us in product(*(range(n) for n in ns)))
    assert len(set(offsets)) == prod(ns)
    total, count = 0, 0
    for record in product(*(lst for p, v, lst in src)):
        x = sum(w*a for w, (a, z) in zip(levels, record))
        blocks = [(0, b)]
        for i in range(1, len(ns)+1):
            axes = [range(n) for n in ns[:i]]
            if i < len(ns):
                axes[-1] = range(ceildiv(ns[i-1], (i+1)**2))
            for us in product(*axes):
                u = sum(w*(a+p*z) for w, (p, v, _), (a, _), z in zip(levels, src, record, us))
                blocks.append((8*b*u, b))
        for j in range(1, 16):
            width = b << j
            assert width <= span//16
            choice = offsets[::1 << j]
            assert len(choice) == ceildiv(prod(ns), 1 << j)
            centers = set()
            for u in choice:
                low = 8*b*(x+u)
                assert 0 < low < span//16
                centers.add(8*b*x-low)
                blocks.append((span*j+low, width))
            assert centers == {-8*b*u for u in choice}
        blocks.sort()
        assert all(t-u >= a+c for (u, a), (t, c) in zip(blocks, blocks[1:]))
        total += len(blocks)
        count += 1
    return count, total


def norm_bounds():
    """用整数移去三次根，检查各层精确度数和反向输出唯一性。"""
    edges, bounds = 0, 0
    for n in range(2, 15):
        w = (n-2)//3
        raw = {sum(3**i for i in tup) for tup in combinations(range(n), w+1)}
        lower = {sum(3**i for i in tup) for tup in combinations(range(n), w)}
        data = [(u, u-3**i, u+3**i) for u, i in product(raw, range(n)) if u-3**i in lower]
        assert set(Counter(u for u, v, y in data).values()) == {w+1}
        assert set(Counter(v for u, v, y in data).values()) == {n-w}
        assert len({y for u, v, y in data}) == len(data)
        edges += len(data)
    for n in range(1, 513):
        for i in range(n+1):
            assert 27*i*(n-i)**2 <= 4*n**3
            bounds += 1
    return edges, bounds


def low_profile():
    """只用整数计算加权总价及末端体积。精度参数取二的整数幂。"""
    samples, scales = 0, 0
    for j in range(10, 19):
        ell, b = 1 << j, 4096*j
        goal = ceildiv(16384*ell, b)
        ns, d = [4], 4
        while d < goal:
            n = min(d, ceildiv(goal, d))
            ns.append(n)
            d *= n
        q, z = 1, 1
        coeff = Fraction(0)
        for n in ns:
            r = (n*(1 << (n-2))+1)*n*n
            coeff += Fraction(r.bit_length(), z)
            scales += r.bit_length()
            q *= r
            z *= (1 << n)*n*n
        h = len(ns)
        assert (1 << (2*h))*q >= z*d
        assert (1 << (2*h))*q <= 2*z*d
        assert coeff < 64 and b*d >= 16384*ell
        assert (8*b*q).bit_length() < ell
        samples += 1
    return samples, scales


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("各奇进制低位的保留记录总数", sum(check_compression(n) for n in range(2, 12)))
    print("完整双码拼接数及末状态中心数", high(2, 2))
    print("非空剩余词记录数及末状态中心数", high(5, 3))
    print("低位表数量与逐段分隔项数", menus())
    print("三分之一重量邻接边数与三次范数整数界数", norm_bounds())
    print("低位参数样本与按进制位长汇总的尺度上界项数", low_profile())


if __name__ == "__main__":
    main()
