"""核验五行森林的单调阈值分类，以及六行禁树的六个局部实现。"""

from itertools import combinations, permutations


ROWS = (1, 2, 3, 4, 5)


def relevant_traces():
    traces = {}
    for size in (2, 3):
        for trace in combinations(ROWS, size):
            words = [
                "".join("1" if row in trace else "0" for row in ROWS if row != omit)
                for omit in ROWS
            ]
            if "1010" in words or "0101" in words:
                traces[trace] = words
    return traces


def is_forest(family):
    groups = {row: row for row in ROWS}
    for trace in family:
        parts = {groups[row] for row in trace}
        if len(parts) != len(trace):
            return False
        merged = min(parts)
        groups = {
            row: merged if group in parts else group for row, group in groups.items()
        }
    return True


def monotone_feasible(intervals):
    largest_lower = -1
    for lower, upper in intervals:
        largest_lower = max(largest_lower, lower)
        if largest_lower >= upper:
            return False
    return True


def verify_six_row_witness():
    rows = (1, 2, 3, 4, 5, 6)
    queries = (({2, 4}, 0), ({1, 3, 4, 6}, 10), ({3, 5}, 20))
    # 所有形状与阈值同时乘十，便可用整数检查严格余量。
    thresholds = (
        (30, 9, 8, 7, 6),
        (30, 28, 25, 21, 15),
        (0, 4, 8, 12, 16),
        (0, 4, 8, 12, 16),
        (10, 8, 5, 1, -2),
        (18, 16, 14, 12, -2),
    )
    for omitted, values in zip(rows, thresholds):
        kept = [row for row in rows if row != omitted]
        assert all(a < b for a, b in zip(values, values[1:])) or all(
            a > b for a, b in zip(values, values[1:])
        )
        for other, threshold in zip(kept, values):
            for trace, time in queries:
                word = "".join("1" if row in trace else "0" for row in kept if row != other)
                if word == "1010":
                    assert time < threshold
                elif word == "0101":
                    assert time > threshold


def main():
    traces = relevant_traces()
    assert len(traces) == 10
    passed_four = 0
    forbidden = set()
    for size in range(1, 5):
        for family in combinations(traces, size):
            if not is_forest(family):
                continue
            for order in permutations(family):
                intervals = []
                for i in range(5):
                    lower = max(
                        (j for j, trace in enumerate(order) if traces[trace][i] == "1010"),
                        default=-1,
                    )
                    upper = min(
                        (j for j, trace in enumerate(order) if traces[trace][i] == "0101"),
                        default=size,
                    )
                    intervals.append((lower, upper))
                if any(lower >= upper for lower, upper in intervals):
                    continue
                passed_four += 1
                if not monotone_feasible(intervals) and not monotone_feasible(reversed(intervals)):
                    forbidden.add(order)

    expected = {
        ((2, 3, 5), (1, 3), (2, 4)),
        ((2, 4), (3, 5), (1, 3, 4)),
    }
    assert passed_four == 138
    assert forbidden == expected
    verify_six_row_witness()
    print(f"四行约束通过 {passed_four} 种，五行另排除 {len(forbidden)} 种，均已精确核对。")
    print("六行禁树的六个五行限制均已用整数核对。")


if __name__ == "__main__":
    main()
