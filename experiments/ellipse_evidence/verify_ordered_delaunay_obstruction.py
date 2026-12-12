"""精确复核笔记 38n §6 的 57 点任意标签双端 Delaunay 障碍。"""

from fractions import Fraction
from functools import lru_cache
from itertools import accumulate, combinations
from math import prod


# 标号本身是有理节点 t。此排列为抽象公理提供标签序，几何障碍允许任意标签。
TIME_ORDER = (
    11, 20, 40, 4, 5, 25, 45, 8, 30, 50, 13, 14, 21, 26, 56,
    17, 19, 31, 61, 22, 23, 32, 67, 27, 28, 29, 73, 33, 34, 41,
    46, 57, 37, 39, 51, 62, 42, 43, 44, 52, 68, 47, 48, 49, 74,
    53, 54, 55, 63, 69, 58, 59, 60, 75, 65, 66, 72,
)

# 每对 (L, H) 都要求三阶差商 D(L) < D(H)。
COMPARISONS = (
    ((4, 5, 8, 11), (4, 8, 11, 13)), ((5, 14, 17, 20), (4, 5, 20, 21)),
    ((5, 14, 17, 20), (4, 5, 20, 22)), ((4, 34, 37, 40), (4, 5, 40, 42)),
    ((4, 34, 39, 40), (4, 5, 40, 42)), ((4, 8, 43, 45), (8, 11, 25, 29)),
    ((4, 8, 43, 45), (8, 13, 25, 29)), ((4, 8, 44, 45), (8, 13, 25, 29)),
    ((8, 14, 29, 30), (14, 29, 30, 32)), ((11, 13, 49, 50), (13, 14, 30, 32)),
    ((11, 13, 49, 50), (13, 27, 30, 32)), ((11, 13, 49, 50), (13, 49, 50, 51)),
    ((14, 17, 31, 56), (17, 23, 26, 28)), ((14, 17, 31, 56), (17, 23, 26, 33)),
    ((14, 17, 31, 56), (17, 31, 56, 60)), ((14, 19, 20, 21), (19, 20, 21, 56)),
    ((19, 22, 25, 31), (22, 25, 31, 57)), ((33, 34, 57, 61), (22, 28, 61, 63)),
    ((33, 34, 58, 61), (22, 28, 61, 63)), ((20, 23, 26, 31), (23, 26, 31, 54)),
    ((20, 23, 26, 31), (23, 26, 31, 59)), ((20, 23, 26, 31), (23, 25, 26, 31)),
    ((26, 27, 66, 67), (27, 31, 32, 63)), ((26, 27, 66, 67), (27, 66, 67, 68)),
    ((27, 28, 31, 32), (28, 31, 32, 74)), ((26, 29, 30, 31), (29, 30, 31, 66)),
    ((32, 33, 34, 73), (33, 34, 73, 74)), ((32, 34, 72, 73), (34, 57, 61, 68)),
    ((32, 34, 72, 73), (34, 43, 50, 51)), ((32, 34, 72, 73), (34, 43, 50, 54)),
    ((40, 44, 45, 46), (37, 41, 46, 63)), ((34, 37, 43, 57), (37, 43, 57, 69)),
    ((34, 37, 43, 57), (37, 55, 57, 69)), ((34, 39, 40, 41), (39, 40, 41, 67)),
    ((52, 54, 55, 62), (42, 51, 62, 65)), ((52, 54, 55, 62), (42, 51, 62, 67)),
    ((34, 42, 54, 62), (42, 54, 62, 69)), ((37, 43, 46, 51), (43, 46, 51, 53)),
    ((37, 43, 46, 51), (43, 46, 51, 61)), ((42, 43, 46, 51), (43, 46, 51, 61)),
    ((43, 47, 51, 68), (47, 51, 68, 69)), ((43, 47, 51, 52), (47, 51, 52, 68)),
    ((47, 48, 50, 52), (48, 50, 52, 68)), ((48, 49, 50, 51), (49, 50, 51, 74)),
    ((69, 72, 73, 74), (53, 55, 74, 75)), ((51, 54, 69, 74), (54, 56, 68, 69)),
    ((51, 54, 69, 74), (54, 61, 62, 68)), ((51, 54, 73, 74), (54, 61, 62, 68)),
    ((52, 55, 56, 57), (55, 56, 57, 72)), ((56, 60, 62, 63), (60, 62, 63, 73)),
    ((63, 66, 67, 69), (58, 60, 69, 74)), ((57, 59, 62, 63), (59, 62, 63, 74)),
    ((59, 60, 61, 63), (60, 61, 63, 69)), ((63, 65, 74, 75), (65, 66, 69, 74)),
)


