"""从七元三列的原始支撑重算稳定性界，并逐个整数核对四份 Lean 证书。"""

import re
from pathlib import Path

from sympy import Matrix, ilcm

from followup_sources import load, require, ROOT

FOLDER = "c6-p7-free-height-stresses/"
LEAN = ROOT / "lean/analysis/EpsNetsAnalysis/Transversals/Roster"


def integers(data, name):
    return [list(map(int, line.split())) for line in data[name].decode("ascii").splitlines()]


def query(i):
    # 编号 7a+b 标记两个端点，斜率为 (b-a)/2。
    a, b = divmod(i, 7)
    return a, (4 * (b - a)) % 7


def sign(i, u):
    a, j = query(i)
    return 1 if u in (a, 7 + (a + 2 * j) % 7, 14 + (a + j) % 7) else -1


def system(sites, root, support):
    pairs = [divmod(k, 49) for k in support]
    active = {i for i, _ in pairs}
    used = sorted({u for _, u in pairs})
    require(len(set(pairs)) == len(pairs) and root in active, "支撑重复或缺少根测试")
    require(max(active) < 49 and min(active) >= 0 and max(used) < 21, "标号超出范围")
    queries = [root, *sorted(active - {root})]
    # 将符号并入权重。高度列、非根仿射系数和归一化行构成方阵。
    rows = [[int(u == v) for _, u in pairs] for v in used]
    for h in queries[1:]:
        for d in range(4):
            rows.append([int(i == h) * (sites[u] + [1])[d] for i, u in pairs])
    rows.append([sign(i, u) for i, u in pairs])
    require(len(rows) == len(pairs), "约束数与项数不一致")
    inverse = Matrix(rows).inv()
    D = ilcm(*(int(v.q) for v in inverse))
    weight = [int(D * v) for v in inverse[:, -1]]
    dual = [[[int(D * inverse[j, len(used) + (i - 1) * 4 + k]) if i else 0
              for j in range(len(pairs))] for k in range(3)] for i in range(len(queries))]
    local = [queries.index(i) for i, _ in pairs]
    require(all(w * s > 0 for w, s in zip(weight, rows[-1])), "权重与指定符号不一致")
    for j, w in enumerate(weight):
        cost = sum(abs(weight[l]) * sum(abs(dual[h][k][j]) for k in range(3))
                   for l, h in enumerate(local))
        require(1021 * cost <= 10 * D * abs(w), ("应力余量不足", j))
    values = [x for i in queries for x in query(i)]
    values += [0, *local, *(u for _, u in pairs), *weight, D]
    values += [x for block in dual for row in block for x in row]
    return active, values, len(pairs)


def main():
    data = load()
    sites = integers(data, FOLDER + "sites.txt")
    require(sites == integers(data, "c6-p7-full-layout-45/cert.txt")[:21], "正反证书的站点不同")
    require(len(sites) == 21 and len({tuple(p) for p in sites}) == 21, "原始点数或互异性错误")
    inputs = integers(data, FOLDER + "supports.txt")
    require(len(inputs) == 4, "支撑数量不符")
    used = set()
    for index, (root, *terms) in enumerate(inputs):
        current, values, n = system(sites, root, terms)
        require(current.isdisjoint(used), "两组测试重叠")
        used.update(current)
        if LEAN.is_dir():
            path = LEAN / f"Chart{index}.lean"
            code = path.read_text("utf-8-sig").split("where", 1)[1].split("set_option", 1)[0]
            require([int(t) for t in re.findall(r"-?\d+", code)] == values,
                    ("整数表与形式证书不一致", index))
        print("支撑", index + 1, "测试数", len(current), "项数", n, "整数权重及扰动界通过")
    print("四组查询互不相交，坐标误差不超过 51 时可实现数至多为 45。")
    if LEAN.is_dir():
        print("已逐个整数比对四张 Lean 应力表。")
    else:
        print("当前包未含 Lean 目录，仅复核独立有理数计算。")


if __name__ == "__main__":
    main()
