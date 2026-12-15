"""定理 19.5 的点集生成器。输入为平面三正则图的一张整数正交折线图。

每条边用两个端点及其间的折点表示。顶点由输入坐标标识。
用格点矩形、删点集和增点集保存结果，points() 可逐点输出完整整数点集。
"""
from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass
from itertools import pairwise, product
from typing import Iterable, Iterator

Point = tuple[int, int]
Edge = tuple[Point, Point]
E, W, N, S = (1, 0), (-1, 0), (0, 1), (0, -1)
SCALE, STEP = 60000, 20000
# 三种双端口核心的形式位置数，枢纽单独计费。
WIDTH = {"A": 34, "B": 34, "C": 36}


def check(condition, *details):
    if not condition:
        raise ValueError("装配数据有误", *details)


def add(p: Point, v: Point, k: int = 1) -> Point:
    return p[0] + k*v[0], p[1] + k*v[1]


def neg(v: Point) -> Point:
    return -v[0], -v[1]


def scaled(p: Point) -> Point:
    return p[0] * SCALE, p[1] * SCALE


def direction(p: Point, q: Point) -> Point:
    x, y = add(q, p, -1)
    check((x == 0) != (y == 0), "线段须沿坐标轴且两端不同", p, q)
    return (x > 0) - (x < 0), (y > 0) - (y < 0)


def distance(p: Point, q: Point) -> int:
    return abs(p[0]-q[0]) + abs(p[1]-q[1])


def squared(p: Point, q: Point) -> int:
    return (p[0]-q[0])**2 + (p[1]-q[1])**2


def pair(p: Point, q: Point) -> Edge:
    return (p, q) if p < q else (q, p)


def validated(paths: Iterable[Iterable[Point]]):
    """逐个格点排除重合、交叉、穿过顶点、重复端口和重边。"""
    graph = defaultdict(set)
    incident = defaultdict(set)
    lines = []
    for path in paths:
        line = []
        for item in path:
            p = tuple(item)
            check(len(p) == 2 and all(type(x) is int for x in p), "需要整数坐标", p)
            if line:
                v = direction(line[-1], p)
                if len(line) > 1 and direction(line[-2], line[-1]) == v:
                    line.pop()
            line.append(p)
        check(len(line) >= 2, "折线过短", line)
        a, b = line[0], line[-1]
        check(a != b and b not in graph[a], "自环或重边", line)
        graph[a].add(b)
        graph[b].add(a)
        incident[a].add(direction(a, line[1]))
        incident[b].add(direction(b, line[-2]))
        lines.append(line)
    check(graph and all(len(graph[p]) == len(incident[p]) == 3 for p in graph),
          "每个顶点须有三个不同的关联方向")
    stack = [next(iter(graph))]
    seen = set()
    while stack:
        v = stack.pop()
        if v not in seen:
            seen.add(v)
            stack.extend(graph[v] - seen)
    check(len(seen) == len(graph), "图不连通")
    occupied = set(graph)
    for line in lines:
        for i, (p, q) in enumerate(pairwise(line)):
            v = direction(p, q)
            if i:
                check(direction(line[i-1], p) != neg(v), "折线回头", p)
            for t in range(1, distance(p, q) + int(i < len(line)-2)):
                site = add(p, v, t)
                check(site not in occupied, "折线相交或重叠", site)
                occupied.add(site)
    return incident, lines


@dataclass(frozen=True)
class Core:
    kind: str
    center: Point
    dx: Point
    dy: Point

    def place(self, p: Point) -> Point:
        return add(add(self.center, self.dx, p[0]), self.dy, p[1])

    def arm(self, v: Point) -> tuple[Point, int]:
        """给出实际齿侧及该臂的切口距离。"""
        if self.kind == "H":
            if v == self.dx:
                return self.dy, 750
            check(v in (self.dy, neg(self.dy)), "枢纽缺少该臂", v)
            return neg(self.dx), 800 if v == self.dy else 750
        if self.kind == "C":
            check(v in (neg(self.dx), self.dy), "转角方向", v)
            return (self.dy if v == neg(self.dx) else neg(self.dx)), 800
        check(v in (self.dx, neg(self.dx)), "直线方向", v)
        return (neg(self.dy) if self.kind == "A" and v == self.dx else self.dy), 800