# 完整 57 点模板在第二组节点上的整数样条高度证书。
FULL_GAPS = (
    3, 54, 405, 68, 72, 1, 6, 8748, 7, 24, 9, 6, 243, 4,
    14, 36, 12, 3, 3, 1, 10, 21, 13, 9, 1, 1, 220, 1,
    27, 2, 17, 3, 30, 4, 78, 1, 3, 36, 1, 1, 22, 2,
    24, 1, 44, 11, 4, 2, 1, 3, 16, 54, 4, 5, 43, 1,
)
FULL_SPLINE = (
    2, 599286, -2952591, 37123628, -35084323, 319543, 10, 1548054, -3263146,
    1715090, 21201, -1040, -4960, 8364, -4746, 4351, 89389075, -135208083,
    62710762, -30270107, 13386401, 49393, 1759382, -1839285, 79905, -4, 2,
    51, -25, -86, 90, -25, 14, 836, -2636, 2058,
    -563, 286, 78, -75, 4, 40, -68, 233, -554,
    1112, -108, -1248, 659, -6, -81, 43, 64,
)

# 三阶原块模板 Z₂(4) 全部 77 点的正实例。
ORIGINAL_GAPS = (
    15, 57, 9720, 20, 146, 1, 9, 11, 29160, 11421, 162, 2420, 34, 302,
    75, 56, 6, 2, 1, 26244, 15, 186, 1361, 2, 1, 2144, 6, 4,
    12, 4, 1, 14, 4, 7, 376, 29, 370, 75, 328, 2, 36, 6,
    309, 1, 420, 45, 1, 2, 46, 63, 14, 32, 150, 14, 50, 450,
    29, 14, 12, 2, 16, 24, 29, 1, 4, 2, 24, 86, 5, 3,
    1, 5, 33, 30, 78, 7,
)
ORIGINAL_SPLINE = (
    200000000, -197297731, -200000000, 150178590, 47209955, 0, 231, 1169,
    0, 189, 615214, 26793913, -68433870, 200000000, 200000000, -160574450,
    -200000000, 1606178, 24223, -409065, 402806, -60141, 42177, 13172,
    -11226, 2188, 3801, -49835, 98088, 697017, -2805866, 8806008,
    -32386402, 44352543, -32988944, 14067063, 311245, 0, 180, 121454,
    -348093, 226459, 0, 1044905, -9583528, 8598172, 2294, -101,
    301, -261, 39, 3062690, -4499831, 1375319, 781105, 26399086,
    -88910008, 61792598, -1479, 1101, -354, 73, 1456, 6499,
    -10848, 3723, -904, -1387, 1476, 2591, -5931, 4501,
    -1491,
)

