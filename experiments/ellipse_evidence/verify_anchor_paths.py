"""核验 38hu 的切口计数及 38hw 至 38hy 的固定端点与分段，坐标按八倍整数计算。"""

from itertools import product


def runs(word):
    return sum(i == 0 or x != word[i - 1] for i, x in enumerate(word))


def best_after_deletion(word):
    """允许每个名字至多删除一枚探针，计算能达到的最少段数。"""
    choices = [[None] + [i for i, x in enumerate(word) if x == c] for c in (0, 1)]
    return min(runs([x for i, x in enumerate(word) if i not in skip])
               for skip in product(*choices))


def check_probes():
    # 两色端点词至多四段。每色的弦选自本色相邻端点，允许同名共端。
    cases = 0
    longest = 0
    for size in range(4, 11):
        for letters in product(range(2), repeat=size):
            if runs(letters) > 4 or min(letters.count(c) for c in range(2)) < 2:
                continue
            pairs = []
            for c in (0, 1):
                pos = [i for i, v in enumerate(letters) if v == c]
                pairs.extend((a, b, c) for a, b in zip(pos, pos[1:]))
            # 只需枚举全取相邻弦。子序列不增加压缩段数。
            for gaps in product(*(range(a, b) for a, b, _ in pairs)):
                events = sorted(zip(gaps, [p[2] for p in pairs]))
                choices = []
                for gap in sorted(set(gaps)):
                    here = tuple(c for x, c in events if x == gap)
                    assert len(here) <= 2
                    choices.append((here, here[::-1]) if len(here) == 2 else (here,))
                for groups in product(*choices):
                    probes = tuple(v for g in groups for v in g)
                    assert best_after_deletion(probes) <= 4
                    longest = max(longest, runs(probes))
                    cases += 1
    assert longest == 8
    print(f"双名探针核验通过，共 {cases} 种次序，样本最长 {longest} 段。")


def check_cuts():
    cases = 0
    # 每个切口之间各取一枚两色端点。中间开段允许两条同名弦共端或分开。
    for count in (1, 2, 3):
        for flips in product((0, 1), repeat=count + 1):
            ends = []
            for flip in flips:
                ends.extend((flip, 1 - flip))
            if runs(ends) > 4:
                continue
            assert count <= 2
            if count == 2:
                assert flips[0] != flips[1] and flips[1] != flips[2]
            cases += 1
    # 把同名共端拆成紧邻的同色两端，不改变段数。穷举三个开段的全部端点次序。
    for order in product((0, 1), repeat=8):
        if order[:2] not in ((0, 1), (1, 0)) or order[6] == order[7]:
            continue
        if order[2:6].count(0) != 2 or runs(order) > 4:
            continue
        for c in (0, 1):
            own = [i for i, value in enumerate(order) if value == c]
            other = [i for i, value in enumerate(order) if value != c]
            for k in (0, 2):
                assert not (own[k] < other[k] < own[k + 1] < other[k + 1])
        cases += 1
    print(f"切口引理核验通过，共 {cases} 类合格端点次序。")


def position(a, d, length):
    """给定一层和左端点，不构造大表，直接返回它所在记录的各个端点。"""
    b = a + d
    rank = (a - 1) % (2 * length * d) // (2 * d)
    first = a - 2 * rank * d
    last = first + (2 * length - 1) * d
    left, right = 8 * first - 2, 8 * last + 2
    x = 8 * a - 2
    y = 8 * (a + 2 * d) - 2 if rank < length - 1 else right
    early = (8 * (a - 2 * length * d), 8 * a + 4 * d)
    late = (8 * a + 2 * d, 8 * last + 6)
    assert early[0] < left - 2 < left <= x < 8 * a < late[0]
    assert late[0] < early[1] < 8 * b + 1 < y <= right < right + 2 < late[1]
    return first, rank, early, late, (left, right)


def check_paths(length, height, full):
    levels = [64 * (64 * length)**r for r in range(height)]
    n = 2 * length * levels[-1]
    cases = 0
    for r, d in enumerate(levels):
        if full:
            sample = range(1, n + 1)
        else:
            sample = set()
            for block in (0, n - 2 * length * d):
                for i in range(length):
                    for offset in (1, d, 2 * d):
                        sample.add(block + 2 * i * d + offset)
        paths = {} if full else None
        for a in sample:
            first, rank, early, late, outer = position(a, d, length)
            if full:
                paths[first] = paths.get(first, 0) | (1 << rank)
            if r:
                smaller = levels[r - 1]
                left_prev = position(a, smaller, length)
                assert left_prev[3][1] < late[0]
                assert left_prev[4][1] < 8 * (a + d) + 1
            if r + 1 < height:
                bigger = levels[r + 1]
                prev_a = a + d - bigger
                if prev_a >= 1:
                    right_prev = position(prev_a, bigger, length)
                    assert right_prev[2][1] < early[0]
                    assert 8 * prev_a < outer[0]
                assert outer[1] < 8 * (a + bigger) + 1
            cases += 1
        if full:
            assert len(paths) == n // length
            assert all(mask == (1 << length) - 1 for mask in paths.values())
    b = levels[-1] + 1
    probes = sorted((v - d, v - b) for d in levels for v in (b, b + 1))
    assert all(1 <= a <= n for a, _ in probes)
    word = [x for _, x in probes]
    assert runs(word) == 2 * height
    if height >= 5:
        assert best_after_deletion(word[:10]) > 4
    kind = "全枚举" if full else "边界与各名次抽查"
    print(f"端点构造{kind}通过，记录长 {length}，层数 {height}，检查 {cases} 条边。")


def check_sections():
    """横序贪心与逐段动态规划独立比较，同一横标的名字始终一同处理。"""
    cases = 0
    for width in range(1, 6):
        for events in product(range(1, 8), repeat=width):
            used = 0
            greedy = 1
            optimum = [0]
            for stop, mark in enumerate(events, 1):
                if used & mark:
                    greedy += 1
                    used = 0
                used |= mark
                segment = 0
                best = stop
                for start in range(stop - 1, -1, -1):
                    if segment & events[start]:
                        break
                    segment |= events[start]
                    best = min(best, 1 + optimum[start])
                optimum.append(best)
            assert greedy == optimum[-1]
            cases += 1
    print(f"固定批次分段核验通过，共 {cases} 份横序。")


def check_layer_bound():
    # 原图过大，只核对逐层删除的间距、批数以及计数上界的整数常数。
    for length in range(2, 41):
        height = length**2
        group = height**2
        d = 64
        discarded = 0
        for _ in range(1, height):
            previous = d
            d *= 64 * length
            discarded += d - previous < group
        n = 2 * length * d
        assert group <= 2 * n and discarded <= 3
        groups = (2 * n + group - 1) // group
        cost = n * discarded + groups * (8 * group + height * (height - 1).bit_length())
        assert cost <= 39 * n
    print("分层计数上界的整数常数核验通过，记录长 2 至 40。")


if __name__ == "__main__":
    check_sections()
    check_layer_bound()
    check_cuts()
    check_probes()
    check_paths(2, 2, True)
    check_paths(3, 2, True)
    for size in (2, 3, 5, 10):
        check_paths(size, max(5, size**2), False)
