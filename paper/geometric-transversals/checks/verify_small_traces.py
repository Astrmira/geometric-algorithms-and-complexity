"""从附录 B 读取十点和十五点坐标，使用整数行列式复算三点球迹。"""

from collections import Counter
from itertools import combinations, permutations
from math import comb, prod
from pathlib import Path
import re


CHAPTER = Path(__file__).resolve().parents[1] / "chapters" / "appendix-sites.tex"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def coordinates(text, label, size):
    tag = r"\label{cert:" + label + "-sites}"
    require(text.count(tag) == 1, f"无法唯一定位坐标表 {tag}")
    table = text.split(tag)[1].split(r"\end{tabular}", 1)[0]
    points = [tuple(map(int, row)) for row in re.findall(
        r"\(\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*(-?\d+)\s*\)", table)]
    require(len(points) == len(set(points)) == size, f"{size} 点表缺少坐标或有重复点")
    return points


def determinant(rows):
    """按排列展开四阶行列式，保留符号。"""
    total = 0
    for p in permutations(range(4)):
        inversions = sum(a > b for a, b in combinations(p, 2))
        total += (-1) ** inversions * prod(row[j] for row, j in zip(rows, p))
    return total


def triples(points):
    """逐个四点集求仿射插值，将边界上的任意子集向球内微扰。"""
    rows = [p + (1,) for p in points]
    norms = [sum(x * x for x in p) for p in points]
    result = set()
    for boundary in combinations(range(len(points)), 4):
        denominator = determinant([rows[i] for i in boundary])
        require(denominator != 0, f"四点共面 {boundary}")
        # 用克拉默法则求四个系数的分子，不做浮点除法。
        numerators = [
            determinant([rows[i][:j] + (norms[i],) + rows[i][j + 1:] for i in boundary])
            for j in range(4)
        ]
        inside = set()
        for i, row in enumerate(rows):
            residual = sum(a * b for a, b in zip(row, numerators)) - denominator * norms[i]
            require((residual == 0) == (i in boundary), f"球面等号异常 {boundary}，点 {i}")
            if residual * denominator > 0:
                inside.add(i)
        if len(inside) <= 3:
            for extra in combinations(boundary, 3 - len(inside)):
                result.add(frozenset(inside.union(extra)))
    return result


def coverage(family, size, order):
    """统计每个给定大小的子集包含多少个已认证三元组。"""
    return Counter(sum(frozenset(t) in family for t in combinations(group, 3))
                   for group in combinations(range(size), order))


def main():
    text = CHAPTER.read_text(encoding="utf-8")
    ten = triples(coordinates(text, "ten", 10))
    counts = coverage(ten, 10, 4)
    require(len(ten) == 71 and counts == {1: 53, 2: 65, 3: 54, 4: 38},
            f"十点表覆盖计数与正文不符 {counts}")
    print("十点表通过。71 个三元组覆盖全部 210 个四点集。")

    fifteen = triples(coordinates(text, "fifteen", 15))
    for size, expected in enumerate((62, 86, 110, 142, 178), 11):
        prefix = {triple for triple in fifteen if max(triple) < size}
        counts = coverage(prefix, size, 5)
        require(len(prefix) == expected and counts[0] == 0, f"{size} 点前缀核验失败")
        print(f"{size} 点前缀通过。{len(prefix)} 个三元组覆盖全部 {comb(size, 5)} 个五点集。")
    # 坐标表之后的第一个独立公式给出分划。
    after_table = text.split(r"\label{cert:fifteen-sites}")[1].split(r"\end{tabular}", 1)[1]
    equation = after_table.split(r"\[", 1)[1].split(r"\]", 1)[0]
    partition = [tuple(map(int, row)) for row in re.findall(
        r"\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)", equation)]
    require(len(partition) == 5 and sorted(i for t in partition for i in t) == list(range(15))
            and all(frozenset(t) in fifteen for t in partition), "十五点分划核验失败")
    print("十五点表的五个互不相交球迹均已核验。")


if __name__ == "__main__":
    main()