# 这些子比较只需要母模板的九个路径分支，每条至多三条边。
PATH_COMPARISONS = (
    ((13, 17, 54, 56), (17, 22, 26, 27)), ((13, 17, 54, 56), (17, 22, 26, 31)),
    ((17, 22, 32, 61), (22, 26, 31, 32)), ((26, 27, 63, 67), (27, 31, 32, 63)),
    ((26, 27, 65, 67), (27, 31, 32, 63)), ((26, 27, 31, 32), (27, 31, 32, 63)),
    ((34, 37, 56, 57), (37, 42, 46, 51)), ((46, 49, 50, 51), (49, 50, 51, 74)),
    ((17, 34, 46, 50), (13, 17, 50, 51)), ((17, 34, 49, 50), (13, 17, 50, 51)),
    ((51, 54, 69, 74), (54, 60, 62, 63)), ((34, 37, 54, 57), (37, 54, 57, 60)),
    ((54, 60, 62, 63), (60, 62, 63, 69)), ((56, 60, 62, 63), (60, 62, 63, 69)),
    ((57, 60, 62, 63), (60, 62, 63, 69)), ((17, 22, 32, 61), (22, 32, 61, 62)),
    ((17, 22, 32, 61), (22, 34, 61, 62)), ((42, 54, 61, 62), (42, 54, 62, 63)),
    ((42, 54, 61, 62), (42, 60, 62, 63)), ((51, 54, 61, 62), (42, 60, 62, 63)),
    ((37, 42, 54, 62), (42, 60, 62, 63)), ((63, 65, 67, 69), (65, 67, 69, 74)),
)

PATH_COORDINATES = (
    0, 81, 162, 189, 270, 271, 298, 307, 308, 335,
    338, 419, 446, 447, 528, 537, 564, 565, 568, 649,
    652, 661, 688, 697, 778,
)
PATH_HEIGHTS = (
    0, -7282058675, -1994132709, -839401265, 0,
    -10992845, -467402233, -590145166, -543655702, 593021784,
    671856909, 1187925589, 49873017, 0, -4688563195,
    -5009392228, -5759669115, -5780075783, -5837119056, -4516672481,
    -4331803034, -3628839307, -1058464864, 0, 16929143275,
)
PATH_LABELS = (
    -985, -503, 363, -6159, 589, -47, 477, -876, 999, 1212,
    -1942, 1610, -1026, 1610, 1326, -503, 1008, 1369, 363, 1212,
    1369, 3337, 605, 3337, 1299,
)


def difference_coefficients(nodes, coordinates):
    return {
        a: Fraction(1, prod(coordinates[a] - coordinates[b] for b in nodes if a != b))
        for a in nodes
    }


def comparison_matrix(vertices, coordinates, comparisons=COMPARISONS):
    columns = []
    for lower, upper in comparisons:
        low = difference_coefficients(lower, coordinates)
        high = difference_coefficients(upper, coordinates)
        columns.append([high.get(v, 0) - low.get(v, 0) for v in vertices])
    return [[Fraction(value) for value in row] for row in zip(*columns)]


def unique_relation(matrix):
    """有理行消元；证书应只有一个自由列，返回以该列为一的关系。"""
    pivot_columns = []
    width = len(matrix[0])
    for column in range(width):
        row = len(pivot_columns)
        candidate = next((i for i in range(row, len(matrix)) if matrix[i][column]), None)
        if candidate is None:
            continue
        matrix[row], matrix[candidate] = matrix[candidate], matrix[row]
        matrix[row] = [x / matrix[row][column] for x in matrix[row]]
        for i, other in enumerate(matrix):
            if i != row and other[column]:
                multiple = other[column]
                matrix[i] = [x - multiple * y for x, y in zip(other, matrix[row])]
        pivot_columns.append(column)

    free_columns = sorted(set(range(width)) - set(pivot_columns))
    assert len(free_columns) == 1
    free = free_columns[0]
    relation = [Fraction(0)] * width
    relation[free] = Fraction(1)
    for row, column in enumerate(pivot_columns):
        relation[column] = -matrix[row][free]
    return relation


