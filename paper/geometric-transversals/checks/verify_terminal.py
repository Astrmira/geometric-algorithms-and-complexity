"""从附录 B 的两组权重直接复算第 17 章的 Bernstein 上界，全部使用有理数。"""

from ast import literal_eval
from fractions import Fraction as F
from math import ceil, comb
from pathlib import Path
import re
import sys

PAPER = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PAPER.parents[1] / "experiments"))
from verify_anchor_moments import average, bernstein, ramp, separation
from verify_halfspace_gap import depth


def require(ok, message):
    if not ok:
        raise ValueError(message)


def entries(group):
    return re.findall(r"\$([^$]+)\$", group.replace(r"\allowbreak ", ""))


def tents(group):
    result = []
    for item in entries(group):
        match = re.fullmatch(r"(\d+)(?:\[([\d,]+)\]|\^\{\((\d+)\)\})?", item)
        require(match is not None, f"无法读取帐篷权重 {item}")
        base, weights, count = match.groups()
        weights = tuple(map(int, (weights or "1").split(",")))
        result.extend([(int(base), weights)] * int(count or "1"))
    return result


def coefficients():
    text = (PAPER / "chapters/audits.tex").read_text(encoding="utf-8")
    extra = (PAPER / "chapters/17-coefficients.tex").read_text(encoding="utf-8")
    prefix, final = text.split(r"\label{sec:terminal-weights}")
    base = {}
    for row in prefix.split(r"\subsection*{$K=")[1:]:
        head, body = row.split(r"Tents\quad", 1)
        k, n, last, bound = map(int, re.findall(r"-?\d+", head))
        a, b = body.split(r"\par Ramps\quad", 1)
        weights = [(i, F(int(w), 10000)) for i, w in enumerate(entries(b.split(r"\par")[0]))]
        base[k] = (tents(a), weights, [])
        yield k, k + int(k == 12), last, n, last + 1, bound, False, base[k]
    require(sorted(base) == list(range(6, 13)), "首轮证书不完整")
    changes = {}
    for block in extra.split(r"\textbf{$K=")[1:]:
        k = int(block.split("$")[0])
        a, b = block.split(r"Ramps\quad")
        b, c = b.split(r"Depth\quad")
        weights = []
        for item in entries(b):
            i, w = item.split("{:}")
            weights.append((int(i), F(int(w), 10**6)))
        pieces = []
        for item in entries(c):
            u, v, w = map(int, re.findall(r"-?\d+", item))
            require(0 <= 2*v <= u-4 and w >= 0, "深度项超出适用范围")
            pieces.append((u, F(w, 10**6), depth(u, v)))
        changes[k] = (tents(a.split(r"Tents\quad")[1]), weights, pieces)
    require(sorted(changes) == [10, 11, 12], "第二轮替换表不完整")
    rows = re.findall(r"(\d+)&(\d+)&(\d+)&(\d+)&(\d+)&\$(-?\d+)\$", final.split(r"\bottomrule")[0])
    require([int(r[0]) for r in rows] == list(range(6, 13)), "第二轮证书不完整")
    for row in rows:
        k, m, last, n, d, bound = map(int, row)
        yield k, m, last, n, d, bound, True, changes.get(k, base[k])


def check(k, m, last, n, d, printed, terminal, data):
    tent, ramps, pieces = data
    require(n > 0 and n % 2 == 0 and last > m >= 6, "抽样或区间参数无效")
    require(len(tent) == last-m+2, "帐篷项数不正确")
    require(all(0 <= j < n//2 and w >= 0 for j, w in ramps), "斜坡项超出范围")
    require(d == max([last+1] + [u-3 for u, _, _ in pieces]), "多项式次数不符")
    q = F(122, 25*k) if terminal else F(49, 10*k)
    tail = F(49, 10) if terminal else F(k)

    def value(x):
        h = ((4-m)*m*separation(m-1, 1, x) + m*(m-1)*separation(m-2, 1, x))/4
        y = h-k
        for t, (start, weights) in enumerate(tent, m-1):
            cost = q*m/4 if t == m-1 else tail if t == last else q
            y += cost*average(t, n, start, weights, x, q)
        y += sum(w*ramp(n, j, x) for j, w in ramps if w)
        for _, w, poly in pieces:
            y += w*sum(a*comb(r, i)*x**i*(1-x)**(r-i) for (r, i), a in poly.items())
        return y

    values = [value(F(j, n*d)) for j in range(n*d//2+1)]
    high = max(max(bernstein(values[j*d:(j+1)*d+1])) for j in range(n//2))
    require(high < 0 and ceil(10**6*high) == printed, f"K={k} 的最大系数与附录不符")
    print(f"第 {1+int(terminal)} 轮，K={k}，{n//2} 个闭区间，系数上界为 {printed} 个百万分之一。", flush=True)


def compare_lean(plans, source):
    """把附录的有理权重和 Lean 输入逐行比较，包含省略的零项。"""
    text = source.read_text(encoding="utf-8")
    tables = re.findall(r"def ((?:first|second)\d+) : Plan :=\s*⟨(.*?)⟩", text, re.S)
    require(len(tables) == len(plans) == 14, "Lean 或附录的证书数有误")
    seen = set()
    for (name, raw), spec in zip(tables, plans):
        k, m, last, n, d, bound, terminal, (mix, ramps, pieces) = spec
        expected = ("second" if terminal else "first") + str(k)
        require(name == expected and name not in seen, f"证书名称不匹配或重复，当前为 {name}")
        seen.add(name)
        row = literal_eval("(" + raw.replace("true", "True").replace("false", "False") + ")")
        require(row[:7] == (terminal, k, m, last, n, d, -bound), f"{name} 的参数或上界有误")
        expanded = [[(j + h, a) for h, a in enumerate(w)] for j, w in mix]
        require(row[7] == expanded, f"{name} 的帐篷权重有误")
        require([(j, F(w, 10**6)) for j, w in row[8]] == [(j, w) for j, w in ramps if w],
                f"{name} 的斜坡权重有误")
        require([(u, F(w, 10**6), depth(u, r)) for u, r, w in row[9]] == pieces,
                f"{name} 的深度项有误")
    count = sum((spec[4] + 1) * (spec[3] // 2) for spec in plans)
    print(f"附录与 Lean 的 {len(plans)} 组输入相符，覆盖 {count:,} 个系数。", flush=True)


if __name__ == "__main__":
    plans = list(coefficients())
    if "--lean" in sys.argv:
        compare_lean(plans, PAPER.parents[1] / "lean" / "analysis" / "EpsNetsAnalysis" /
                     "Transversals" / "Remaining" / "RecordTable.lean")
    for spec in plans:
        check(*spec)