def turns(line: list[Point], hubs: dict[Point, Core]) -> list[Core]:
    middle = [Core("C", scaled(p), direction(a, p), direction(p, b))
              for a, p, b in zip(line, line[1:], line[2:])]
    return [hubs[line[0]], *middle, hubs[line[-1]]]


def route(line: list[Core], shift: bool) -> list[Core]:
    result = [line[0]]
    for j, (p, q) in enumerate(pairwise(line)):
        v = direction(p.center, q.center)
        side, _ = p.arm(v)
        goal, _ = q.arm(neg(v))
        if side != goal:
            result.append(Core("A", add(p.center, v, STEP), v, side))
        if j == 0 and shift:
            result.append(Core("B", add(p.center, v, 2*STEP), v, goal))
        result.append(q)
    return result


def link(a: Core, b: Core):
    v = direction(a.center, b.center)
    side, r = a.arm(v)
    other, t = b.arm(neg(v))
    d = distance(a.center, b.center)
    check(side == other and d >= STEP and d % 100 == 0, "齿侧或间距不合", a, b)
    return d, v, side, r, t


def length(path: list[Core]) -> int:
    total = sum(WIDTH[p.kind] for p in path[1:-1])
    for a, b in pairwise(path):
        d, _, _, r, t = link(a, b)
        total += (d-r-t)//50-1
    return total


def wire(line: list[Core]) -> list[Core]:
    path = route(line, False)
    count = length(path)
    if count % 2 == 0:
        path = route(line, True)
        check(length(path) == count+1, "移相器没有增加一个位置")
    return path


def centers(path: list[Core]) -> Iterator[tuple[int, Core]]:
    """中间核心及其在形式路径上的左切口。"""
    count = 0
    for a, b in pairwise(path):
        d, _, _, r, t = link(a, b)
        count += (d-r-t)//50-1
        if b.kind != "H":
            yield count, b
            count += WIDTH[b.kind]


def distinguished(path: list[Core]) -> Iterator[tuple[int, Edge]]:
    """第 i 条指定边位于第 i 个位置之后。两端的边编号为 0 和 m。"""
    count = 0
    for a, b in pairwise(path):
        d, v, side, r, t = link(a, b)
        def point(k):
            return add(add(a.center, v, k), side, 65 if k % 100 else -100)
        for i, k in enumerate(range(r, d-t, 50)):
            yield count+i, pair(point(k), point(k+50))
        count += (d-r-t)//50-1 + WIDTH.get(b.kind, 0)