def original_block_template():
    """生成三阶序列 Z₂(4) 的非空原块及其首末删减图。"""
    blocks = [(False, []), (True, [0]), (False, [0]), (False, [0]),
              (False, [0]), (True, [0]), (False, [])]
    for _ in range(2, 5):
        specials = [i for i, (marked, _) in enumerate(blocks) if marked]
        symbols = 1 + max(letter for _, block in blocks for letter in block)
        count = len(specials)
        first = [(marked, [letter + count for letter in block]) for marked, block in blocks]
        second = [(marked, [letter + count + symbols for letter in block]) for marked, block in blocks]
        for letter, i in enumerate(specials):
            first[i][1].append(letter)
            first[i + 1][1].insert(0, letter)
            second[i - 1][1].append(letter)
            second[i][1].insert(0, letter)
        blocks = first + [(False, list(reversed(range(count))))] + second

    occurrences = {}
    for i, block in enumerate(block for _, block in blocks if block):
        for j, letter in enumerate(block):
            occurrences.setdefault(letter, []).append((i, j))
    occurrences = {v: positions for v, positions in occurrences.items() if len(positions) >= 3}
    sources = {i for positions in occurrences.values() for i, _ in positions[1:-1]}
    vertices = [("源", i) for i in sources] + [("汇", letter) for letter in occurrences]

    def physical_key(vertex):
        role, name = vertex
        if role == "源":
            return name, 1, 0
        i, j = occurrences[name][-1]
        return i, 0, j

    def time_key(vertex):
        role, name = vertex
        if role == "源":
            return name, 1, 0
        i, j = occurrences[name][0]
        return i, 2, j

    physical = sorted(vertices, key=physical_key)
    index = {v: i for i, v in enumerate(physical)}
    time_order = [index[v] for v in sorted(vertices, key=time_key)]
    edges = {
        (index[("源", i)], index[("汇", letter)])
        for letter, positions in occurrences.items()
        for i, _ in positions[1:-1]
    }
    return list(range(len(physical))), edges, time_order


def verify_realization(vertices, edges, gaps, spline, expected_total, expected_width, order):
    coordinates = list(accumulate(gaps, initial=0))
    n = len(vertices)
    assert len(coordinates) == n and min(gaps) > 0 and len(spline) == n - 4
    heights = [
        sum(
            coefficient * prod(coordinates[i] - x for x in coordinates[k + 1:k + 4])
            for k, coefficient in enumerate(spline)
            if i > k + 3
        )
        for i in range(n)
    ]

    @lru_cache(maxsize=None)
    def value(nodes):
        return sum(
            Fraction(heights[i], prod(coordinates[i] - coordinates[j] for j in nodes if i != j))
            for i in nodes
        )

    lower = [[] for _ in vertices]
    upper = [[] for _ in vertices]
    for a, b in edges:
        i = vertices.index(a)
        j = vertices.index(b)
        for k in range(i + 1, j):
            for u in (i, j):
                lower[u].extend(value((l, i, k, j)) for l in range(i))
                upper[u].extend(value((i, k, j, l)) for l in range(j + 1, n))
    # 最早至当前的下界共同约束当前标签，前缀最大值逐项检验整个指定全序。
    prefix_maximum = None
    widths = []
    for v in order:
        i = vertices.index(v)
        if lower[i]:
            current = max(lower[i])
            prefix_maximum = current if prefix_maximum is None else max(prefix_maximum, current)
        if upper[i] and prefix_maximum is not None:
            widths.append(min(upper[i]) - prefix_maximum)
    total = sum(map(len, lower)) + sum(map(len, upper))
    assert total == expected_total and min(widths) == expected_width
    assert all(width > 0 for width in widths)
    print(f"{n} 点全部 {total} 个双端约束可行，给定标签条件下最小间隙为 {min(widths)}。")


