"""笔记 1643 的有限核验。枚举原树位置并直接求经过该位置的最大匹配。"""

from collections import defaultdict
from itertools import product


def matching(edges):
    """逐条寻找增广路。"""
    neighbors = defaultdict(list)
    for leaf, center in edges:
        neighbors[leaf].append(center)
    mate = {}

    def extend(leaf, visited):
        for center in neighbors[leaf]:
            if center not in visited:
                visited.add(center)
                if center not in mate or extend(mate[center], visited):
                    mate[center] = leaf
                    return True
        return False

    return sum(extend(leaf, set()) for leaf in neighbors)


def verify_digits(base, width, copies):
    words = list(product(range(base), repeat=width))
    rank = {word: code for code, word in
            enumerate(sorted(words, key=lambda value: value[::-1]))}
    stars = defaultdict(list)
    for leaf in words:
        for depth in range(width):
            stars[leaf[:depth], leaf[depth + 1:]].append(leaf)
    assert len(stars) == width * base ** (width - 1)
    assert {len(group) for group in stars.values()} == {base}
    count = 0
    events = defaultdict(lambda: defaultdict(list))
    for (prefix, suffix), group in stars.items():
        top = 2 * max(rank[leaf] for leaf in group) + 1
        for leaf in group:
            start = 2 * rank[leaf]
            for u, v in product(range(copies), repeat=2):
                edge = ((leaf, u), (prefix, suffix, v))
                count += 1
                for t in range(len(prefix), width + 1):
                    node = events[leaf[:t]]
                    node[start].append((edge, 1))
                    node[top].append((edge, -1))
    assert count == copies ** 2 * width * base ** width
    largest = seen = peak = 0
    for node, line in events.items():
        live = set()
        for height in sorted(line):
            for edge, direction in line[height]:
                if direction > 0:
                    live.add(edge)
            # 闭区间在两个端点上都需要计入。相邻端点之间只可能取子族。
            local = set()
            external = set()
            for leaf, center in live:
                if center[0] == node:
                    local.add(center)
                else:
                    external.add(leaf)
            assert max(len(local), len(external)) <= copies
            size = matching(live)
            assert size <= 2 * copies
            largest = max(largest, size)
            peak = max(peak, len(live))
            seen += 1
            for edge, direction in line[height]:
                if direction < 0:
                    live.remove(edge)
        assert not live
    assert largest == 2 * copies
    assert max(base, width) * copies ** 2 <= peak <= (base + width) * copies ** 2
    return seen, count, largest, peak


def main():
    places = total = 0
    for base, width, copies in [(2, 2, 1), (3, 2, 2), (2, 5, 3), (3, 4, 1),
                                (4, 3, 2), (4, 4, 1), (5, 5, 1)]:
        seen, count, largest, peak = verify_digits(base, width, copies)
        places += seen
        total += count
        print(f"进制 {base}，位数 {width}，副本 {copies}，最大匹配 {largest}，最大重叠 {peak}")
    print(f"合计核验 {places} 个位置，{total} 条边。")


if __name__ == "__main__":
    main()
