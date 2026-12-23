"""笔记 934 的整数指派、真实借位、两码共同删重和前缀分离。"""
from collections import Counter
from fractions import Fraction
from itertools import product
from random import Random

from multiscale import require


def layer(n, s, scale, rng):
    """每个下标固定一次。枚举时不为新记录重取私有整数。"""
    w = [rng.randrange(scale//2, scale) for _ in range(n)]
    aa, bb, cc = [[rng.randrange(scale) for _ in range(s)] for _ in range(3)]
    v = n*n
    out, zstock = [], set()
    borrow = 0
    for r, subset in product(range(n), range(1 << n)):
        if not (subset >> r) & 1:
            continue
        x = w[r]
        raw = sum(y for j, y in enumerate(w) if subset >> j & 1)
        d = raw % scale
        remaining = (raw-x) % scale
        for zeta in range(v):
            z = d + scale*zeta
            zstock.add(z)
            for u in range(n):
                high, residue = divmod(z-x-scale*u, scale)
                debt = zeta-u-high
                require(debt in (0, 1) and residue == remaining, "低部借位不符")
                borrow += debt
                zstock.add(z-x-scale*u)
            for a, b, c in product(aa, bb, cc):
                av, bv, cv = x-a, x+b, x+c
                fv = bv+cv+z-av
                iv = fv-av+x
                require((fv, iv) == (x+d+a+b+c+scale*zeta, fv+a), "双编号展开不符")
                require(0 <= fv <= iv < 3*scale*v, "本层模数之外的进位过大")
                out.append((fv, iv, x))
    require(len(zstock) <= (1 << n)*(v+n), "平移前后位置并超过上限")
    return out, borrow, w


def audit(spec, seed):
    rng, prefix = Random(seed), 1
    layers, jumps = [], []
    loss, total, debt, scale_sum = Fraction(0), 0, 0, 0
    for i, (n, s) in enumerate(spec):
        count = n*(1 << (n-1))*s**3
        scale = 256*(len(spec)-i)**2*prefix*count
        require(scale > 3*scale_sum, "低层不足以排除自由数字单独变化")
        out, borrow, w = layer(n, s, scale, rng)
        require(len(out) == count*n*n, "本层漏掉记录")
        loss += Fraction(8*prefix*count, scale)
        layers.append(out)
        jumps.append([(x, scale) for x in w])
        prefix *= len(out)
        scale_sum += scale*n*n
        total = scale*n*n
        debt += borrow
    require(loss < Fraction(1, 2), "并界不足以留下半数")
    fc, ic = Counter(), Counter()
    for record in product(*layers):
        fc[sum(i[0] for i in record)] += 1
        ic[sum(i[1] for i in record)] += 1
    kept, spoiled = 0, [0, 0, 0]
    for record in product(*layers):
        f = sum(i[0] for i in record)
        g = sum(i[1] for i in record)
        require(0 <= f <= g < 16*total, "最高位无法先模回读")
        bad = int(fc[f] > 1)+2*int(ic[g] > 1)
        if bad:
            spoiled[bad-1] += 1
        else:
            kept += 1
    require(2*kept >= prefix and kept+sum(spoiled) == prefix, "样例未留下半数")
    # 统计全部平移，允许不同比特段的首尾宽度不同。
    shifts = 0
    for choice in product(*jumps):
        existing, before = {0}, {0}
        for (x, scale), (n, _) in zip(choice, spec):
            part = {y+x+scale*u for y in before for u in range(n)}
            require(len(part) == len(before)*n and part.isdisjoint(existing), "跨前缀位移重合")
            require(min(part) >= scale//2 and max(part) < 2*scale*n*n, "时刻跨层")
            existing.update(part)
            before = part
        shifts += len(existing)
    return prefix, kept, *spoiled, debt, shifts


def main():
    # 两层组仅缩短三枚私有数字，保留实际的层间放缩、借位和跨层相消。
    cases = [audit(spec, seed) for spec in (((2, 7),), ((3, 5),), ((2, 2), (2, 3)))
             for seed in range(4, 13)]
    results = list(map(sum, zip(*cases)))
    require(all(results), "未覆盖三种删重情况或真实借位")
    print("原记录、保留记录、仅第一码重合、仅第二码重合、两码均重合、借位、前缀平移", *results)


if __name__ == "__main__":
    main()
