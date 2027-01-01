"""指定两点不参加凸五边形时，排除大于两倍上界的有限例。"""

from pathlib import Path
import sys
from pentagons import build
from sat_trace import exclude
from verify_shortcuts import require


def formula(k, n):
    require(k >= 5)
    return build(n, 2, k=k)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    for k in map(int, sys.argv[2:]):
        n = 2 * k + 1
        F = formula(k, n)
        dst = folder / f"two_{k}"
        F.save(dst.with_suffix(".cnf"))
        print("凸子集上限", k, "点数", n, "变量", len(F.names), "子句", len(F.clauses), flush=True)
        info = exclude(F, "cadical300", dst.with_suffix(".proof"))
        print("已排除，冲突数", info["conflicts"], flush=True)
