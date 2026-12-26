"""核对同一对数单位下的秩门槛、分母取整、逐点历史和分块抽稀。"""

from bisect import bisect_right
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from random import Random


def thresholds():
    assert Q(1, 2)/(2+Q(497, 1000)) == Q(500, 2497) > Q(1, 5)
    assert Q(41, 100)*Q(497, 1000) < Q(21, 100)
    # 2^(B/16) 与 1/(160s) 的比较，按有理指数交叉乘方。
    total = 0
    for den in range(1, 13):
        for num in range(2*den, 80*den):
            if num > 16*den:
                assert 2**(15*num) >= (160*64)**(16*den)
            total += 1
    return total


def signed_bins(rng):
    count = 0
    for v in (1, 2, 5, 17, 1009):
        for w in sorted({1, v, (v+1)//2}):
            for _ in range(4000):
                # 分母对数允许任意正负档，分母本身的符号在绝对值中消去。
                i, j = [rng.randint(-10**6, 10**6) for _ in range(2)]
                d = j-i
                pu = i*v+rng.randrange(v)
                pv = j*v+rng.randrange(v)
                pw = j*v+rng.randrange(v)
                lo = rng.randint(-10**9, 10**9)
                hi = lo+rng.randint(0, 200*v)
                first = rng.randint(lo-w-4, hi+5)
                second = first+rng.randint(-w, w)
                b = (pu+pw+first)//v-2*i
                c = (pv+pw+second)//v-2*i
                assert abs(c-(b+d)) <= 4
                assert lo-10*v <= v*(b-d) <= hi+10*v
                b_same = (pu+pw-d*v+first)//v-2*i
                assert lo-10*v <= v*b_same <= hi+10*v
                count += 1
    return count


def thin_blocks(intervals, w, v, freq):
    # 各区间依次排列，每个区间指定该点在块中的一次实际出现。
    assert all(a <= x <= b for a, b, x in intervals)
    assert all(left[1] <= right[0] for left, right in zip(intervals, intervals[1:]))
    kept = []
    skipped = []
    for a, b, x in intervals:
        if kept and a <= kept[-1][1]+20*v:
            skipped[-1].append((a, b, x))
        else:
            kept.append((a, b, x))
            skipped.append([])
    for (_, end, _), group in zip(kept, skipped):
        assert sum(b > end+20*v for _, b, _ in group) <= 1
        assert len(group) <= 1+freq*((20*v+w-1)//w)
    assert all(a[1]+20*v < b[0] for a, b in zip(kept, kept[1:]))
    return len(kept)


def histories(rng):
    blocks = chosen = 0
    for _ in range(200):
        w = rng.randint(1, 61)
        v = w+rng.randint(0, 160)
        heights = [-10**6]
        for _ in range(500):
            heights.append(heights[-1]+rng.choice([0, 1, w, 20*v, 50*v]))
        k = rng.randint(1, 16)
        for p in range(6):
            rows = sorted(rng.sample(range(len(heights)), rng.randint(50, 480)))
            groups = defaultdict(list)
            for t in range(k, len(rows)):
                gap = rows[t]-rows[t-k]
                scale = 1 << (gap.bit_length()-1)
                groups[scale].append((rows[t], rows[t-k]))
            step, retained = max(groups.items(), key=lambda item: len(item[1]))
            by_block = Counter(i//step for i, _ in retained)
            assert max(by_block.values()) <= k
            used = {}
            for i, earlier in retained:
                j = i//step
                first = max(0, j-2)*step
                last = min(len(heights), (j+1)*step)-1
                assert first <= earlier < i <= last
                used[j] = (heights[first], heights[last], heights[i])
            values = [heights[i] for i in rows]
            freq = max(bisect_right(values, z+w)-i for i, z in enumerate(values))
            for residue in range(3):
                intervals = [used[j] for j in sorted(used) if j % 3 == residue]
                blocks += len(intervals)
                chosen += thin_blocks(intervals, w, v, freq)
    return blocks, chosen


def boundary_cases():
    # 临界相等时也必须跳过，长区间可能越过整个窗口。
    count = 0
    for w, v in product(range(1, 8), range(1, 15)):
        if w > v:
            continue
        for offset in (-1, 0, 1):
            a = 20*v+offset
            sample = [(-10, 0, 0), (a, 100*v, 80*v), (100*v, 101*v, 101*v)]
            assert thin_blocks(sample, w, v, 1) == 2
            count += 1
    return count


def main():
    rng = Random(1715)
    print("高度档宽和两个指数门槛核对", thresholds())
    print("有符号对数档的两次面积读数及单色读数核对", signed_bins(rng))
    blocks, chosen = histories(rng)
    print("逐点历史产生的块数、抽稀后块数", blocks, chosen)
    print("临界距离及跨过长窗口的边界样例", boundary_cases())


if __name__ == "__main__":
    main()
