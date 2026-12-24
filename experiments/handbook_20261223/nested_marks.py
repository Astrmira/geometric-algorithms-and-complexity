"""精确复算树分割、相邻高值块的结算和参数格的两个刺点。"""

from fractions import Fraction as F
from itertools import product
from random import Random


def check_forest():
    """穷举叶序和选择，与逐区间动态上界逐项比对。"""
    n, s, q = 6, 4, 4
    intervals = [(a, b) for a in range(s) for b in range(a + 1, s + 1)]
    trials = marks = selections = 0
    for labels in product(range(s), repeat=n):
        for balanced in (False, True):
            used = []

            def rec(left, right):
                nonlocal marks, selections
                if right - left == 1:
                    v = {(a, b): int(a <= labels[left] < b) for a, b in intervals}
                else:
                    mid = (left + right) // 2 if balanced else right - 1
                    x, y = rec(left, mid), rec(mid, right)
                    v = {i: x[i] + y[i] for i in intervals}
                for a, b in intervals:
                    if a + 1 == b:
                        v[a, b] = min(v[a, b], q // 4)
                while v[0, s] >= q:
                    def after(i, j, t):
                        if i < t < j:
                            return max(v[i, t], v[t, j])
                        return v[i, j]

                    t = min(range(1, s), key=lambda d: sum(after(i, j, d) for i, j in intervals))
                    w = {(i, j): after(i, j, t) for i, j in intervals}
                    assert sum(w.values()) < sum(v.values())
                    v = w
                    used.append((left, right, t))
                    marks += 1

                for mask in range(1 << (right - left)):
                    chosen = [i for i in range(left, right) if mask >> (i-left) & 1]
                    if len(set(labels[i] for i in chosen)) != len(chosen):
                        continue
                    selections += 1
                    split = False
                    for lo, hi, cut in used:
                        if left <= lo and hi <= right:
                            sides = {labels[i] < cut for i in chosen if lo <= i < hi}
                            if len(sides) == 2:
                                split = True
                                break
                    if not split:
                        assert len(chosen) < q
                        for a, b in intervals:
                            assert sum(a <= labels[i] < b for i in chosen) <= v[a, b]
                return v

            rec(0, n)
            trials += 1
    print(f"小树与逐项选权核对通过，共 {trials} 棵树、{selections} 份选择、{marks} 个分界。")


def check_profiles():
    """在不同路径分布下检验连续小块的下降量和共享分界。"""
    random = Random(1426)
    cases = gaps = pivots = 0
    for k in (1, 2, 3, 4):
        size = 1 << k
        for _ in range(200):
            paths = [random.randrange(1, 1 << size) for _ in range(100)]
            v = {(a, b): sum(bool(p & ((1 << b)-(1 << a))) for p in paths)
                 for a in range(size+1) for b in range(a, size+1)}
            high = [i for i in range(size) if v[i, i+1] >= random.randrange(27, 74)]
            if not high:
                high = [0]
            segments = [(0, high[0]+1)]
            segments += [(a, b+1) for a, b in zip(high, high[1:])]
            segments += [(high[-1], size)]
            gaps += len(segments)
            assert all(sum(a <= i < b for a, b in segments) <= 2 for i in range(size))
            max_gain = 0
            for i in high:
                for a in range(i+1):
                    for b in range(i+1, size+1):
                        gain = v[a, b] - max(v[a, i+1], v[i, b])
                        for t in (i, i+1):
                            assert 0 <= gain <= v[a, b] - max(v[a, t], v[t, b])
                        max_gain = max(gain, max_gain)
                        pivots += 1
            assert v[0, size] <= max(v[a, b] for a, b in segments) + (k+1)*max_gain
            for a in range(size):
                for b in range(a+1, size+1):
                    for t in range(a, b):
                        assert v[a, t+1]+v[t, b] >= v[a, b]+v[t, t+1]
            cases += 1
    print(f"区间容量复算通过，共 {cases} 张表、{gaps} 个相邻区间、{pivots} 次共用分界检验。")


def check_accounts():
    """在包含大合并和小旁支的森林上独立记账，费用按总下降及首项分开。"""
    random = Random(1425)
    size, q, a, m = 8, 256, 16, 2
    spans = [(u, v) for u in range(size) for v in range(u+1, size+1)]
    all_gaps = first = charged = phases = originals = merged = 0
    for _ in range(40):
        # 每棵树分为四条长链，再将这四条长链接成二叉树。
        live = []
        counts = dict(drops=0, rises=0, costs=0, changes=0)

        def chain(children):
            nonlocal phases, first, charged, all_gaps, originals
            v = {key: sum(child[key] for child in children) for key in spans}
            change = a
            taken = set()
            ranges = []
            floor = 0

            def update(w):
                nonlocal v, change
                tracked = [(0, size)] + [(u, u+1) for u in range(size)]
                change += sum(abs(v[key]-w[key]) for key in tracked)
                counts["changes"] += sum(abs(v[key]-w[key]) for key in tracked)
                counts["drops"] += sum(max(0, v[key]-w[key]) for key in tracked[1:])
                v = w

            for step in range(160):
                if not children and step == 0:
                    row = [q//2 if i in (1, 4, 6) else 0 for i in range(size)]
                else:
                    row = [0]*size
                    row[random.randrange(size)] = random.randrange(1, 6)
                counts["rises"] += sum(row)
                originals += sum(row)
                update({key: v[key]+sum(row[key[0]:key[1]]) for key in spans})
                for turn in range(2*size+1):
                    if change >= a:
                        phases += 1
                        change = 0
                        top = v[0, size]
                        high = [i for i in range(size) if v[i, i+1] >= top-3*a]
                        floor = max(0, top-3*a//2)
                        taken = set()
                        ranges = []
                        if high:
                            ranges = [(0, high[0]+1, [high[0]])]
                            ranges += [(l, r+1, [l, r]) for l, r in zip(high, high[1:])]
                            ranges += [(high[-1], size, [high[-1]])]
                    if 4*v[0, size] < 3*q:
                        break
                    assert 2*floor <= 2*v[0, size]-a
                    for i in range(size):
                        if i in high:
                            assert v[i, i+1] >= v[0, size]-4*a
                        else:
                            assert 2*v[i, i+1] <= 2*floor-a
                    for u, z, ends in ranges:
                        target = max([floor]+[v[i, i+1] for i in ends])
                        l = u+int(u in ends)
                        r = z-int(z-1 in ends)
                        inside = v[l, r] if l < r else 0
                        if v[u, z] > target+m and inside <= target:
                            if (u, z) in taken:
                                charged += 1
                                counts["costs"] += m
                            else:
                                first += 1
                                taken.add((u, z))
                            all_gaps += 1
                            for t in sorted({l, r}):
                                if u < t < z:
                                    update({(i, j): max(v[i, t], v[t, j]) if i < t < j else v[i, j]
                                            for i, j in spans})
                            assert v[u, z] <= target
                            break
                    else:
                        # 同时允许来自其他块的分割。
                        if not high and turn == 0:
                            mx = max(range(size), key=lambda i: v[i, i+1])
                            cuts = (mx, mx+1)
                        elif random.randrange(5) == 0:
                            cuts = (random.randrange(1, size),)
                        else:
                            break
                        for t in cuts:
                            update({(i, j): max(v[i, t], v[t, j]) if i < t < j else v[i, j]
                                    for i, j in spans})
                        break
                else:
                    raise AssertionError("局部切割没有按预期终止")
            return v

        live = [chain([]) for _ in range(4)]
        while len(live) > 1:
            live = [chain(live[j:j+2]) for j in range(0, len(live), 2)]
            merged += len(live)
        assert counts["drops"] <= counts["rises"]
        assert counts["changes"] <= 4*counts["rises"]
        assert counts["costs"] <= 2*(counts["rises"]+counts["drops"])
    assert 0 < charged and first <= phases*(size+1) and first+charged == all_gaps
    print(f"分段费用核对通过，原始权 {originals}，{merged} 次大合并、{phases} 段、{first} 次首项、{charged} 次后续分割。")


def check_reversal():
    windows = 0
    for d in range(9, 14):
        n = 1 << d
        rev = [int(f"{i:0{d}b}"[::-1], 2) for i in range(n)]
        for j in range(3, d-2):
            stride = n >> (j-1)
            length = 1 << (j-1)
            for i in range(0, n, length):
                assert sorted(rev[i:i+length]) == list(range(rev[i], n, stride))
                windows += 1
            assert 4*(1 << (j+1))*(4*(n >> j)+1) <= 40*n
    for k in range(12, 61):
        height = ((1 << (6*k))+k-1)//k
        assert 16*k*k*(1 << (4*k)) < 22*height
        assert 64*k*(1 << (2*k)) <= 100*height
    print(f"位逆序完整剩余类和尺度余量核对通过，共 {windows} 个窗口及 49 组大参数。")


def check_squares():
    """以有理数检查弦和基边给出的竖截面，使用两条参数互异的直线。"""
    cases = low = upper = 0
    for x1, x2, t in product(range(7), range(7), range(1, 6)):
        if not x1 < t < x2:
            continue
        for height, slope, diff, shift, offset in product((0, 1, 10, 2000), (-1, 0, 1),
                                                         (-1, 0, 1), (-1, 0, 1), (-1, 0, 1)):
            def line(j, x):
                return height+F(offset, 3)+F(slope, 6)*(x-3)+j*(F(diff, 4)+F(shift, 10)*(x-3))

            if min(line(j, x) for x in (-600, 606) for j in (0, 1)) < 0:
                continue
            y1, y2 = line(0, x1), line(1, x2)
            nodes = [(-600, F(0)), (x1, y1), (x2, y2), (606, F(0)), (3, F(2000))]
            roof = max((a*(v-t)+b*(t-u))/(v-u) for u, a in nodes for v, b in nodes if u <= t <= v and u < v)
            for j in (0, 1):
                below = line(j, t)-3
                above = line(j, t)+3
                if below >= 0:
                    assert below <= roof
                    low += 1
                else:
                    assert 0 <= above <= roof
                    upper += 1
                cases += 1
    assert low and upper
    print(f"参数格复算通过，共 {cases} 个有理数样本，低点命中 {low} 次、高点命中 {upper} 次。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    check_forest()
    check_profiles()
    check_accounts()
    check_reversal()
    check_squares()
