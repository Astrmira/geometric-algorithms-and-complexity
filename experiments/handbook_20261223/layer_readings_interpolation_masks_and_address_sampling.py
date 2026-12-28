"""有限核验分层读数、行激活递推、保留地址和恢复树的计数。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import prod


def measured_integers():
    # 每层的后两项有精确关系或小于门槛的余量。
    q = 3
    seed = [1, 37, F(1, 10), 10000, 370000, 1000, 10**8, 37*10**8, 10**7]
    data = []
    chosen = []
    recovered = 0
    old = 0
    perturb = F(1, 100)
    for j in range(3):
        scale = 10000**j
        threshold = F(scale, 2)
        assert q*old < threshold
        selected = []
        for a, b, c in [(1, 0, 0), (0, 1, 0), (1, 2, 0), (3, -1, 0), (1, 0, 1)]:
            row = [0]*len(seed)
            row[3*j:3*j+3] = [a, b, c]
            data.append(row)
            u = sum(x*y for x, y in zip(row, seed))
            old += abs(u)
            scale_factor = F(len(data)+10, 10)
            for coeff in product(range(-q, q+1), repeat=1+len(selected)):
                if coeff[0] <= 0:
                    continue
                diff = coeff[0]*u-sum(r*v for r, (v, _) in zip(coeff[1:], selected))
                if abs(diff) >= threshold:
                    continue
                recon = sum(F(r, coeff[0])*mult/scale_factor*(v/mult+perturb)
                            for r, (v, mult) in zip(coeff[1:], selected))
                assert abs(u/scale_factor+perturb-recon) < threshold+perturb*(1+2*q*len(selected))
                recovered += 1
                break
            else:
                selected.append((u, scale_factor))
                chosen.append(row)
        assert len(selected) == 2
    values = set()
    for bits in product(range(q+1), repeat=len(chosen)):
        z = [sum(a*b for a, b in zip(bits, col)) for col in zip(*chosen)]
        values.add(sum(x*y for x, y in zip(seed, z)))
    assert len(values) == (q+1)**len(chosen)
    assert len(values) <= prod(1+q*sum(map(abs, col)) for col in zip(*data))
    return recovered, len(values)


def volumes():
    # 一列极薄、另一列较厚，分别出现新方向和放大已有方向两种更新。
    def det(old):
        a = sum(x*x for x, _ in old)
        b = sum(x*y for x, y in old)
        c = sum(y*y for _, y in old)
        return a*c-b*b or a+c or F(1)
    old = []
    for d in (1, 13, 23):
        old.append((F(d, 1000), F(0)))
    start = det(old)
    old.append((F(1, 10), F(1, 10000)))
    assert det(old) == start/10**8
    for s in range(1, 31):
        a = sum(x*x for x, _ in old)
        b = sum(x*y for x, y in old)
        c = sum(y*y for _, y in old)
        x, y = F(s-10, 101), F(2*s-5, 77)
        factor = (c*x*x-2*b*x*y+a*y*y)/det(old)
        assert det(old+[(x, y)]) == (1+factor)*det(old)
        old.append((x, y))
    return len(old)


def masks():
    # 所有数值用有理数计算。相同叶数和余量仅保留最小节省。
    checks = 0
    for h in (5, 6, 9):
        for x in sorted({F(j, 20) for j in range(10, 101)} | {F(150, 41), F(10, 3)}):
            v = x+h-5
            def gain(y, a):
                return min(1, max(y/a, (y+3-a)/2))
            def both(y, a):
                first = gain(y, a)
                return first+gain(y-first, a)
            g = max(F(0), x-3)
            leaf = min(x, 1+gain(x, 5))
            assert leaf <= min(v, 1+gain(v, h))
            best = {(0, F(0)): F(0), (1, v-leaf): leaf}
            for height in range(1, 3 if x <= 4 else 6):
                size = 2**height
                new = {(0, F(0)): F(0)}
                for ((i, p), a), ((j, q), b) in product(best.items(), repeat=2):
                    k = i+j
                    if not k:
                        continue
                    s = v if k == size else max(p, q)
                    y = s-h+5
                    child = max(i, j) == size//2
                    assert 0 <= y <= 5
                    extra = both(y, 5)
                    if child:
                        extra = max(g, extra)
                    if x > 4:
                        if k == size:
                            extra = (x-1)/2
                        elif child:
                            extra = g
                    assert extra <= y
                    assert extra <= max(both(s, h), g if child else 0)
                    state = k, s-extra
                    new[state] = min(new.get(state, 1000), a+b+extra)
                best = new
                if height == 1:
                    continue
                for (k, _), saving in best.items():
                    if not k:
                        continue
                    if x <= 4:
                        need = k*(x-1+F(1, 50))
                    elif k < size:
                        need = k*(x-1+(5-x)/16)
                    else:
                        need = k*(x-1+(5-x)/2)-2
                    assert saving >= need
                    checks += 1
    return checks


def addresses():
    # 穷举非重地址的所有子集，比较真实命中概率和贪心不交组的下界。
    lists = [{0, 1+p%6, 1+(p*5+2)%7} for p in range(18)]
    threshold = 7
    hot = {i for i in range(8) if sum(i in r for r in lists) >= threshold}
    cold = sorted(set().union(*lists)-hot)
    assert 0 in hot and cold
    total = 0
    for shift in range(18):
        groups = [set().union(*(lists[(shift+i+j)%18] for j in range(3)))-hot
                  for i in range(0, 18, 3)]
        used = set()
        lower_fail = F(1)
        count = 0
        for g in groups:
            if not used & g:
                lower_fail *= 1-F(1, 2)**len(g)
                used.update(g)
                count += 1
        assert count*(1+9*threshold) >= len(groups)
        success = 0
        for k in range(len(cold)+1):
            for sub in combinations(cold, k):
                success += any(g <= set(sub) for g in groups)
                total += 1
        assert F(success, 2**len(cold)) >= 1-lower_fail
    return total


def leaf_positions():
    count = 0
    for height in range(1, 5):
        k = 2**height
        for mask in range(1, 1 << k):
            fixed = {k+i for i in range(k) if mask & (1 << i)}
            for i in range(k-1, 0, -1):
                if 2*i in fixed and 2*i+1 in fixed:
                    fixed.add(i)
            paid = fixed | {i//2 for i in fixed}
            leaves = mask.bit_count()
            assert len(paid-{0, 1})*k >= (2*k-2)*leaves
            count += 1
    return count


def real_gaps():
    # 每层若干行共用两种弦高。取端点后由其余点的弦高恢复纵坐标。
    count = 0
    for e in range(6):
        t = F(1, 3**(100*(6-e)))
        for a, b in product(range(1, 4), repeat=2):
            xx = [F(j, j+7) for j in range(10)]
            yy = [a*x-b+t*(a*x*x+b*x**3) for x in xx]
            for i, j, k in combinations(range(len(xx)), 3):
                r, s, u = xx[i], xx[j], xx[k]
                z = (u-s)/(u-r)*yy[i]+(s-r)/(u-r)*yy[k]
                assert yy[j]-z == t*(s-r)*(s-u)*(a+b*(r+s+u))
                count += 1
    return count


if __name__ == "__main__":
    a, b = measured_integers()
    print(f"分层整数读数恢复 {a} 项，混合系数和互异 {b} 项，体积递推矩阵共 {volumes()} 行。")
    print(f"恢复树指数状态 {masks()} 项，指定叶位集合 {leaf_positions()} 个。")
    print(f"重地址与随机保留 {addresses()} 种，端点插值及弦高恒等式 {real_gaps()} 条，均通过。")
