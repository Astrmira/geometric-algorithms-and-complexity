"""显式展开笔记 550 的有限树，核对排斥区间、共同在场次序和 551 的禁形。"""

from collections import Counter, defaultdict
from copy import deepcopy
from dataclasses import dataclass
from itertools import combinations


@dataclass(eq=False)
class Node:
    children: tuple = ()
    marks: tuple = ()


def postorder(root):
    for child in root.children:
        yield from postorder(child)
    yield root


def join(root, tasks, height, width):
    # 用输入根列表回传原副本，后续清单通过共同复制保留叶子身份。
    if not tasks:
        return root, [tasks]
    copies = [tasks]
    for task in range(len(tasks)):
        if len(copies) < width:
            units = [deepcopy((root, copies)) for _ in range(width)]
            copies = [row for _, group in units for row in group]
            children = tuple(tree for tree, _ in units)
        else:
            children = (root,)
        batch = tuple(row[task] for row in copies)
        root = Node(children, batch)
        if height > 1:
            # 把原清单放进新任务的附加字段，一并复制到下一级。
            payload = [(mark, row) for mark, row in zip(batch, copies)]
            root, tails = join(root, payload, height-1, width)
            copies = [row for group in tails for _, row in group]
    return root, copies


def label(item):
    # 清单元素的最内层为叶子和轮次，外层只服务于复制。
    while not isinstance(item[0], Node):
        item = item[0]
    return item


def verify(rounds, height, width, stats):
    root = Node()
    for phase in range(rounds):
        tasks = [(x, phase) for x in postorder(root) if not x.children]
        root, _ = join(root, tasks, height, width)
    nodes = list(postorder(root))
    pos = {x: i for i, x in enumerate(nodes)}
    assert len(nodes) == len(pos)
    leaves = [x for x in nodes if not x.children]
    first = {}
    events = {}
    paths = defaultdict(list)
    word = []
    intervals = {}
    endings = {}
    for x in nodes:
        first[x] = first[x.children[0]] if x.children else pos[x]
        if x.children:
            labels = [(pos[a], d) for a, d in map(label, x.marks)]
            assert len(labels) == len(set(labels)) >= width
            assert len({a for a, _ in labels}) == len(labels)
            for e in labels:
                assert first[x] <= e[0] < pos[x]
                paths[e].append(pos[x])
            events[pos[x]] = labels
        else:
            labels = [(pos[x], d) for d in range(rounds)]
        for e in sorted(labels, reverse=True):
            intervals.setdefault(e, []).append(len(word))
            word.append(e)
        for e in sorted(labels):
            if len(paths[e]) == height:
                endings[e] = len(endings)
    assert len(paths) == len(leaves)*rounds == len(endings)
    assert len(nodes) <= len(leaves)+len(paths)*height//width
    # 先前末标记到当前首标记也作为一段，核对加强版排斥。
    for (source, phase), route in paths.items():
        assert len(route) == height
        prev = source if not phase else paths[source, phase-1][-1]
        assert prev < route[0]
        for i, cur in enumerate(route):
            for y, group in events.items():
                if cur <= y <= route[-1] and first[nodes[y]] <= source:
                    for f in group:
                        if f != (source, phase):
                            assert not (first[nodes[prev]] <= f[0] <= prev)
                            stats["整段排斥比较"] += 1
            prev = cur
    for e, f in combinations(sorted(paths), 2):
        # 同一叶的所有开始先于该叶的读出，所有末标记在该点读完后才结束。
        start = min(intervals[f[0], d][0] for d in range(rounds))
        end = min(paths[e][-1], paths[f][-1])
        if end >= f[0]:
            left = [i for i in intervals[e] if i >= start]
            right = [i for i in intervals[f] if i >= start]
            last = max(intervals[q][paths[q].index(end)+1] for q in events[end])
            left = [i for i in left if i <= last]
            right = [i for i in right if i <= last]
            assert not left or not right or max(right) < min(left)
            if endings[f] < endings[e]:
                assert not left
            stats["共同在场对"] += 1

    # 同一个后继收到的两个前驱子树，是否又在别处分别提供至少两个来源。
    previous = defaultdict(list)
    for route in paths.values():
        for a, b in zip(route, route[1:]):
            previous[b].append(a)
    bad = 0
    for group in previous.values():
        for l, r in combinations(group, 2):
            assert l != r
            for batch in events.values():
                def load(x):
                    return sum(first[nodes[x]] <= u <= x for u, _ in batch)
                bad += int(load(l) >= 2 and load(r) >= 2)
    if rounds >= 2 and height >= 2:
        assert bad > 0
    stats["双侧混用禁形"] += bad
    stats["树"] += 1
    stats["叶子"] += len(leaves)
    stats["记录"] += len(paths)
    stats["标记"] += sum(map(len, paths.values()))


if __name__ == "__main__":
    counts = Counter()
    for setting in ((1, 3, 2), (2, 2, 2), (3, 1, 5), (1, 2, 8)):
        verify(*setting, counts)
    print("逐项复制、共同在场次序与双侧混用禁形核验通过", dict(counts))