def lattice_range(lo: int, hi: int) -> range:
    return range(-((-lo)//100)*100, hi+1, 100)


class Assembly:
    """显式点集的无损稀疏表示。必选边总数只需修正格网上发生改变的邻域。"""

    def __init__(self, paths: Iterable[Iterable[Point]]):
        incident, lines = validated(paths)
        self.hubs = {}
        for p, arms in incident.items():
            dx, = (a for a in arms if neg(a) not in arms)
            self.hubs[p] = Core("H", scaled(p), dx, (-dx[1], dx[0]))
        self.wires = {(path[0], path[-1]): wire(turns(path, self.hubs)) for path in lines}
        self.cores = {c for path in self.wires.values() for c in path}
        self.removed = {c.center for c in self.cores}
        self.extra = set()
        xs, ys = zip(*self.removed)
        self.bounds = min(xs)-STEP, max(xs)+STEP, min(ys)-STEP, max(ys)+STEP
        for path in self.wires.values():
            for a, b in pairwise(path):
                d, v, side, _, _ = link(a, b)
                self.removed.update(add(a.center, v, k) for k in range(100, d, 100))
                self.extra.update(add(add(a.center, v, k), side, 65) for k in range(50, d, 100))
        for core in self.cores:
            self._edit(core)
        self._cells = defaultdict(list)
        for p in self.extra:
            check(p[0] % 100 or p[1] % 100, "增点落入原格网", p)
            self._cells[p[0]//100, p[1]//100].append(p)
        self._mandatory()
        self.ks = {e: (length(path)-1)//2 for e, path in self.wires.items()}
        self.base = self.mandatory + len(self.hubs)*23 + sum(k+1 for k in self.ks.values())

    def _edit(self, c: Core) -> None:
        if c.kind == "H":
            for p in ((-65, 50), (-65, -50), (50, 65), (350, 65)):
                self.extra.remove(c.place(p))
            self.removed.update(c.place((100, y)) for y in (-100, 100))
            self.extra.update(c.place(p) for p in [(90, 90), (90, -90), (350, 35)])
        elif c.kind == "C":
            for k in (50, 150, 250):
                self.extra.remove(c.place((-k, 65)))
                self.extra.remove(c.place((-65, k)))
            self.removed.update(c.place(p) for p in [(-100, 100), (-100, 200), (-200, 100)])
            self.extra.update(c.place(p) for p in [(-135, 235), (-235, 135), (60, -60)])
        elif c.kind == "B":
            self.removed.add(c.place((0, -100)))
            self.extra.update(c.place((x, -140)) for x in (-50, 50))
        else:
            self.extra.remove(c.place((50, -65)))
            self.extra.update(c.place(p) for p in [(25, 65), (75, -65)])

    def points(self) -> Iterator[Point]:
        x0, x1, y0, y1 = self.bounds
        for p in product(lattice_range(x0, x1), lattice_range(y0, y1)):
            if p not in self.removed:
                yield p
        yield from sorted(self.extra)

    def square(self, p: Point, radius: int) -> Iterator[Point]:
        x, y = p
        x0, x1, y0, y1 = self.bounds
        xs = lattice_range(max(x-radius, x0), min(x+radius, x1))
        ys = lattice_range(max(y-radius, y0), min(y+radius, y1))
        for q in product(xs, ys):
            if q not in self.removed:
                yield q
        for i in range((x-radius)//100, (x+radius)//100+1):
            for j in range((y-radius)//100, (y+radius)//100+1):
                for q in self._cells.get((i, j), ()):
                    if abs(q[0]-x) <= radius and abs(q[1]-y) <= radius:
                        yield q

    def _mandatory(self):
        x0, x1, y0, y1 = self.bounds
        nx, ny = (x1-x0)//100+1, (y1-y0)//100+1
        self.point_count = nx*ny - len(self.removed) + len(self.extra)
        old = set()
        for x, y in self.removed | self.extra:
            old.update(product(lattice_range(x-100, x+100), lattice_range(y-100, y+100)))
        self.changed = (old - self.removed) | self.extra
        # 未受影响的格点有四个并列最近邻（外框保留朝内和沿边的格邻点）。
        lost = 4*len(old) - sum(add(p, v, 100) in old for p in old for v in (E, N))
        self.nearest = {p: min(squared(p, q) for q in self.square(p, 150) if p != q)
                        for p in self.changed}
        check(max(self.nearest.values()) <= 12200, "最近邻上界")
        added = 0
        for p in self.changed:
            for q in self.square(p, 150):
                if q in self.changed and p >= q:
                    continue
                if squared(p, q) in (self.nearest[p], self.nearest.get(q, 10000)):
                    added += 1
        self.mandatory = 2*nx*ny - nx - ny - lost + added

    def budget(self, q: int) -> int:
        check(type(q) is int and 0 <= q <= len(self.hubs), "独立集阈值", q)
        return self.base - q
