"""独立计算 Nivasch 普通块的端点矩形，再与原词逐块核对。"""

from bisect import bisect_left
from dataclasses import dataclass
from functools import cache
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from src.fat_ellipses_unconditional_op2b import _build_nivasch_z_blocks


@dataclass(frozen=True)
class Port:
    index: int
    last_count: int


@dataclass(frozen=True)
class Live:
    index: int
    first: bool
    parallel_base: bool = False


@dataclass(frozen=True)
class Frozen:
    first: bool
    anchor: tuple[int, int]
    scope: tuple[int, int]
    start: int
    end: int
    step: int
    parallel_base: bool = False

    def relocate(self, scale, offset):
        def coord(x):
            return scale * x + offset

        return Frozen(self.first, tuple(map(coord, self.anchor)), tuple(map(coord, self.scope)),
                      coord(self.start), coord(self.end), scale * self.step, self.parallel_base)


def freeze(row, last_count, width, total):
    left = row.index * width
    middle = left + last_count
    right = left + width
    start, end = (middle, right) if row.first else (left, middle)
    return Frozen(row.first, (left, right), (0, total), start, end, 1, row.parallel_base)


@cache
def diagram(d, m):
    # 此递归只传端口数、末现数与行类型，不使用原词或字母名。
    if d == 1:
        return (Port(0, 0), Live(0, True, True), Port(1, m)), 2
    if m == 1:
        single = Frozen(True, (0, 1), (0, 2), 0, 1, 1)
        return ((Live(0, False), Port(0, 0), Live(0, True))
                + (single,) * (2 * d - 3)
                + (Live(1, False), Port(1, 1), Live(1, True))), 2

    inner, width = diagram(d, m - 1)
    outer, outer_count = diagram(d - 1, width)
    last_counts = {row.index: row.last_count for row in outer if isinstance(row, Port)}
    total = width * outer_count
    rows = []
    for row in outer:
        if isinstance(row, Frozen):
            rows.append(row.relocate(width, 0))
        elif isinstance(row, Live):
            rows.append(freeze(row, last_counts[row.index], width, total))
        else:
            for local in inner:
                offset = row.index * width
                if isinstance(local, Port):
                    rows.append(Port(offset + local.index,
                                     local.last_count + int(local.index < row.last_count)))
                elif isinstance(local, Live):
                    rows.append(Live(offset + local.index, local.first))
                else:
                    rows.append(local.relocate(1, offset))
    return tuple(rows), total


def verify(d, m):
    rows, count = diagram(d, m)
    blocks, special, columns = _build_nivasch_z_blocks(d, m)
    assert len(blocks) == len(rows)
    ends = [[] for _ in range(columns)]
    last_counts = {}
    for block, flag, row in zip(blocks, special, rows):
        assert flag == isinstance(row, Port)
        if flag:
            for position, letter in enumerate(block):
                ends[letter].append(row.index * m + position)
            last_counts[row.index] = row.last_count
    assert all(len(pair) == 2 for pair in ends)
    height = count.bit_length() - 1
    levels = [height - ((s // m) ^ (t // m)).bit_length() for s, t in ends]
    ordered = [sorted((pair[side], pair[1 - side], letter)
                      for letter, pair in enumerate(ends)) for side in range(2)]
    counts = [0, 0, 0]
    for block, row in zip(blocks, rows):
        if isinstance(row, Port):
            if d >= 2:
                left = [levels[e] for e in block[:row.last_count]]
                right = [levels[e] for e in block[row.last_count:]]
                assert all(a < b for a, b in zip(left, left[1:]))
                assert all(a > b for a, b in zip(right, right[1:]))
            continue
        if isinstance(row, Live):
            row = freeze(row, last_counts[row.index], m, m * count)
        else:
            row = row.relocate(m, 0)
        left, right = row.anchor
        low, high = row.scope
        data = ordered[int(not row.first)]
        begin, end = bisect_left(data, (left,)), bisect_left(data, (right,))
        members = [(x, letter) for x, other, letter in data[begin:end]
                   if low <= other < high and not left <= other < right]
        assert [letter for _, letter in reversed(members)] == block
        # 此等式同时验证任何连续子段，没有逐一枚举二次多个子段。
        assert (row.end - row.start) // row.step == len(block)
        assert all(row.start + i * row.step <= x < row.start + (i + 1) * row.step
                   for i, (x, _) in enumerate(members))
        values = [levels[e] for e in block]
        if row.parallel_base:
            assert len(set(values)) <= 1
        elif row.first:
            assert all(a < b for a, b in zip(values, values[1:]))
        else:
            assert all(a > b for a, b in zip(values, values[1:]))
        counts[0] += 1
        counts[1] += len(block)
        counts[2] += len(block) * (len(block) + 1) // 2
    return counts


if __name__ == "__main__":
    for d, m in ((1, 7), (2, 1), (7, 1), (2, 6), (2, 8), (3, 3), (5, 2)):
        rows, entries, parts = verify(d, m)
        print(f"Z_{d}({m})：{rows} 个普通块、{entries} 个真项、{parts} 个非空连续切段全部吻合。")
