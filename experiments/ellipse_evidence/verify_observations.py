"""复核历史样本的统计口径、两类打包计数及二点判别例。"""

import csv
import re
from fractions import Fraction
from pathlib import Path

import numpy as np

from sampled_traces import SampledTraces, survives_sampled_rectangle


def require(ok, message):
    if not ok:
        raise ValueError(message)


def check_two_points():
    points = ((2, 3), (3, 2))
    for order in [(Fraction(7, 2), Fraction(9, 2)), (Fraction(9, 2), Fraction(7, 2))]:
        samples = SampledTraces()
        for t in order:
            trace = tuple(i for i, (x, y) in enumerate(points) if x < t and y < t and x + y > t)
            require(trace == (0, 1), "二点迹发生变化")
            exact = t - 2 >= 2
            uv = np.log(np.array(points, dtype=float) / float(t))
            survives = survives_sampled_rectangle(uv[:, 0], uv[:, 1], 2)
            require(survives == exact, "采样实现的判定与有理不等式不一致")
            if samples.needs_realization(trace, trace):
                samples.record(trace, survives)
        require(samples.trace_lists() == ([(0, 1)], [(0, 1)]), "先后次序影响了存在性统计")


def check_observations():
    root = Path(__file__).with_name("observations")
    with (root / "comparison.tsv").open(encoding="utf-8", newline="") as stream:
        rows = list(csv.DictReader(stream, delimiter="\t"))
    checked = 0
    for source in ("7638", "7656"):
        group = [r for r in rows if r["日志"] == source]
        for old in (True, False):
            filename = ("task-" if old else "any-") + source + ".txt"
            records = [(i, l) for i, l in enumerate((root / filename).read_text("utf8").splitlines(), 1) if "重迹=" in l]
            require(len(records) == len(group), "参数组数与日志不符")
            for row, (i, line) in zip(group, records):
                m = re.search(r"^\[([^\]]+)\] n=(\d+), r=(\d+).*?t0=(\d+), t1=(\d+) \| 重迹=(\d+) -> 存活=(\d+)", line)
                require(m is not None, "无法识别一行数据")
                columns = ["点集构型", "n", "r", "t0", "t1", "采样重迹数", "程序报告存活数" if old else "采样实现中至少一组存活数"]
                require(list(m.groups()) == [row[k] for k in columns], "参数、重迹或存活计数不一致")
                matches = (re.search(r"m_raw=(\d+) \(B_raw=([\d.]+)\) -> m_surv=(\d+) \(B_surv=([\d.]+)\)", line)
                           if source == "7638" else re.search(r"B_raw=([\d.]+) \(m=(\d+)\) -> B_surv=([\d.]+) \(m=(\d+)\)", line))
                require(matches is not None, "缺失贪心打包结果")
                values = list(matches.groups())
                if source == "7656":
                    values = [values[1], values[0], values[3], values[2]]
                expected = [row["剥离前贪心打包"], row["剥离前打包比"], row["剥离后贪心打包" if old else "修订后贪心打包数"], row["剥离后打包比" if old else "修订后贪心打包比"]]
                require(values == expected, "贪心数或归一化比与原始输出不一致")
                require(not old or i == int(row["行"]), "历史日志行号错误")
        checked += len(group)
    require(checked == len(rows) == 36, "应有 36 组参数")
    require(all(int(r["程序报告存活数"]) <= int(r["采样实现中至少一组存活数"]) <= int(r["采样重迹数"]) for r in rows), "存活数不满足包含关系")
    require([sum(int(r[k]) for r in rows) for k in ("采样重迹数", "程序报告存活数", "采样实现中至少一组存活数")] == [562705, 4304, 4383], "汇总计数错误")


if __name__ == "__main__":
    check_two_points()
    check_observations()
    print("二点判别例及两种实现顺序均通过。36 组参数的重迹、存活与打包计数均已对照原始输出。")
