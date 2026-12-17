"""用精确截线顺序和删边后的面对偶图复核笔记 345、348–350 的有限计数。"""

from collections import Counter, defaultdict
from fractions import Fraction
from random import Random

from verify_face_skeletons import data, walks
from verify_local_cuttings import check, subsets


class Components:
    def __init__(self, elements):
        self.parent = {x: x for x in elements}

    def find(self, x):
        while x != self.parent[x]:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def join(self, x, y):
        x, y = self.find(x), self.find(y)
        if x == y:
            return 0
        self.parent[max(x, y)] = min(x, y)
        return 1


def markings(cycle):
    # 方向分开。沿线顺序在循环切口处至多回绕一次。
    last = {}
    offset = Counter()
    word = []
    for i, k, d in cycle:
        if (i, d) in last and last[i, d] > k*d:
            offset[i, d] += 1
            check(offset[i, d] == 1, "同一有向段回绕多次")
        word.append((i, d, offset[i, d]))
        last[i, d] = k*d
    first, last = {}, {}
    for h, x in enumerate(word):
        first.setdefault(x, h)
        last[x] = h
    marks = set(first.values()) | set(last.values())
    candidates = []
    previous = {}
    for h, x in enumerate(word):
        if x in previous:
            p = previous[x]
            length = sum(p < q < h for q in marks)
            check(length > 0, "三阶再出现之间没有全局端位")
            candidates.append((length, p, h))
        previous[x] = h
    return word, marks, candidates


def compare(cycles, traces, events, tree, order, visits, retained, totals):
    n = len(order)
    removed = set(range(n))-retained
    # 只用原图的开面编号。删除一条边时，其两侧原面并入同一分支。
    dual = Components(range(len(cycles)))
    old = Components(retained)
    for i in removed:
        for k in range(len(order[i])+1):
            dual.join(visits[i, k, 1], visits[i, k, -1])
    for i, j in events:
        if i in retained and j in retained:
            old.join(i, j)
    old_parts = len({old.find(i) for i in retained})
    bridges, touched = 0, 0
    for j in sorted(removed):
        hits = [i for i in order[j] if i in retained]
        touched += int(bool(hits))
        for u, v in zip(hits, hits[1:]):
            bridges += old.join(u, v)
    check(bridges <= sum(tree[i] for i in removed), "补连通数超过原树失去的度数")
    totals["补连通段"] += bridges
    totals["分裂子图"] += old_parts >= 2
    # 沿原直线计仍保留的交点，得到每个有向图边在子图中的实际像。
    images = {}
    faces = defaultdict(set)
    for i in sorted(retained):
        new = 0
        for k in range(len(order[i])+1):
            for d in (-1, 1):
                image = (i, new, d)
                faces[dual.find(visits[i, k, d])].add(image)
                images[i, k, d] = image
            if k < len(order[i]):
                new += int(order[i][k] in retained)
    intersections = sum(i in retained and j in retained for i, j in events)
    check(sum(map(len, faces.values())) == 2*len(retained)+4*intersections,
          "子排列有向边总数不符")
    check(len({dual.find(i) for i in range(len(cycles))}) == 1+old_parts+intersections-len(retained),
          "删段后欧拉计数不符")
    for j, seq in enumerate(cycles):
        mapped = [images[x] for x in seq if x[0] in retained]
        size = len(faces[dual.find(j)])
        check(len(mapped) <= size+4*bridges+2*touched, "旧边侧增量超界")
        totals["增量为正"] += len(mapped) > size
        totals["子族参考面"] += 1
        word, marks, candidates = traces[j]
        run_counts = Counter()
        last = None
        for x in word:
            if x[0] in retained:
                if x != last:
                    run_counts[x[0]] += 1
                last = x
        counts = Counter(image[0] for image in set(mapped))
        check(sum(run_counts.values()) <= len(set(mapped))+5*len(run_counts), "压缩限制超出像加切点费")
        totals["合并重数"] += len(mapped)-len(set(mapped))
        # 对给定来源集合，保留其全部合格标记时像损失最大。
        # 选掉重复不足五次的来源只会增加损失减来源费用的值。
        active = [(d, p, h) for d, p, h in candidates if seq[h][0] in retained]
        for b in sorted({1, 2, 3} | {d for d, _, _ in active}):
            missing = 0
            sizes = Counter()
            actual = defaultdict(set)
            for length, p, h in active:
                if length < b:
                    continue
                i = seq[h][0]
                actual[i].add(images[seq[h]])
                sizes[i] += 1
                missing += int(not any(seq[r][0] in retained for r in range(p+1, h)))
            check(missing*b <= len(marks), "被全部抹去的长间隔过多")
            excess = sum(max(0, sizes[i]-len(actual[i])-5) for i in sizes)
            check(excess*b <= 8*n, "选定标记的实际像过少")
            totals["长间隔比较"] += 1
            totals["消失的再出现"] += missing


def main():
    rng, totals = Random(2026121704), Counter()
    # 从连通图出发，枚举子族，保留删段后有许多分支的情形。
    for n in (5, 6, 7, 8, 9):
        for index in range(12):
            while True:
                slopes, limits, events = data(rng, n, index % 3 == 0)
                tree = Counter()
                parts = Components(range(n))
                for i, j in events:
                    if parts.join(i, j):
                        tree[i] += 1
                        tree[j] += 1
                if sum(tree.values()) == 2*(n-1):
                    break
            cycles = walks(slopes, dict(enumerate(limits)), events)[0]
            traces = list(map(markings, cycles))
            order = [[] for _ in range(n)]
            for (i, j), y in sorted(events.items(), key=lambda x: x[1]):
                order[i].append(j)
                order[j].append(i)
            visits = {x: j for j, seq in enumerate(cycles) for x in seq}
            totals["全排列"] += 1
            for sub in subsets(range(n)):
                compare(cycles, traces, events, tree, order, visits, set(sub), totals)
                totals["删段结果"] += 1
    # 独立交叉对的全部保留结果直接按有理数求期望。
    for q in range(2, 22):
        for j in range(1, q+1):
            p = Fraction(j, q)
            avg = sum(p**len(h)*(1-p)**(2-len(h))*(8 if len(h) == 2 else 2*len(h))
                      for h in subsets([0, 1]))
            check(8-avg/p == 4*(1-p), "交叉对期望损失错误")
            totals["抽样率"] += 1
    for key in ("补连通段", "分裂子图", "增量为正", "消失的再出现"):
        check(totals[key] > 0, "没有触及"+key)
    print("，".join(f"{k} {totals[k]}" for k in sorted(totals)))


if __name__ == "__main__":
    main()
