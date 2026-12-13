"""用纯整数和子集枚举独立核对 38jx 的十五点例子。

不读取 Lean 构建产物。几何部分只依赖点坐标、椭圆中心和半轴。
"""

from __future__ import annotations

import argparse
from itertools import combinations
from typing import NamedTuple

Point = tuple[int, int]


class Frame(NamedTuple):
    x: int
    y: int
    a: int
    b: int


def sign(e: Frame, p: Point) -> int:
    x, y = p
    u, v, a, b = e
    return (x - u) ** 2 * b**2 + (y - v) ** 2 * a**2 - a**2 * b**2


def rotate_three(rows: list[Point]) -> list[Point]:
    return rows + [(-y, x) for x, y in rows] + [(-x, -y) for x, y in rows]


def demo(width: int) -> tuple[list[Point], list[Frame]]:
    """横纵坐标分别乘 2L+1 和 2L，桶为 (1,1+1/L)。"""
    x_scale, y_scale = 2 * width + 1, 2 * width
    pts = rotate_three([(320, 0), (312, 56), (312, -56), (280, 120), (280, -120)])
    ctr = rotate_three([(70, 0), (72, -14), (72, 14), (80, -30), (80, 30)])
    points = [(x_scale * x, y_scale * y) for x, y in pts]
    ellipses = [
        Frame(x_scale * x, y_scale * y, x_scale * 249, y_scale * 249) for x, y in ctr
    ]
    return points, ellipses


def traces(width: int, t: int, points: list[Point], ellipses: list[Frame]) -> list[int]:
    """每个点用一位表示。对每个入射关系检查严格性，返回实际迹。"""
    assert width > 0 and t > 1
    assert points and len(set(points)) == len(points)
    assert ellipses and len(set(ellipses)) == len(ellipses)
    masks = []
    for e in ellipses:
        assert 0 < e.b < e.a and width * (e.a - e.b) < e.b
        assert sign(e, (0, 0)) < 0
        row = [sign(e, p) for p in points]
        assert all(value != 0 for value in row)
        mask = sum(1 << i for i, value in enumerate(row) if value < 0)
        assert len(points) < t * mask.bit_count()
        masks.append(mask)
    return masks


def run(width: int, show: bool) -> None:
    if width < 1:
        raise ValueError("参数 L 必须为正整数。")
    points, ellipses = demo(width)
    t = 4
    masks = traces(width, t, points, ellipses)
    n = len(points)
    assert n == len(ellipses) == 15
    for i, mask in enumerate(masks):
        expected = sum(1 << j for j in range(n) if i // 5 == j // 5 and i != j)
        assert mask == expected
        if show:
            print(f"序号 {i}，点 {points[i]}，椭圆 {tuple(ellipses[i])}，迹 {mask:015b}")
    # 不使用分组结构判定候选。按基数从小到大检查所有候选，直至取得最优值。
    checked = 0
    for size in range(n + 1):
        accepted = []
        for sub in combinations(range(n), size):
            checked += 1
            pick = sum(1 << i for i in sub)
            if all(pick & mask for mask in masks):
                accepted.append(sub)
        if accepted:
            break
    assert size == 6 and len(accepted) == 10**3
    assert size > t
    print(
        f"L = {width}，15 点与 15 椭圆的 225 项严格比较均通过，全部含原点。"
        f"门槛 1/4，检查 {checked} 个子集，最小网大小 {size}，"
        f"最优网共 {len(accepted)} 个，首例序号 {accepted[0]}。"
    )


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请使用启用断言的解释器运行本核验。")
    parser = argparse.ArgumentParser(description="核验 38jx 的整坐标例子。")
    parser.add_argument("--L", type=int, default=10**6, help="桶宽的倒数，必须为正整数。")
    parser.add_argument("--show", action="store_true", help="列出坐标、半轴和迹，最低位为第零行。")
    args = parser.parse_args()
    run(args.L, args.show)
