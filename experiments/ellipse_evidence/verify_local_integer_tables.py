"""用整数验证 38jy 的局部实现，支持独立保存和复读整张递归表。

生成阶段只用有理数和整数平方根。复读阶段不重算三次式，不构造浮点椭圆。
除以证书中的公共正整数后，所有位置和半轴都在指定小邻域内。
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import NamedTuple

from verify_recursive_cubic_ellipses import Q, Table, check_cubics, pattern, realize

try:
    from gmpy2 import isqrt, mpz as Z
except ImportError:
    from math import isqrt
    Z = int


class Certificate(NamedTuple):
    case: tuple[int, int, int]
    width: int
    scale: int
    points: list[tuple[int, int]]
    ellipses: list[tuple[int, int, int, int]]


class Insufficient(ValueError):
    """当前网格或扰动幅度未满足严格不等式。"""


def validate_inputs(case: tuple[int, int, int], width: int) -> None:
    if len(case) != 3 or any(type(k) is not int or k <= 0 for k in (*case, width)):
        raise ValueError("递归参数与窄桶参数都必须是正整数。")


def check(c: Certificate) -> None:
    """只按 38jl 的组合递归生成预期成员，独立核对整数几何。"""
    case, L, T, points, ellipses = c
    validate_inputs(case, L)
    rows = pattern(*case)
    columns = sum(active for active, _ in rows) * case[1]
    if T <= 0 or len(points) != len(rows) or len(ellipses) != columns:
        raise ValueError("证书的尺度或行列数不符。")
    horizontal = 4 * (2 * L + 1) * T
    vertical = 8 * L * T
    for x, y in points:
        if max(abs(8 * L * x - horizontal), abs(8 * L * y - vertical)) >= T:
            raise Insufficient("点不在指定邻域内。")
    # 横标递增、纵标递减，连续割线斜率严格下降，故每点由正法向唯一暴露。
    previous = None
    for (x, y), (xx, yy) in zip(points, points[1:]):
        dx, drop = xx - x, y - yy
        if dx <= 0 or drop <= 0:
            raise Insufficient("点的横纵次序不严格。")
        if previous is not None and drop * previous[0] <= previous[1] * dx:
            raise Insufficient("连续割线斜率未严格下降。")
        previous = dx, drop

    for j, (m, n, a, b) in enumerate(ellipses):
        if not (0 < b < a and L * (a - b) < b):
            raise Insufficient("半轴或轴比越界。")
        if 8 * L * max(abs(m), abs(n)) >= T:
            raise Insufficient("椭圆中心越界。")
        for value, target in ((a, horizontal), (b, vertical)):
            lower, upper = 8 * L * value - T, 8 * L * value + T
            if not (0 < lower and lower**2 < 2 * target**2 < upper**2):
                raise Insufficient("半轴离参考值太远。")
        aa, bb = a**2, b**2
        rhs = aa * bb
        if bb * m**2 + aa * n**2 >= rhs:
            raise Insufficient("原点不是共同内点。")
        for i, (x, y) in enumerate(points):
            sign = bb * (x - m)**2 + aa * (y - n)**2 - rhs
            if sign == 0 or (sign < 0) != (j in rows[i][1]):
                raise Insufficient(f"第 {i} 行与第 {j} 列触边或关联不符。")


def floor_value(x: Q, T: int) -> int:
    return Z(x.numerator) * T // Z(x.denominator)


def floor_radius(square: Q, T: int) -> int:
    if square <= 0:
        raise Insufficient("平方半轴非正。")
    return isqrt(floor_value(square, T * T))


def rounded(
    case: tuple[int, int, int], L: int, table: Table, ys: list[Q], kappa: Q, k: int
) -> Certificate:
    """取 38jy 中的 r = t = 2^(-k)，以 t 的六次幂为网格步长。"""
    t = Q(1, Z(1) << k)
    T = Z(1) << (6 * k)
    u = 1 + Q(1, 2 * L)
    points = []
    for row, y in zip(table.rows, ys, strict=True):
        s = t * row.x
        X = (1 + 2 * s - s**2) / (1 + s**2)
        Y = (1 - 2 * s - s**2) / (1 + s**2)
        points.append((floor_value(u * X, T), floor_value(Y + t**4 * y, T)))
    ellipses = []
    for col in table.cols:
        c0, c1, c2, c3 = -kappa * col.b**2, col.b, -col.a, -col.c
        A = 1 + t * c3 / 4
        if A <= 0:
            raise Insufficient("椭圆二次项非正。")
        M = t * (t**2 * c1 / 4 - t * c2 / 4 + c3 / 8) / A
        W = t * (-t**2 * c1 / 4 - t * c2 / 4 - c3 / 8)
        G = A * M**2 + W**2 + 2 + 2 * t * (t**3 * c0 + t * c2 / 2 + c3 / 8)
        ellipses.append((
            floor_value(u * M, T), floor_value(W, T),
            floor_radius(u**2 * G / A, T), floor_radius(G, T),
        ))
    return Certificate(case, L, T, points, ellipses)


def generate(case: tuple[int, int, int], L: int) -> Certificate:
    validate_inputs(case, L)
    d, m, length = case
    law = tuple(Q(1, 128 ** (m - i - 1)) for i in range(m))
    kappa = law[0] / 2048
    table = realize(d, law, length, kappa, law[0] / 4096, Q(2))
    ys, margin = check_cubics(table, d, m, length, kappa)
    # 初始估计只加速搜索。所有条件都要在取整后重新检验。
    size = max(max(col.a, col.b, col.c, kappa * col.b**2) for col in table.cols)
    k = 8 + max(
        L.bit_length() + max(0, size.numerator.bit_length() - size.denominator.bit_length()),
        margin.denominator.bit_length() - margin.numerator.bit_length(),
    )
    while True:
        try:
            c = rounded(case, L, table, ys, kappa, k)
            check(c)
            return c
        except Insufficient:
            k *= 2


def save(c: Certificate, path: Path) -> None:
    """大整数写成十六进制字符串，避免十进制长度限制。"""
    data = {
        "version": 1,
        "case": c.case,
        "L": hex(c.width),
        "scale": hex(c.scale),
        "points": [[hex(v) for v in p] for p in c.points],
        "ellipses": [[hex(v) for v in e] for e in c.ellipses],
    }
    with path.open("x", encoding="utf-8", newline="\n") as out:
        json.dump(data, out, indent=1)
        out.write("\n")


def read(path: Path) -> Certificate:
    data = json.loads(path.read_text(encoding="utf-8"))
    if data.get("version") != 1:
        raise ValueError("无法识别的整数证书版本。")

    def integer(v: str) -> int:
        if not isinstance(v, str) or not v.startswith(("0x", "-0x")):
            raise ValueError("证书坐标应为十六进制整数。")
        return Z(v, 16)

    return Certificate(
        tuple(data["case"]), int(integer(data["L"])), integer(data["scale"]),
        [tuple(integer(v) for v in p) for p in data["points"]],
        [tuple(integer(v) for v in e) for e in data["ellipses"]],
    )


def main() -> None:
    if not __debug__:
        raise RuntimeError("请使用启用断言的解释器运行核验。")
    parser = argparse.ArgumentParser(description="生成或复读 38jy 的局部整数证书。")
    parser.add_argument("--case", nargs=3, type=int, help="指定出现次数、端口宽度、切长。")
    parser.add_argument("--L", type=int, help="轴比介于 1 与 1+1/L，邻域半径为 1/(8L)。")
    output = parser.add_mutually_exclusive_group()
    output.add_argument("--save", type=Path, help="生成并写入新的整数证书文件。")
    output.add_argument("--read", type=Path, help="只复核已有证书，不生成几何构造。")
    args = parser.parse_args()
    if args.read:
        c = read(args.read)
        if (args.case and tuple(args.case) != c.case) or (args.L is not None and args.L != c.width):
            raise ValueError("证书参数与命令行指定值不符。")
        check(c)
    else:
        c = generate(tuple(args.case or (2, 2, 1)), 1000000 if args.L is None else args.L)
        if args.save:
            save(c, args.save)
            copy = read(args.save)
            if copy != c:
                raise ValueError("回读的整数数据不一致。")
            check(copy)
    count = len(c.points) * len(c.ellipses)
    print(
        f"参数 {c.case}，窄桶参数 {c.width}，整数尺度位数 {c.scale.bit_length()}，"
        f"{len(c.points)} 个严格暴露点，{len(c.ellipses)} 枚椭圆，"
        f"全部 {count} 项整数比较通过。"
    )


if __name__ == "__main__":
    main()
