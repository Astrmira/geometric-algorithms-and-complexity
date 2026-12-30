"""仅以整数和有理数核对 C7 指定球迹与 C5 固定样本删点表。"""
from fractions import Fraction as Q
from itertools import combinations, permutations
from math import prod

from sources import read_json, require


def roster():
    cert = read_json("A0884", "cert.json")
    points = [tuple(map(Q, p)) for p in cert["physical"]]
    require(len(points) == len(set(points)) == 21 and all(len(p) == 3 for p in points),
            "三列必须各有七个互异的三维点")
    seen = set()
    slack = []
    for ball in cert["balls"]:
        i, j = ball["i"], ball["j"]
        require(0 <= i < 7 and 0 <= j < 7 and (i, j) not in seen, "请求重复或越界")
        seen.add((i, j))
        expected = {i, 7 + j, 14 + (4 * (i + j)) % 7}
        require(sorted(expected) == ball["labels"], "请求的第三列下标错误")
        c, r2 = tuple(map(Q, ball["center"])), Q(ball["radius2"])
        require(len(c) == 3 and r2 > 0, "球心或半径不合法")
        for k, p in enumerate(points):
            power = r2 - sum((x - y) ** 2 for x, y in zip(p, c))
            slack.append(power if k in expected else -power)
    require(len(seen) == 49 and min(slack) > Q(462, 10**7), "指定三点球迹不成立")
    result = read_json("A0884", "root-independent-results.json")
    require(min(slack) == Q(result["min_power_slack"]), "最小严格余量与原记录不符")
    print(f"C7 自由三列通过，{len(seen)} 个请求，{len(slack)} 次有理比较，最小平方余量约 {float(min(slack)):.10g}")


def det3(rows):
    return sum(sign * prod(rows[i][p[i]] for i in range(3)) for sign, p in PERMS)


PERMS = [(1 if (p[0] + 1) % 3 == p[1] else -1, p) for p in permutations(range(3))]


def small_traces(points):
    # 球的开条件写成 u·x + v > |x|²。四个边界等式给出参数空间的一个顶点。
    # 在该顶点，四点仿射无关使四个符号可以任意微扰，其余符号固定。
    norm = [sum(x * x for x in p) for p in points]
    traces = set()
    for base in combinations(range(len(points)), 4):
        a = base[0]
        rows = [[x - y for x, y in zip(points[i], points[a])] for i in base[1:]]
        den = det3(rows)
        require(den != 0, "存在共面四元组")
        num = [det3([[norm[i] - norm[a] if j == h else x for j, x in enumerate(row)]
                     for i, row in zip(base[1:], rows)]) for h in range(3)]
        inner = 0
        for i, p in enumerate(points):
            z = sum((x - y) * t for x, y, t in zip(p, points[a], num))
            z -= den * (norm[i] - norm[a])
            require((z == 0) == (i in base), "边界点错误或存在共球五元组")
            if z * den > 0:
                inner |= 1 << i
        # 删除至多两点，只需大小为 3 到 5 的原球迹。
        for count in range(5):
            if 3 <= inner.bit_count() + count <= 5:
                traces.update(inner | mask(s) for s in combinations(base, count))
    return traces


def compact_roster():
    cert = read_json("A0886", "compact-ordinary-cert.json")
    d = cert["D"]
    points = cert["points"]
    require(d == 100000 and len(points) == len(set(map(tuple, points))) == 21,
            "短整数证书的尺度或点数不符")
    require(all(len(p) == 3 and all(type(v) is int for v in p) for p in points), "短证书点坐标有误")
    seen, slack = set(), []
    for ball in cert["balls"]:
        i, j, c, r = ball["i"], ball["j"], ball["center"], ball["radius2D"]
        require(all(type(x) is int for x in [i, j, r, *c]) and len(c) == 3 and r > 0,
                "短证书球参数有误")
        expected = {i, j + 7, 14 + (4 * (i + j)) % 7}
        require(ball["labels"] == sorted(expected), "短证书目标不符")
        seen.add((i, j))
        for k, p in enumerate(points):
            z = r * d - sum((x - y) ** 2 for x, y in zip(p, c))
            slack.append(z if k in expected else -z)
    require(seen == set((i, j) for i in range(7) for j in range(7)) and len(slack) == 1029,
            "短证书缺少请求或包含重复请求")
    require(min(slack) == cert["min_int_slack"] == 419126, "短整数证书的严格余量有误")
    print(f"C7 短证书通过，最小整数余量 {min(slack)}，坐标分母 {d}")


def mask(labels):
    return sum(1 << i for i in labels)


def stock():
    points = read_json("A0983", "seed.json")["P"]
    require(len(points) == 16 and all(len(p) == 3 and all(type(x) is int for x in p)
                                      for p in points), "整数母样本不符")
    table = read_json("A0983", "all-120-results.json")
    traces = small_traces(points)
    exceptional = []
    total_fives = total_three = 0
    pairs = list(combinations(range(16), 2))
    require([r["delete"] for r in table["rows"]] == [list(s) for s in pairs], "删点表不完整")
    for row in [None] + table["rows"]:
        deleted = mask(row["delete"]) if row else 0
        kept = [i for i in range(16) if not (deleted >> i) & 1]
        # 旧点上的严格球可在保持符号时避开被删的点，所以直接限制完整母表即可。
        triples = {m & ~deleted for m in traces if (m & ~deleted).bit_count() == 3}
        safe = [s for s in combinations(kept, 5)
                if all(mask(t) not in triples for t in combinations(s, 3))]
        if row is None:
            require(len(triples) == table["original"]["b3"] == 207 and len(safe) == 13
                    and sorted(map(mask, safe)) == sorted(table["original"]["safe"]), "母表有误")
            continue
        total_fives += 2002
        total_three += len(triples)
        require((deleted, len(triples), len(safe)) == (row["D"], row["b3"], row["safe"]),
                f"删点统计不符，掩码 {deleted}")
        if safe:
            witness = row["firstOriginal"]
            require(tuple(witness) in safe and [kept.index(i) for i in witness] == row["firstRetained"],
                    f"安全五点见证不符，掩码 {deleted}")
        else:
            require(row["firstOriginal"] is None and row["firstRetained"] is None, "空见证不符")
            exceptional.append(deleted)
    require(exceptional == table["remaining"] and len(exceptional) == 14, "例外清单不符")
    require((total_three, total_fives) == (18342, 240240), "三点或五点汇总错误")
    print(f"C5 母表通过，207 个三点迹，13 个安全五点。120 个核心已核对 {total_fives} 组五点")
    print("其中 106 个核心直接排除，其余 14 个需另证，删点掩码为", *exceptional)


if __name__ == "__main__":
    roster()
    compact_roster()
    stock()