def verify_paths(parent_edges):
    edges = set()
    for lower, upper in PATH_COMPARISONS:
        late = (lower[1], lower[3])
        early = (upper[0], upper[2])
        edges.update((late, early))
        assert set(late) & set(early)
    vertices = sorted({v for pair in PATH_COMPARISONS for nodes in pair for v in nodes})
    assert len(vertices) == 25 and len(edges) == 16 and edges <= parent_edges
    adjacency = {v: set() for v in vertices}
    for i, j in edges:
        adjacency[i].add(j)
        adjacency[j].add(i)
    remaining = set(vertices)
    components = []
    assert max(map(len, adjacency.values())) == 2
    while remaining:
        pending = [remaining.pop()]
        component = []
        while pending:
            v = pending.pop()
            component.append(v)
            fresh = adjacency[v] & remaining
            remaining -= fresh
            pending.extend(fresh)
        assert sum(len(adjacency[v]) for v in component) == 2 * (len(component) - 1)
        components.append(len(component))
    assert sorted(components) == [2, 2, 2, 3, 3, 3, 3, 3, 4]

    original = {v: v for v in vertices}
    relation = unique_relation(comparison_matrix(vertices, original, PATH_COMPARISONS))
    assert len(relation) == 22 and all(weight > 0 for weight in relation)
    assert len(PATH_COORDINATES) == len(PATH_HEIGHTS) == len(PATH_LABELS) == len(vertices)
    assert all(a < b for a, b in zip(PATH_COORDINATES, PATH_COORDINATES[1:]))
    coordinates = dict(zip(vertices, PATH_COORDINATES))
    heights = dict(zip(vertices, PATH_HEIGHTS))
    labels = dict(zip(vertices, PATH_LABELS))

    def value(nodes):
        coefficients = difference_coefficients(nodes, coordinates)
        return sum(heights[v] * weight for v, weight in coefficients.items())

    gaps = []
    for i, j in edges:
        for u in (i, j):
            for k in vertices:
                if i < k < j:
                    gaps.extend(labels[u] - value((a, i, k, j)) for a in vertices if a < i)
                    gaps.extend(value((i, k, j, b)) - labels[u] for b in vertices if b > j)
    assert len(gaps) == 2388 and min(gaps) == Fraction(247590117763, 65017923696)
    print(f"25 点的九条路径在原间距有 22 列正关系，改变间距后 {len(gaps)} 项严格通过。")


def main():
    vertices = sorted(TIME_ORDER)
    rank = {v: i for i, v in enumerate(TIME_ORDER)}
    edges = set()
    for lower, upper in COMPARISONS:
        for nodes in (lower, upper):
            assert tuple(sorted(set(nodes))) == nodes and set(nodes) <= rank.keys()
        late = (lower[1], lower[3])
        early = (upper[0], upper[2])
        edges.update((late, early))
        assert set(late) & set(early)

    sources = {i for i, _ in edges}
    sinks = {j for _, j in edges}
    assert len(vertices) == len(rank) == 57 and len(edges) == 48
    assert sources.isdisjoint(sinks) and sources | sinks == set(vertices)
    assert sorted(sources, key=rank.get) == sorted(sources)
    for i, j in edges:
        assert i < j and rank[i] > rank[j]
    for (i, j), (k, l) in combinations(sorted(edges), 2):
        if i == k:
            assert j < l and rank[j] < rank[l]
        if j == l:
            assert i < k and rank[i] < rank[k]
        if i < k < j < l:
            assert rank[i] < rank[l]

    coordinates = {v: v for v in vertices}
    matrix = comparison_matrix(vertices, coordinates)
    relation = unique_relation([row[:] for row in matrix])
    assert all(weight > 0 for weight in relation)
    assert all(sum(a * b for a, b in zip(row, relation)) == 0 for row in matrix)
    print(f"已核验 {len(vertices)} 点、{len(edges)} 条指定边、{len(COMPARISONS)} 个差商比较。")
    print(f"有理秩为 {len(relation) - 1}，唯一关系的全部系数严格为正。")

    coordinates[5] = Fraction(11, 2)
    moved = unique_relation(comparison_matrix(vertices, coordinates))
    positive = sum(w > 0 for w in moved)
    negative = sum(w < 0 for w in moved)
    assert (positive, negative) == (50, 4)
    print(f"仅将节点 5 移至 11/2，唯一关系变为 {positive} 正、{negative} 负。")
    verify_paths(edges)
    verify_realization(vertices, edges, FULL_GAPS, FULL_SPLINE, 34796,
                       Fraction(6067269, 4448290), TIME_ORDER)
    original, original_edges, original_order = original_block_template()
    assert len(original) == 77 and len(original_edges) == 96
    assert edges <= original_edges and [v for v in original_order if v in rank] == list(TIME_ORDER)
    verify_realization(original, original_edges, ORIGINAL_GAPS, ORIGINAL_SPLINE, 85648,
                       Fraction(63481376659, 66569709450), original_order)


if __name__ == "__main__":
    main()
